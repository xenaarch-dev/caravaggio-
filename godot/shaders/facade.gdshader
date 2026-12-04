shader_type spatial;
// Procedural Miami Beach facades. Geometry comes from OpenStreetMap footprints (tools/build_world.py):
//   UV  = (metres along the footprint perimeter, metres above ground) on walls; box-face metres on trim
//   UV2 = (building height, packed flags), flags = commercial + 2*style + 32*palette + 1024*variant + 8192*seed
// Styles: 0 Art Deco apartment, 1 Art Deco hotel, 2 glass condo, 3 parking garage, 4 commercial storefront,
//         5 Mediterranean house, 6 Streamline Moderne, 7 Mediterranean Revival, 8 MiMo slab, 9 church
// roof_mode: 0 wall, 1 flat roof, 2 parapet cap, 3 barrel tile, 4 trim (eyebrows, fins, balconies),
//            5 canvas awning, 6 balcony glass rail
render_mode blend_mix, depth_draw_opaque, cull_back, diffuse_burley, specular_schlick_ggx;

global uniform float night;
global uniform float wetness;
uniform sampler2D stucco_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform bool has_stucco_tex = false;
uniform float roof_mode = 0.0;

varying vec3 wpos;
varying vec3 wnorm;
varying float bheight;
varying float flags_f;

// 0-15 Art Deco pastels with their trim colour, 16-21 Mediterranean earth tones, 22-23 modern neutrals
const vec3 PALETTE[24] = vec3[](
	vec3(0.97, 0.95, 0.90), vec3(1.00, 0.72, 0.80), vec3(0.62, 0.90, 0.80), vec3(1.00, 0.90, 0.58),
	vec3(0.98, 0.96, 0.92), vec3(0.70, 0.82, 1.00), vec3(0.98, 0.84, 0.86), vec3(1.00, 0.70, 0.58),
	vec3(0.96, 0.92, 0.82), vec3(0.80, 0.72, 0.98), vec3(1.00, 0.82, 0.68), vec3(0.66, 0.90, 0.92),
	vec3(0.99, 0.98, 0.95), vec3(1.00, 0.80, 0.50), vec3(0.88, 0.95, 0.80), vec3(0.94, 0.80, 0.94),
	vec3(0.93, 0.84, 0.70), vec3(0.96, 0.78, 0.60), vec3(0.88, 0.80, 0.66), vec3(0.98, 0.90, 0.76),
	vec3(0.86, 0.70, 0.56), vec3(0.95, 0.86, 0.66),
	vec3(0.80, 0.80, 0.78), vec3(0.62, 0.63, 0.64));
const vec3 TRIM[24] = vec3[](
	vec3(0.25, 0.70, 0.66), vec3(0.98, 0.98, 0.96), vec3(0.98, 0.98, 0.96), vec3(0.95, 0.55, 0.40),
	vec3(0.95, 0.52, 0.66), vec3(0.98, 0.98, 0.96), vec3(0.30, 0.55, 0.85), vec3(0.98, 0.98, 0.96),
	vec3(0.55, 0.78, 0.40), vec3(0.98, 0.98, 0.96), vec3(0.28, 0.62, 0.70), vec3(0.98, 0.98, 0.96),
	vec3(0.98, 0.70, 0.30), vec3(0.98, 0.98, 0.96), vec3(0.62, 0.48, 0.82), vec3(0.96, 0.96, 0.95),
	vec3(0.42, 0.26, 0.16), vec3(0.38, 0.30, 0.20), vec3(0.20, 0.36, 0.30), vec3(0.45, 0.22, 0.14),
	vec3(0.95, 0.92, 0.84), vec3(0.24, 0.32, 0.42),
	vec3(0.96, 0.96, 0.95), vec3(0.85, 0.86, 0.87));
const vec3 NEON[6] = vec3[](vec3(1.0, 0.2, 0.62), vec3(0.2, 0.95, 0.95), vec3(0.65, 0.3, 1.0),
	vec3(1.0, 0.55, 0.15), vec3(0.3, 1.0, 0.45), vec3(1.0, 0.95, 0.4));
