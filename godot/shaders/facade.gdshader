shader_type spatial;
// Procedural South Beach facades. Geometry comes from OpenStreetMap footprints (tools/build_world.py):
//   UV  = (metres along the footprint perimeter, metres above ground)
//   UV2 = (building height, packed flags) where flags = commercial + 2*style + 16*palette + 256*seed
// Styles: 0 deco residential, 1 deco hotel (neon), 2 glass tower, 3 parking garage, 4 commercial low-rise, 5 house
render_mode blend_mix, depth_draw_opaque, cull_back, diffuse_burley, specular_schlick_ggx;

global uniform float night;
global uniform float wetness;
uniform sampler2D stucco_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform bool has_stucco_tex = false;
uniform float roof_mode = 0.0; // 0 facade, 1 flat roof, 2 parapet cap, 3 tile roof

varying vec3 wpos;
varying vec3 wnorm;
varying float bheight;
varying float flags_f;

const vec3 PALETTE[12] = vec3[](
	vec3(0.66, 0.90, 0.81), vec3(1.00, 0.70, 0.78), vec3(1.00, 0.83, 0.65), vec3(1.00, 0.95, 0.66),
	vec3(0.66, 0.85, 1.00), vec3(0.84, 0.77, 1.00), vec3(0.96, 0.95, 0.92), vec3(1.00, 0.62, 0.54),
	vec3(0.71, 0.92, 0.84), vec3(1.00, 0.85, 0.76), vec3(0.89, 0.94, 0.80), vec3(0.78, 0.81, 0.92));
const vec3 NEON[6] = vec3[](vec3(1.0, 0.2, 0.62), vec3(0.2, 0.95, 0.95), vec3(0.65, 0.3, 1.0),
	vec3(1.0, 0.55, 0.15), vec3(0.3, 1.0, 0.45), vec3(1.0, 0.95, 0.4));

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.07; a *= 0.5; } return s; }
float box(vec2 p, vec2 lo, vec2 hi) { vec2 s = step(lo, p) * step(p, hi); return s.x * s.y; }
float soft_box(vec2 p, vec2 lo, vec2 hi, float e) { vec2 a = smoothstep(lo - e, lo + e, p) * (1.0 - smoothstep(hi - e, hi + e, p)); return a.x * a.y; }

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	wnorm = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
	bheight = UV2.x;
	flags_f = UV2.y;
}

