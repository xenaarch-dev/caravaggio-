shader_type spatial;
// Asphalt with tar seams, oil stains, wear tracks and rain puddles (mode 0), sidewalk concrete slabs (mode 1),
// curbs (mode 2), road paint (mode 3/4 white/yellow), pier planks (mode 5), pool water (6), pool deck (7).
render_mode blend_mix, cull_back, diffuse_burley, specular_schlick_ggx;

global uniform float wetness;
global uniform float night;
uniform int mode = 0;
uniform sampler2D detail_tex : source_color, filter_linear_mipmap, repeat_enable;
uniform bool has_detail = false;
uniform float detail_scale = 0.25;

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
	vec3 col;
	float rough = 0.9;
	float metal = 0.0;
	vec3 emit = vec3(0.0);
	float puddle = smoothstep(0.55, 0.7, fbm(p * 0.12 + 13.0)) * wetness;
	if (mode == 0) {
		float g = fbm(p * 1.7);
		float aggregate = noise(p * 40.0);
		col = mix(vec3(0.105, 0.105, 0.11), vec3(0.2, 0.2, 0.205), g) * (0.85 + 0.3 * aggregate);
		float stain = smoothstep(0.62, 0.78, fbm(p * 0.3 + 7.0));
		col *= 1.0 - 0.35 * stain;
		float patchy = smoothstep(0.7, 0.72, fbm(p * 0.05 + 2.0));
		col = mix(col, vec3(0.07, 0.07, 0.075), patchy * 0.8);
		float crack = 1.0 - smoothstep(0.0, 0.015, abs(fbm(p * 0.4) - 0.5));
		col *= 1.0 - 0.5 * crack;
		rough = mix(0.88, 0.6, stain);
	} else if (mode == 1 || mode == 7) {
		vec2 s = fract(p / 1.6);
		float seam = 1.0 - smoothstep(0.0, 0.025, min(min(s.x, 1.0 - s.x), min(s.y, 1.0 - s.y)));
		float tone = hash12(floor(p / 1.6));
		col = mix(vec3(0.68, 0.66, 0.62), vec3(0.8, 0.78, 0.74), tone * 0.6 + 0.4 * fbm(p * 2.0));
		col *= 1.0 - 0.3 * seam;
		col *= 1.0 - 0.18 * smoothstep(0.65, 0.8, fbm(p * 0.5 + 3.0));  // gum and stains
		if (mode == 7) col = mix(col, vec3(0.9, 0.88, 0.84), 0.5);
		rough = 0.85;
	} else if (mode == 2) {
		col = vec3(0.62, 0.61, 0.58) * (0.85 + 0.2 * fbm(p * 4.0 + wpos.y * 3.0));
		rough = 0.9;
	} else if (mode == 3 || mode == 4) {
		col = mode == 3 ? vec3(0.92, 0.92, 0.9) : vec3(0.95, 0.72, 0.12);
		float wear = smoothstep(0.35, 0.75, fbm(p * 3.0));
		col = mix(col, vec3(0.16), wear * 0.55);
		rough = 0.7;
		emit = col * 0.04 * night;   // retroreflective paint catches headlights
	} else if (mode == 5) {
		float plank = fract(p.x * 0.0 + p.y * 0.0 + dot(p, vec2(0.0, 1.0)) * 4.0);
		float id = floor(dot(p, vec2(0.0, 1.0)) * 4.0);
		col = mix(vec3(0.42, 0.3, 0.2), vec3(0.58, 0.44, 0.3), hash12(vec2(id, 1.0))) * (0.8 + 0.3 * noise(vec2(p.x * 0.6, id)));
		col *= 1.0 - 0.6 * (1.0 - smoothstep(0.0, 0.06, min(plank, 1.0 - plank)));
		rough = 0.8;
	} else if (mode == 6) {
		float caustic = fbm(p * 1.4 + TIME * 0.25) * fbm(p * 1.9 - TIME * 0.2);
		col = mix(vec3(0.05, 0.45, 0.62), vec3(0.4, 0.85, 0.95), caustic);
		rough = 0.05;
		metal = 0.1;
		emit = vec3(0.1, 0.5, 0.7) * night * 0.6;   // underwater pool lights
	} else {
		col = vec3(0.6);
	}
	if (has_detail) { col *= texture(detail_tex, p * detail_scale).rgb * 1.8; }
	col = mix(col, col * 0.55, puddle);
	ALBEDO = col;
	ROUGHNESS = mix(rough, 0.04, max(puddle, wetness * 0.35));
	METALLIC = metal;
	EMISSION = emit;
}