const vec3 AWNING[8] = vec3[](vec3(0.06, 0.32, 0.30), vec3(0.62, 0.10, 0.14), vec3(0.08, 0.16, 0.34), vec3(0.90, 0.45, 0.50),
	vec3(0.12, 0.42, 0.62), vec3(0.95, 0.70, 0.20), vec3(0.15, 0.15, 0.16), vec3(0.30, 0.55, 0.30));

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.07; a *= 0.5; } return s; }
float soft_box(vec2 p, vec2 lo, vec2 hi, float e) { vec2 a = smoothstep(lo - e, lo + e, p) * (1.0 - smoothstep(hi - e, hi + e, p)); return a.x * a.y; }
float disc(vec2 p, vec2 c, float r, float e) { return 1.0 - smoothstep(r - e, r + e, length(p - c)); }
// arched opening: rectangle from lo to hi whose top is a semicircle
float arch(vec2 p, vec2 lo, vec2 hi, float e) {
	float w = (hi.x - lo.x) * 0.5;
	float spring = hi.y - w;
	float rect = soft_box(p, lo, vec2(hi.x, spring), e);
	float top = disc(p, vec2(lo.x + w, spring), w, e) * step(spring, p.y);
	return max(rect, top);
}

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	wnorm = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
	bheight = UV2.x;
	flags_f = UV2.y;
}

