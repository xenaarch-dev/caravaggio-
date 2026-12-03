shader_type spatial;
// Ground: lawns, beach sand, park grass, plazas and parking lots blended from ground_mask.png
// (R grass, G sand, B concrete, A asphalt; built from OpenStreetMap areas). Wet sand at the waterline,
// darker sea floor below water. Optional CC0 photo textures replace the procedural detail when present.
render_mode blend_mix, cull_back, diffuse_burley, specular_schlick_ggx;

global uniform float wetness;
uniform sampler2D mask : filter_linear, repeat_disable;
uniform vec4 bounds = vec4(-1550.0, -1550.0, 2800.0, 3150.0); // minx, minz, width, depth
uniform float water_y = -0.6;
uniform sampler2D grass_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D sand_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform sampler2D concrete_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform bool has_textures = false;

varying vec3 wpos;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	vec2 p = wpos.xz;
	vec4 m = texture(mask, (p - bounds.xy) / bounds.zw);
	float n1 = fbm(p * 0.35);
	float n2 = fbm(p * 2.7);
	// grass: two greens + dry patches + blade noise
	vec3 grass = mix(vec3(0.20, 0.33, 0.11), vec3(0.34, 0.45, 0.17), n1);
	grass = mix(grass, vec3(0.48, 0.45, 0.25), smoothstep(0.62, 0.8, fbm(p * 0.08 + 4.0)) * 0.6);
	grass *= 0.85 + 0.3 * noise(p * 23.0);
	// sand: warm, rippled, footprints of noise
	float ripple = sin(p.x * 2.1 + n1 * 6.0) * 0.5 + 0.5;
	vec3 sand = mix(vec3(0.86, 0.78, 0.60), vec3(0.95, 0.89, 0.74), n2) * (0.94 + 0.06 * ripple);
	// concrete pavers
	vec2 slab = fract(p / 1.5);
	float seam = 1.0 - smoothstep(0.0, 0.03, min(min(slab.x, 1.0 - slab.x), min(slab.y, 1.0 - slab.y)));
	vec3 concrete = mix(vec3(0.66, 0.64, 0.6), vec3(0.78, 0.76, 0.72), n2) * (1.0 - 0.25 * seam);
	vec3 asphalt = mix(vec3(0.13, 0.13, 0.14), vec3(0.2, 0.2, 0.21), n2);
	vec3 soil = mix(vec3(0.33, 0.27, 0.19), vec3(0.42, 0.36, 0.26), n1);
	if (has_textures) {
		grass = mix(grass, texture(grass_tex, p * 0.25).rgb, 0.7);
		sand = mix(sand, texture(sand_tex, p * 0.2).rgb, 0.7);
		concrete = mix(concrete, texture(concrete_tex, p * 0.3).rgb, 0.7);
	}
	vec3 col = soil;
	float rough = 0.95;
	col = mix(col, grass, clamp(m.r, 0.0, 1.0));
	col = mix(col, sand, clamp(m.g, 0.0, 1.0));
	col = mix(col, concrete, clamp(m.b, 0.0, 1.0));
	col = mix(col, asphalt, clamp(m.a, 0.0, 1.0));
	// waterline: wet dark sand, then sea floor fading to deep blue-green
	float wet = 1.0 - smoothstep(water_y, water_y + 0.35, wpos.y);
	col = mix(col, col * vec3(0.62, 0.6, 0.55), wet);
	rough = mix(rough, 0.35, wet);
	float under = smoothstep(water_y, water_y - 2.5, wpos.y);
	col = mix(col, vec3(0.18, 0.36, 0.34), under * 0.7);
	ALBEDO = col;
	ROUGHNESS = mix(rough, 0.3, wetness * (1.0 - m.g));
	SPECULAR = 0.35;
}
