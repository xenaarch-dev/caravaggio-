shader_type spatial;
// Shell-rendered fur for dogs and cats. Each body part is drawn N times; the instance parameter `shell`
// (0 = skin, 1 = tip) pushes the copy out along the normal and cuts it with a per-strand mask so hairs taper.
// Coat patterns (tabby stripes, calico patches, husky mask, tuxedo) come from uniforms.
render_mode blend_mix, cull_back, diffuse_burley, specular_schlick_ggx;

instance uniform float shell = 0.0;
uniform float fur_length = 0.035;
uniform float density = 260.0;
uniform vec3 coat_a : source_color = vec3(0.55, 0.36, 0.2);
uniform vec3 coat_b : source_color = vec3(0.12, 0.08, 0.05);
uniform vec3 coat_c : source_color = vec3(0.95, 0.93, 0.9);
uniform int pattern = 0;       // 0 solid, 1 tabby, 2 calico, 3 tuxedo/belly, 4 husky mask
uniform float stiffness = 0.6;
uniform vec3 gravity_dir = vec3(0.0, -1.0, 0.0);
uniform float wet = 0.0;

varying vec3 lpos;

float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
float noise3(vec3 p) { vec3 i = floor(p); vec3 f = fract(p); f = f * f * (3.0 - 2.0 * f);
	return mix(mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), f.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), f.x), f.y),
		mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), f.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), f.x), f.y), f.z); }

void vertex() {
	// work in world space so fur length and strand size stay in metres whatever the part's scale is
	vec3 sc = vec3(length(MODEL_MATRIX[0].xyz), length(MODEL_MATRIX[1].xyz), length(MODEL_MATRIX[2].xyz));
	lpos = VERTEX * sc;
	float len = fur_length * (1.0 - wet * 0.6);
	vec3 wp = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	vec3 wn = normalize(MODEL_NORMAL_MATRIX * NORMAL);
	wp += wn * shell * len;
	wp += normalize(gravity_dir) * pow(shell, 2.0) * len * (1.0 - stiffness);   // hair droops toward the tip
	VERTEX = (inverse(MODEL_MATRIX) * vec4(wp, 1.0)).xyz;
}

void fragment() {
	vec3 sp = lpos * density;
	float strand = hash13(floor(sp));
	vec3 cell = fract(sp) - 0.5;
	float r = length(cell.xz + cell.xy * 0.0);
	// strand thickness tapers with shell height; random length per strand
	float keep = step(shell, strand * 0.85 + 0.15) * step(r, 0.5 * (1.0 - shell * 0.85));
	if (shell > 0.01 && keep < 0.5) discard;
	vec3 base = coat_a;
	vec3 p = lpos;
	if (pattern == 1) {
		float stripe = smoothstep(0.35, 0.65, sin(p.z * 38.0 + noise3(p * 9.0) * 4.0) * 0.5 + 0.5);
		base = mix(coat_a, coat_b, stripe);
	} else if (pattern == 2) {
		float n = noise3(p * 7.0);
		base = n > 0.62 ? coat_b : (n < 0.36 ? coat_c : coat_a);
	} else if (pattern == 3) {
		base = mix(coat_b, coat_c, smoothstep(0.02, -0.04, p.y));
	} else if (pattern == 4) {
		base = mix(coat_a, coat_c, smoothstep(0.0, -0.05, p.y));
	}
	// roots darker (self shadowing), tips lighter
	float ao = mix(0.45, 1.0, shell);
	vec3 col = base * ao * (0.85 + 0.3 * strand);
	ALBEDO = col * (1.0 - wet * 0.35);
	ROUGHNESS = mix(0.85, 0.5, wet);
	SPECULAR = 0.25 + 0.2 * shell;
	BACKLIGHT = col * 0.25 * shell;
}