void fragment() {
	int flags = int(flags_f + 0.5);
	int commercial = flags & 1;
	int style = (flags >> 1) & 15;
	int pal = (flags >> 5) & 31;
	int variant = (flags >> 10) & 7;
	int seed = (flags >> 13) & 255;
	float sd = float(seed) / 255.0;
	vec3 base = PALETTE[pal % 24];
	vec3 trim = TRIM[pal % 24];
	if (style == 3) { base = vec3(0.74, 0.73, 0.70); trim = vec3(0.66, 0.65, 0.62); }
	float u = UV.x;
	float v = UV.y;
	float h = bheight;
	float grain = fbm(vec2(u, v) * 3.1 + sd * 17.0);
	float streak = fbm(vec2(u * 0.8, v * 0.08) + sd * 5.0);
	float age = 0.35 + 0.65 * hash12(vec2(sd, 4.2));          // some buildings freshly painted, some sun-bleached
	vec3 emit = vec3(0.0);
	float rough = 0.86;
	float metal = 0.0;

	// ------------------------------------------------------------------ roofs, trim, awnings, rails
	if (roof_mode > 0.5) {
		vec2 r = wpos.xz;
		vec3 col;
		if (roof_mode > 5.5) {
			// balcony rail: dark tinted glass with an aluminium cap rail and posts
			float cap = smoothstep(0.86, 0.9, v);
			float post = 1.0 - smoothstep(0.02, 0.04, abs(fract(u / 1.5) - 0.5) * 1.5);
			col = mix(vec3(0.16, 0.24, 0.28), vec3(0.82, 0.83, 0.84), max(cap, post));
			metal = mix(0.6, 0.9, max(cap, post));
			rough = mix(0.05, 0.3, max(cap, post));
			emit = vec3(1.0, 0.85, 0.6) * night * 0.08 * step(0.6, hash12(floor(r * 0.3) + sd)) * (1.0 - max(cap, post));
		} else if (roof_mode > 4.5) {
			// canvas awning: stripes for some shops, solid colour for others, sun-faded and dirty at the hem
			vec3 a = AWNING[(seed + variant) % 8];
			float striped = step(0.45, hash12(vec2(sd, 9.0)));
			float stripes = step(0.5, fract(u * 1.25));
			col = mix(a, mix(a, vec3(0.96, 0.95, 0.9), stripes), striped);
			col *= 0.82 + 0.18 * fbm(vec2(u * 2.0, v * 6.0) + sd);
			col *= 1.0 - 0.25 * (1.0 - smoothstep(0.0, 0.08, v));
			col = mix(col, vec3(0.92, 0.9, 0.84), 0.18 * age);
			rough = 0.93;
			emit = col * night * 0.06;
		} else if (roof_mode > 3.5) {
			// trim: eyebrow ledges, deco fins, MiMo balcony slabs. Hotels get neon tubes along the lower edges.
			col = (style == 8 || style == 2) ? vec3(0.93, 0.93, 0.91) : trim;
			col *= 0.9 + 0.12 * grain;
			col *= 1.0 - 0.18 * smoothstep(0.5, 0.9, streak);
			rough = 0.8;
			if (style == 1 || (style == 6 && variant < 3) || (style == 0 && variant == 7)) {
				vec3 neon = NEON[(seed + variant) % 6];
				float tube = 1.0 - smoothstep(0.015, 0.05, v);
				float vtube = 1.0 - smoothstep(0.015, 0.05, abs(u - 0.32));   // the fin's front edge
				float t = max(tube, vtube * step(1.5, h));
				emit += neon * t * (0.25 + 5.5 * night);
				col = mix(col, neon, t * 0.5);
			}
		} else if (roof_mode > 2.5) {
			// barrel tiles: rows with rounded profile, colour varies tile to tile, moss in the gutters
			vec2 tc = vec2(u * 3.2, v * 2.4);
			float row = fract(tc.y);
			float barrel = 0.5 + 0.5 * cos(fract(tc.x + floor(tc.y) * 0.5) * 6.2832);
			vec3 clay = mix(vec3(0.72, 0.36, 0.22), vec3(0.84, 0.50, 0.30), hash12(floor(tc) + sd));
			col = clay * (0.62 + 0.38 * barrel) * (0.8 + 0.2 * smoothstep(0.0, 0.2, row));
			col = mix(col, vec3(0.30, 0.32, 0.22), smoothstep(0.62, 0.9, fbm(tc * 0.4 + sd)) * 0.35);
			rough = 0.72;
		} else if (roof_mode > 1.5) {
			col = mix(base, trim, 0.5) * (0.88 + 0.12 * grain);
			rough = 0.8;
		} else {
			// flat roofs: white elastomeric coating on most, gravel or tar on older buildings, AC stains
			float kind = hash12(vec2(sd, 1.7));
			vec3 coat = kind < 0.55 ? vec3(0.88, 0.88, 0.86) : (kind < 0.8 ? vec3(0.56, 0.55, 0.52) : vec3(0.24, 0.24, 0.25));
			col = coat * (0.85 + 0.15 * fbm(r * 0.7 + sd * 3.0)) * (0.92 + 0.08 * noise(r * 9.0));
			col *= 1.0 - 0.22 * smoothstep(0.55, 0.8, fbm(r * 0.25 + sd * 7.0));
			rough = 0.95;
		}
		ALBEDO = col;
		ROUGHNESS = mix(rough, rough * 0.35, wetness);
		METALLIC = metal;
		EMISSION = emit;
		return;
	}

	// ------------------------------------------------------------------ walls
	vec3 col = base * (0.9 + 0.12 * grain);
	if (has_stucco_tex) { col *= texture(stucco_tex, vec2(u, v) * 0.35).rgb * 1.6; }
	col = mix(col, vec3(0.93, 0.92, 0.88), 0.12 * age);                                    // sun bleaching
	col *= 1.0 - 0.14 * smoothstep(0.45, 0.85, streak) * (1.0 - clamp(v / max(h, 1.0), 0.0, 1.0));
	col *= mix(0.78, 1.0, smoothstep(0.0, 0.9, v));
	if (style == 5 || style == 7 || style == 9) {
		col *= 0.92 + 0.1 * fbm(vec2(u, v) * 0.6 + sd * 11.0);                              // hand-troweled stucco
	}

	float floor_h = (style == 2) ? 3.5 : ((style == 8) ? 3.0 : 3.25 + 0.2 * float(variant & 1));
	float ground_h = (commercial == 1 || style == 4) ? 4.2 : floor_h;
	float bay = 3.1;
	if (style == 1) bay = 2.6;
	if (style == 2) bay = 1.55;
	if (style == 8) bay = 2.2;
	if (style == 5 || style == 7) bay = 3.4;
	if (style == 9) bay = 4.2;
	bay *= 0.88 + 0.06 * float(variant);
	// fit a whole number of storeys between the ground floor and the cornice so windows reach the top
	float upper = max(h - ground_h - 0.9, 1.0);
	float storeys = max(1.0, floor(upper / floor_h + 0.4));
	floor_h = upper / storeys;
	bool top_band = v > h - 0.9;
	bool ground = v < ground_h;
	float fv = (v - ground_h) / floor_h;
	float floor_i = floor(fv);
	float fy = fract(fv);
	float bx = fract(u / bay);
	float bay_i = floor(u / bay);
	vec2 cell = vec2(bay_i, floor_i);
	float lit = step(0.55, hash12(cell + sd * 31.0)) * night;
	float tint = hash12(cell * 1.7 + sd);
	vec3 warm = mix(vec3(1.0, 0.76, 0.48), vec3(0.72, 0.84, 1.0), step(0.82, tint));       // some rooms watch TV
	float blinds = step(0.6, hash12(cell + 2.3 + sd));
	vec3 glass = mix(vec3(0.10, 0.16, 0.21), vec3(0.30, 0.40, 0.48), tint * 0.6 + 0.25 * fy);
	glass = mix(glass, vec3(0.78, 0.74, 0.66), blinds * smoothstep(0.55, 0.6, fy) * 0.7);
	float window = 0.0;
	float frame = 0.0;

	if (style == 2) {
		// glass curtain wall: mullions, spandrels, reflective blue-green glass
		float mull = 1.0 - (smoothstep(0.0, 0.03, bx) * (1.0 - smoothstep(0.97, 1.0, bx)));
		float spandrel = step(fy, 0.16);
		window = (1.0 - mull) * (1.0 - spandrel) * (ground ? 0.0 : 1.0);
		col = mix(vec3(0.84, 0.86, 0.87), mix(vec3(0.18, 0.32, 0.38), vec3(0.28, 0.40, 0.48), tint), window);
		metal = window * 0.6;
		rough = mix(0.45, 0.04, window);
		emit = window * lit * warm * (0.5 + 0.6 * tint);
	} else if (style == 3) {
		float slot = soft_box(vec2(bx, fy), vec2(0.03, 0.30), vec2(0.97, 0.88), 0.01) * (ground ? 0.0 : 1.0);
		float stripe = soft_box(vec2(0.0, fy), vec2(-1.0, 0.22), vec2(2.0, 0.28), 0.005) * (ground ? 0.0 : 1.0);
		col = mix(col, vec3(0.05, 0.05, 0.06), slot);
		col = mix(col, NEON[seed % 6] * 0.6, stripe * 0.6);
		emit = slot * night * vec3(0.9, 0.95, 1.0) * 0.3;
		rough = 0.95;
	} else if (!ground && !top_band) {
		vec2 p = vec2(bx, fy);
		if (style == 6 || (style == 0 && variant == 6)) {
			// Streamline ribbon windows: continuous horizontal bands with thin mullions
			window = soft_box(vec2(0.5, fy), vec2(0.0, 0.3), vec2(1.0, 0.74), 0.008);
			float mul = (1.0 - smoothstep(0.006, 0.014, abs(bx - 0.5))) * window;
			col = mix(col, glass, window);
			col = mix(col, vec3(0.92), mul);
			if (variant == 2 || variant == 5) {
				// porthole column next to the stair core
				float port = disc(vec2(fract(u / (bay * 4.0)) * bay * 4.0, fy * floor_h), vec2(0.9, floor_h * 0.52), 0.42, 0.02);
				float ring = disc(vec2(fract(u / (bay * 4.0)) * bay * 4.0, fy * floor_h), vec2(0.9, floor_h * 0.52), 0.5, 0.02) - port;
				col = mix(col, trim, ring);
				col = mix(col, glass, port);
				window = max(window, port);
			}
		} else if (style == 5 || style == 7 || style == 9) {
			// Mediterranean: arched windows, wooden shutters, wrought iron balconettes
			vec2 lo = (style == 9) ? vec2(0.32, 0.12) : vec2(0.3, 0.2);
			vec2 hi = (style == 9) ? vec2(0.68, 0.92) : vec2(0.7, 0.86);
			vec2 pm = vec2(bx * bay, fy * floor_h);
			vec2 lom = lo * vec2(bay, floor_h);
			vec2 him = hi * vec2(bay, floor_h);
			window = arch(pm, lom, him, 0.02);
			frame = arch(pm, lom - 0.08, him + 0.08, 0.02) - window;
			float shut = step(0.4, hash12(cell + sd * 3.0)) * (style == 9 ? 0.0 : 1.0);
			float shutters = (soft_box(p, vec2(lo.x - 0.17, lo.y), vec2(lo.x - 0.02, hi.y - 0.18), 0.006) +
				soft_box(p, vec2(hi.x + 0.02, lo.y), vec2(hi.x + 0.17, hi.y - 0.18), 0.006)) * shut;
			float louvre = 0.75 + 0.25 * step(0.5, fract(fy * floor_h * 9.0));
			vec3 stained = mix(NEON[int(mod(bay_i + floor(fy * 6.0), 6.0))] * 0.5, vec3(0.2, 0.15, 0.3), 0.4);
			col = mix(col, trim * 1.1, frame);
			col = mix(col, style == 9 ? stained : glass, window);
			col = mix(col, trim * louvre, shutters);
			float iron = soft_box(p, vec2(lo.x - 0.05, 0.02), vec2(hi.x + 0.05, 0.3), 0.004) *
				max(step(0.85, fract(bx * 18.0)), soft_box(vec2(0.0, fy), vec2(-1.0, 0.27), vec2(1.0, 0.3), 0.004));
			col = mix(col, vec3(0.08, 0.08, 0.08), iron * step(0.5, hash12(vec2(bay_i, sd + 5.0))) * (style == 9 ? 0.0 : 1.0));
			if (style == 9) emit += window * vec3(1.0, 0.75, 0.45) * night * 0.6;
		} else if (style == 8) {
			// MiMo: floor-to-ceiling sliders behind balconies, breeze-block screen panels on the end bays
			window = soft_box(p, vec2(0.04, 0.06), vec2(0.96, 0.94), 0.006);
			float mul = (1.0 - smoothstep(0.008, 0.016, abs(bx - 0.5))) * window;
			float screen_bay = step(0.78, hash12(vec2(bay_i, sd + 1.0)));
			vec2 bb = fract(vec2(u, v) * 2.4);
			float breeze = 1.0 - smoothstep(0.18, 0.24, length(bb - 0.5)) ;
			col = mix(col, glass, window);
			col = mix(col, vec3(0.88), mul);
			col = mix(col, mix(trim, vec3(0.12, 0.12, 0.13), breeze), screen_bay);
			window *= 1.0 - screen_bay;
		} else {
			// Art Deco punched windows with variants: standard, tripartite, glass block, corner pairs
			vec2 lo = vec2(0.2, 0.25);
			vec2 hi = vec2(0.8, 0.8);
			if (variant == 3) { lo = vec2(0.1, 0.28); hi = vec2(0.9, 0.78); }
			if (variant == 4) { lo = vec2(0.3, 0.2); hi = vec2(0.7, 0.85); }
			window = soft_box(p, lo, hi, 0.008);
			frame = soft_box(p, lo - 0.035, hi + 0.035, 0.008) - window;
			float mul = (1.0 - smoothstep(0.004, 0.012, abs(bx - 0.5))) * window;
			if (variant == 3) mul = max(mul, (1.0 - smoothstep(0.004, 0.012, min(abs(bx - 0.36), abs(bx - 0.64)))) * window);
			col = mix(col, vec3(0.96), frame);
			col = mix(col, glass, window);
			col = mix(col, vec3(0.92), mul);
			// glass block stair tower every few bays: a vertical strip of frosted squares, glowing at night
			float gb_col = step(0.8, hash12(vec2(floor(u / (bay * 5.0)), sd + 8.0))) * soft_box(vec2(fract(u / (bay * 5.0)), 0.0), vec2(0.45, -1.0), vec2(0.55, 1.0), 0.002);
			if (gb_col > 0.01) {
				vec2 g = fract(vec2(u, v) * 4.0);
				float block = soft_box(g, vec2(0.08), vec2(0.92), 0.04);
				col = mix(col, mix(vec3(0.75, 0.82, 0.84), vec3(0.88, 0.92, 0.92), block), gb_col);
				emit += gb_col * block * night * vec3(0.9, 0.95, 1.0) * 0.5;
			}
			// relief panels: incised frozen-fountain / sunburst bands between floors on some buildings
			if (variant == 1 || variant == 5) {
				float band = soft_box(vec2(0.0, fy), vec2(-1.0, 0.86), vec2(2.0, 0.97), 0.01);
				float chev = step(0.5, fract((bx + abs(fy - 0.915) * 3.0) * 6.0));
				col = mix(col, mix(trim, trim * 0.8, chev), band);
			}
		}
		metal = max(metal, window * 0.25);
		rough = mix(rough, 0.08, window);
		emit += window * lit * warm * 0.9 * (1.0 - blinds * 0.4);
		// soft shadow under the (geometric) eyebrows for depth even when the sun is behind
		col *= 1.0 - 0.12 * soft_box(vec2(0.5, fy), vec2(0.0, 0.84), vec2(1.0, 1.0), 0.05) * (1.0 - window);
	}
	if (ground && style != 2 && style != 3) {
		if (commercial == 1 || style == 4 || style == 1 || style == 7) {
			// storefronts: tall shop glass with lit interiors, doors, sign band, terrazzo kick plate
			float shop = (style == 7) ? arch(vec2(bx * bay, v), vec2(bay * 0.08, 0.3), vec2(bay * 0.92, 3.4), 0.02)
									  : soft_box(vec2(bx, v), vec2(0.05, 0.4), vec2(0.95, 3.0), 0.01);
			float door = step(0.78, hash12(vec2(bay_i, sd))) * soft_box(vec2(bx, v), vec2(0.36, 0.0), vec2(0.64, 2.5), 0.01);
			float signband = soft_box(vec2(0.0, v), vec2(-1.0, 3.55), vec2(2.0, 4.1), 0.01) * (style == 7 ? 0.0 : 1.0);
			float shelf = step(0.5, fract(v * 2.2)) * 0.15;
			// interior: dark room with shelves and racks, plus a sky reflection gradient on the glass
			vec3 inside = mix(vec3(0.07, 0.07, 0.08), vec3(0.30, 0.25, 0.20), noise(vec2(u * 2.0, v * 3.0)) * 0.8);
			inside *= 1.0 - shelf;
			inside += vec3(0.20, 0.27, 0.34) * smoothstep(0.8, 3.0, v) * 0.6;
			float open_h = 1.0 - step(0.86, hash12(vec2(bay_i, sd + 3.0)));
			float rolldown = (1.0 - open_h) * night;
			inside = mix(inside, vec3(0.5, 0.5, 0.52) * (0.85 + 0.15 * step(0.5, fract(v * 10.0))), rolldown);
			col = mix(col, inside, shop);
			col = mix(col, vec3(0.08, 0.07, 0.07), door);
			col = mix(col, mix(trim, vec3(0.1), 0.3), signband);
			col = mix(col, vec3(0.62, 0.58, 0.52) * (0.85 + 0.3 * noise(vec2(u, v) * 18.0)), 1.0 - step(0.4, v));
			metal = max(metal, shop * 0.25);
			rough = mix(rough, 0.1, shop);
			emit += shop * vec3(1.0, 0.84, 0.62) * (0.12 + 0.55 * night) * open_h * (1.0 - rolldown) * (0.6 + 0.4 * noise(vec2(u * 0.7, v)));
			emit += signband * NEON[(seed + int(bay_i / 3.0)) % 6] * night * 0.6 * step(0.5, hash12(vec2(sd, 2.0)));
		} else {
			float door = step(0.86, hash12(vec2(bay_i, sd))) * soft_box(vec2(bx, v), vec2(0.38, 0.0), vec2(0.62, 2.3), 0.01);
			float win = soft_box(vec2(bx, v), vec2(0.25, 1.0), vec2(0.75, 2.4), 0.01) * (1.0 - door);
			if (style == 5) win = arch(vec2(bx * bay, v), vec2(bay * 0.25, 0.9), vec2(bay * 0.75, 2.5), 0.02) * (1.0 - door);
			col = mix(col, glass, win);
			col = mix(col, vec3(0.32, 0.20, 0.12), door);
			col = mix(col, trim * 0.85, 1.0 - step(0.45, v));
			emit += win * night * step(0.5, hash12(vec2(bay_i, sd + 7.0))) * warm * 0.7;
		}
	}
	if (top_band && style != 2 && style != 3) {
		float band1 = soft_box(vec2(0.0, v), vec2(-1.0, h - 0.95), vec2(1.0, h - 0.7), 0.02);
		float band2 = soft_box(vec2(0.0, v), vec2(-1.0, h - 0.4), vec2(1.0, h - 0.25), 0.02);
		col = mix(col, trim, max(band1, band2) * (style == 5 ? 0.0 : 1.0));
		if (style == 1 || style == 6) {
			vec3 neon = NEON[seed % 6];
			float tube = 1.0 - smoothstep(0.02, 0.06, abs(v - (h - 0.55)));
			emit += neon * tube * (0.3 + 5.0 * night) * (style == 1 ? 1.0 : 0.6);
			col = mix(col, neon, tube * 0.6);
		}
	}
	// facade wash lights on hotels at night (uplighting from the sidewalk)
	if (style == 1) {
		float wash = exp(-v * 0.18) * (0.5 + 0.5 * cos(fract(u / 6.0) * 6.2832));
		emit += NEON[(seed + 3) % 6] * wash * night * 0.12;
	}
	col *= 1.0 - 0.18 * wetness * (1.0 - smoothstep(0.0, 1.2, v));
	ALBEDO = col;
	ROUGHNESS = mix(rough, rough * 0.6, wetness);
	METALLIC = metal;
	EMISSION = emit;
}