void fragment() {
	int flags = int(flags_f + 0.5);
	int commercial = flags & 1;
	int style = (flags >> 1) & 7;
	int pal = (flags >> 4) & 15;
	int seed = flags >> 8;
	float sd = float(seed) / 255.0;
	vec3 base = PALETTE[pal % 12];
	vec3 accent = PALETTE[(pal + 5) % 12] * 0.92;
	if (style == 3) { base = vec3(0.74, 0.73, 0.70); }
	if (style == 2) { base = vec3(0.86, 0.87, 0.88); }
	vec2 uv = UV;
	float h = bheight;
	float u = uv.x;
	float v = uv.y;
	// stucco grain + weathering
	float grain = fbm(vec2(u, v) * 3.1 + sd * 17.0);
	float streak = fbm(vec2(u * 0.8, v * 0.08) + sd * 5.0);
	vec3 col = base * (0.9 + 0.12 * grain);
	if (has_stucco_tex) { col *= texture(stucco_tex, vec2(u, v) * 0.35).rgb * 1.6; }
	col *= 1.0 - 0.13 * smoothstep(0.45, 0.85, streak) * (1.0 - clamp(v / h, 0.0, 1.0));   // rain streaks lower down
	col *= mix(0.78, 1.0, smoothstep(0.0, 0.9, v));                                         // grime at the base
	float rough = 0.86;
	float metal = 0.0;
	vec3 emit = vec3(0.0);
	float ao = 1.0;

	if (roof_mode > 0.5) {
		// roofs: tar / gravel / terracotta
		vec2 r = wpos.xz;
		if (roof_mode > 2.5) {
			float rows = fract(r.y * 2.6);
			col = vec3(0.70, 0.36, 0.25) * (0.75 + 0.25 * smoothstep(0.0, 0.25, rows)) * (0.85 + 0.2 * noise(r * 3.0));
			rough = 0.75;
		} else if (roof_mode > 1.5) {
			col = accent * 0.95 * (0.9 + 0.1 * grain);
			rough = 0.8;
		} else {
			col = mix(vec3(0.52, 0.51, 0.49), vec3(0.78, 0.77, 0.74), fbm(r * 0.7 + sd * 3.0)) * (0.9 + 0.1 * noise(r * 9.0));
			float vents = step(0.985, hash12(floor(r / 2.0) + sd));
			col *= 1.0 - 0.25 * vents;
			rough = 0.95;
		}
		ALBEDO = col;
		ROUGHNESS = mix(rough, 0.25, wetness);
		METALLIC = 0.0;
		return;
	}

	float floor_h = (style == 2) ? 3.6 : 3.3;
	float ground_h = (commercial == 1 || style == 4) ? 4.2 : floor_h;
	float bay = (style == 1) ? 2.6 : (style == 2 ? 1.6 : 3.1);
	bool top_band = v > h - 1.0;
	bool ground = v < ground_h;
	float fv = (v - ground_h) / floor_h;
	float floor_i = floor(fv);
	float fy = fract(fv);
	float bx = fract(u / bay);
	float bay_i = floor(u / bay);
	vec2 cell = vec2(bay_i, floor_i);
	float window = 0.0;
	float frame = 0.0;
	float lit = step(0.55, hash12(cell + sd * 31.0 + floor(TIME / 40.0) * 0.0)) * night;
	float glass_tint = hash12(cell * 1.7 + sd);

	if (style == 2) {
		// glass curtain wall with mullions and spandrels
		float mull = 1.0 - (smoothstep(0.0, 0.03, bx) * (1.0 - smoothstep(0.97, 1.0, bx)));
		float spandrel = step(fy, 0.18);
		window = (1.0 - mull) * (1.0 - spandrel);
		col = mix(vec3(0.82, 0.84, 0.86), vec3(0.24, 0.36, 0.44), window);
		metal = window * 0.55;
		rough = mix(0.5, 0.06, window);
		emit = window * lit * vec3(1.0, 0.86, 0.62) * (0.6 + 0.6 * glass_tint);
	} else if (style == 3) {
		// open parking decks: dark slots between concrete bands
		float slot = soft_box(vec2(bx, fy), vec2(0.04, 0.32), vec2(0.96, 0.88), 0.01);
		col = mix(col, vec3(0.06, 0.06, 0.07), slot * (ground ? 0.0 : 1.0));
		emit = slot * night * vec3(0.9, 0.85, 0.6) * 0.25 * (ground ? 0.0 : 1.0);
		rough = 0.95;
	} else if (!ground && !top_band) {
		// deco windows: horizontal "eyebrow" ledges, corner windows, porthole accents on hotels
		vec2 wlo = (style == 5) ? vec2(0.3, 0.28) : vec2(0.2, 0.25);
		vec2 whi = (style == 5) ? vec2(0.7, 0.75) : vec2(0.8, 0.8);
		window = soft_box(vec2(bx, fy), wlo, whi, 0.008);
		frame = soft_box(vec2(bx, fy), wlo - 0.035, whi + 0.035, 0.008) - window;
		float eyebrow = soft_box(vec2(bx, fy), vec2(0.06, whi.y + 0.05), vec2(0.94, whi.y + 0.1), 0.01);
		float mullion = (1.0 - smoothstep(0.004, 0.012, abs(bx - 0.5))) * window;
		vec3 glass = mix(vec3(0.13, 0.2, 0.26), vec3(0.32, 0.42, 0.5), glass_tint * 0.6 + 0.2 * fy);
		col = mix(col, vec3(0.96), frame);
		col = mix(col, accent * 0.8, eyebrow);
		ao *= 1.0 - eyebrow * 0.0 - 0.25 * soft_box(vec2(bx, fy), vec2(0.06, whi.y - 0.06), vec2(0.94, whi.y + 0.05), 0.04) * (1.0 - window) * 0.0;
		col = mix(col, glass, window);
		col = mix(col, vec3(0.92), mullion);
		metal = window * 0.3;
		rough = mix(rough, 0.08, window);
		emit = window * lit * mix(vec3(1.0, 0.78, 0.5), vec3(0.75, 0.85, 1.0), step(0.8, glass_tint)) * 0.9;
		// shading under eyebrows
		col *= 1.0 - 0.22 * soft_box(vec2(bx, fy), vec2(0.06, whi.y - 0.07), vec2(0.94, whi.y + 0.0), 0.03) * (1.0 - window);
	}
	if (ground && style != 2 && style != 3) {
		if (commercial == 1 || style == 4 || style == 1) {
			// storefronts: tall glass, door every few bays, striped awning above
			float shop = soft_box(vec2(bx, v), vec2(0.06, 0.35), vec2(0.94, 3.05), 0.01);
			float door = step(0.82, hash12(vec2(bay_i, sd))) * soft_box(vec2(bx, v), vec2(0.36, 0.0), vec2(0.64, 2.4), 0.01);
			float awning = soft_box(vec2(bx, v), vec2(0.0, 3.25), vec2(1.0, 3.75), 0.01);
			float stripes = step(0.5, fract(u * 1.2));
			vec3 aw = mix(NEON[(seed + int(bay_i)) % 6] * 0.85, vec3(0.97), stripes);
			vec3 inside = mix(vec3(0.16, 0.14, 0.12), vec3(0.42, 0.36, 0.28), noise(vec2(u * 2.0, v * 3.0)));
			col = mix(col, inside, shop);
			col = mix(col, vec3(0.08, 0.07, 0.07), door);
			col = mix(col, aw, awning);
			metal = max(metal, shop * 0.25);
			rough = mix(rough, 0.1, shop);
			float open_h = 1.0 - step(0.86, hash12(vec2(bay_i, sd + 3.0)));
			emit += shop * vec3(1.0, 0.86, 0.66) * (0.2 + 1.1 * night) * open_h;
		} else {
			// residential ground floor: entrance + small windows, terrazzo base band
			float door = step(0.86, hash12(vec2(bay_i, sd))) * soft_box(vec2(bx, v), vec2(0.38, 0.0), vec2(0.62, 2.3), 0.01);
			float win = soft_box(vec2(bx, v), vec2(0.25, 1.0), vec2(0.75, 2.4), 0.01) * (1.0 - door);
			col = mix(col, vec3(0.15, 0.2, 0.25), win);
			col = mix(col, vec3(0.32, 0.22, 0.16), door);
			col = mix(col, accent * 0.7, 1.0 - step(0.45, v));
			emit += win * night * step(0.5, hash12(vec2(bay_i, sd + 7.0))) * vec3(1.0, 0.8, 0.55) * 0.7;
		}
	}
	if (top_band && style != 2 && style != 3) {
		// cornice + deco banding; hotels get neon outlines at night
		float band1 = soft_box(vec2(0.0, v), vec2(-1.0, h - 0.95), vec2(1.0, h - 0.7), 0.02);
		float band2 = soft_box(vec2(0.0, v), vec2(-1.0, h - 0.4), vec2(1.0, h - 0.25), 0.02);
		col = mix(col, accent, max(band1, band2));
		if (style == 1) {
			vec3 neon = NEON[seed % 6];
			float tube = 1.0 - smoothstep(0.02, 0.06, abs(v - (h - 0.55)));
			emit += neon * tube * (0.4 + 5.0 * night);
			col = mix(col, neon, tube * 0.6);
		}
	}
	if (style == 1 && !ground) {
		// vertical neon fin stripe in the middle of the facade run
		float fin = 1.0 - smoothstep(0.18, 0.32, abs(fract(u / 23.0) - 0.5) * 23.0);
		vec3 neon = NEON[(seed + 2) % 6];
		emit += neon * fin * night * 3.5;
		col = mix(col, accent, fin * 0.8);
	}
	// wet streets reflect: facades darken slightly near the ground when it rains
	col *= 1.0 - 0.18 * wetness * (1.0 - smoothstep(0.0, 1.2, v));
	ALBEDO = col * ao;
	ROUGHNESS = mix(rough, rough * 0.6, wetness);
	METALLIC = metal;
	EMISSION = emit;
}
