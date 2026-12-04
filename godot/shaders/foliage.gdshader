shader_type spatial;
// Palm fronds / tree leaves: alpha-cut leaflets drawn procedurally on frond quads, wind sway weighted by UV.y
// (0 at the trunk, 1 at the tip), subsurface-ish backlight.
render_mode blend_mix, cull_disabled, diffuse_burley, specular_schlick_ggx;

global uniform float wind;
global uniform float night;
uniform vec3 leaf_a : source_color = vec3(0.17, 0.33, 0.09);
uniform vec3 leaf_b : source_color = vec3(0.36, 0.48, 0.15);
uniform int kind = 0;       // 0 palm frond, 1 broadleaf canopy, 2 trunk, 3 grass blade, 4 flowering shrub, 5 fan palm leaf
uniform vec3 flower : source_color = vec3(0.86, 0.12, 0.52);

varying float sway_w;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y); }

void vertex() {
	vec3 wo = (MODEL_MATRIX * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
	float ph = dot(wo.xz, vec2(0.13, 0.17));
	float w = (kind == 2) ? UV.y * 0.15 : UV.y;
	sway_w = w;
	float gust = 0.5 + 0.5 * sin(TIME * 0.6 + ph * 0.3);
	float amp = (0.08 + wind * 0.35) * (0.6 + 0.8 * gust);
	VERTEX.x += sin(TIME * 1.7 + ph + VERTEX.y * 0.4) * amp * w * w;
	VERTEX.z += cos(TIME * 1.3 + ph * 1.3) * amp * 0.7 * w * w;
	VERTEX.y += sin(TIME * 2.3 + ph + UV.x * 6.0) * amp * 0.3 * w;
}

void fragment() {
	vec3 col;
	if (kind == 2) {
		// trunk: ringed palm bark
		float ring = smoothstep(0.35, 0.5, fract(UV.y * 38.0));
		col = mix(vec3(0.36, 0.3, 0.23), vec3(0.55, 0.48, 0.38), ring * 0.7 + 0.3 * noise(UV * vec2(8.0, 90.0)));
		ALBEDO = col;
		ROUGHNESS = 0.95;
	} else {
		float a = 1.0;
		if (kind == 0) {
			// frond: central rachis along UV.y, leaflets every few cm hanging off both sides, tapering at the tip
			float x = UV.x * 2.0 - 1.0;
			float taper = (1.0 - UV.y * 0.85) * smoothstep(0.0, 0.08, UV.y);
			float leaflet = abs(fract(UV.y * 46.0 + abs(x) * 2.2) - 0.5);
			float shape = step(abs(x), taper) * step(leaflet, 0.32 - abs(x) * 0.12);
			float rachis = step(abs(x), 0.04);
			a = max(shape, rachis);
		} else if (kind == 3) {
			// sea oats: solid tapering blade, straw-coloured seed heads near the tip
			float x = abs(UV.x * 2.0 - 1.0);
			a = step(x, 1.0 - UV.y * 0.9);
		} else if (kind == 5) {
			// palmetto fan: radiating fingers
			float x = UV.x * 2.0 - 1.0;
			a = step(abs(fract(x * 4.0 + UV.y * 0.3) - 0.5), 0.36) * step(UV.y, 0.98);
		} else {
			a = step(0.38, noise(UV * 26.0) * 0.6 + noise(UV * 7.0) * 0.6);
		}
		if (a < 0.5) discard;
		float n = noise(UV * vec2(5.0, 40.0));
		col = mix(leaf_a, leaf_b, n * 0.8 + sway_w * 0.2);
		if (kind == 3) {
			col = mix(col, vec3(0.78, 0.68, 0.45), smoothstep(0.62, 0.8, UV.y) * step(0.45, noise(UV * vec2(3.0, 60.0))));
		}
		if (kind == 4) {
			// bougainvillea bracts: dense magenta clusters over the green
			float bloom = smoothstep(0.42, 0.62, noise(UV * 18.0 + 3.1) * 0.7 + noise(UV * 55.0) * 0.4);
			col = mix(col, flower * (0.85 + 0.3 * noise(UV * 90.0)), bloom);
		}
		ALBEDO = col;
		ROUGHNESS = 0.7;
		BACKLIGHT = col * 0.55;
		SPECULAR = 0.3;
	}
	ALBEDO *= mix(1.0, 0.85, night);
}
