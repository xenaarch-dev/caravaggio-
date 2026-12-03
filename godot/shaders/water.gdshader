shader_type spatial;
// Atlantic / Biscayne Bay water: Gerstner swell, depth-coloured shallows (turquoise over sand, deep blue
// offshore), breaking foam where the sea floor rises, refraction of the floor through shallow water.
render_mode blend_mix, depth_draw_always, cull_disabled, diffuse_burley, specular_schlick_ggx;

global uniform float night;
global uniform float wind;
uniform sampler2D heightmap : filter_linear, repeat_disable;
uniform vec4 hbounds = vec4(-1550.0, -1550.0, 2800.0, 3150.0);
uniform float water_y = -0.6;
uniform sampler2D screen_tex : hint_screen_texture, filter_linear_mipmap;
uniform sampler2D depth_tex : hint_depth_texture, filter_linear;

varying vec3 wpos;
varying float crest;
varying float depth_floor;

float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float noise(vec2 p) { vec2 i = floor(p); vec2 f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.1; a *= 0.5; } return s; }

vec3 gerstner(vec2 p, vec2 dir, float steep, float wl, float t, inout vec3 tang, inout vec3 bin) {
	float k = 6.28318 / wl;
	float c = sqrt(9.8 / k);
	vec2 d = normalize(dir);
	float f = k * (dot(d, p) - c * t);
	float a = steep / k;
	tang += vec3(-d.x * d.x * steep * sin(f), d.x * steep * cos(f), -d.x * d.y * steep * sin(f));
	bin += vec3(-d.x * d.y * steep * sin(f), d.y * steep * cos(f), -d.y * d.y * steep * sin(f));
	return vec3(d.x * a * cos(f), a * sin(f), d.y * a * cos(f));
}

float floor_h(vec2 p) {
	vec2 uv = (p - hbounds.xy) / hbounds.zw;
	if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return -8.0;
	return texture(heightmap, uv).r;
}

void vertex() {
	vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	float fh = floor_h(w.xz);
	float depth = water_y - fh;
	float calm = clamp(depth / 4.0, 0.15, 1.0);   // swell flattens over the shallows
	float s = (0.35 + wind) * calm;
	vec3 tang = vec3(1.0, 0.0, 0.0), bin = vec3(0.0, 0.0, 1.0);
	vec3 off = vec3(0.0);
	off += gerstner(w.xz, vec2(-1.0, 0.25), 0.16 * s, 34.0, TIME, tang, bin);   // Atlantic swell from the east
	off += gerstner(w.xz, vec2(-0.7, -0.6), 0.12 * s, 17.0, TIME, tang, bin);
	off += gerstner(w.xz, vec2(-0.2, 1.0), 0.08 * s, 8.0, TIME, tang, bin);
	off += gerstner(w.xz, vec2(0.6, 0.8), 0.05 * s, 3.7, TIME, tang, bin);
	VERTEX += (inverse(MODEL_MATRIX) * vec4(off, 0.0)).xyz;
	NORMAL = normalize((inverse(MODEL_MATRIX) * vec4(normalize(cross(bin, tang)), 0.0)).xyz);
	wpos = w + off;
	crest = off.y;
	depth_floor = depth;
}

void fragment() {
	vec2 p = wpos.xz;
	float depth = water_y - floor_h(p);
	vec3 deep = vec3(0.02, 0.16, 0.30);
	vec3 mid = vec3(0.03, 0.38, 0.50);
	vec3 shallow = vec3(0.18, 0.72, 0.70);
	vec3 col = mix(shallow, mid, smoothstep(0.3, 3.0, depth));
	col = mix(col, deep, smoothstep(3.0, 9.0, depth));
	// refraction of the sea floor in the shallows
	vec2 ruv = SCREEN_UV + NORMAL.xz * 0.02;
	vec3 refr = textureLod(screen_tex, ruv, 1.0).rgb;
	float clear = 1.0 - smoothstep(0.2, 2.6, depth);
	col = mix(col, refr * vec3(0.55, 0.9, 0.9), clear * 0.65);
	// foam: shore break bands moving toward the beach + crest whitecaps + a fringe at the waterline
	float shore = 1.0 - smoothstep(0.0, 0.9, depth);
	float bands = smoothstep(0.55, 0.9, sin(depth * 7.0 + TIME * 1.6 + fbm(p * 0.3) * 4.0) * 0.5 + 0.5);
	float fnoise = fbm(p * 1.8 + TIME * 0.3);
	float foam = shore * bands * smoothstep(0.35, 0.6, fnoise);
	foam += (1.0 - smoothstep(0.0, 0.18, depth)) * smoothstep(0.3, 0.55, fnoise);
	foam += smoothstep(0.32, 0.5, crest) * smoothstep(0.5, 0.7, fbm(p * 0.9 - TIME * 0.2)) * 0.8;
	foam = clamp(foam, 0.0, 1.0);
	col = mix(col, vec3(0.95, 0.97, 0.98), foam);
	col *= mix(1.0, 0.25, night);
	ALBEDO = col;
	ROUGHNESS = mix(0.04, 0.6, foam);
	METALLIC = 0.0;
	SPECULAR = 0.6;
	ALPHA = mix(0.78, 0.97, smoothstep(0.0, 3.0, depth)) + foam * 0.2;
	ALPHA = clamp(ALPHA, 0.0, 1.0);
}
