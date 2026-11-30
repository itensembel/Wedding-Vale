export const petalVertex = /* glsl */ `
  attribute vec3 aP0;
  attribute vec3 aP1;
  attribute vec3 aP2;
  attribute vec3 aP3;
  attribute vec3 aP4;
  attribute vec3 aP5;
  attribute vec4 aSeed;
  attribute vec3 aAxis;

  uniform float uTime;
  uniform float uMorph;
  uniform float uSize;
  uniform vec2 uView;
  uniform vec2 uPointer;
  uniform vec3 uHeart;
  uniform vec3 uOrbit;

  varying vec3 vNormal;
  varying float vTip;
  varying float vDepth;
  varying vec4 vSeed;

  mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
  mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }

  mat3 axisAngle(vec3 axis, float angle) {
    float s = sin(angle), c = cos(angle), oc = 1. - c;
    return mat3(
      oc * axis.x * axis.x + c,          oc * axis.x * axis.y + axis.z * s, oc * axis.z * axis.x - axis.y * s,
      oc * axis.x * axis.y - axis.z * s, oc * axis.y * axis.y + c,          oc * axis.y * axis.z + axis.x * s,
      oc * axis.z * axis.x + axis.y * s, oc * axis.y * axis.z - axis.x * s, oc * axis.z * axis.z + c
    );
  }

  vec3 shape(float idx) {
    vec3 p;
    if (idx < 0.5) {
      p = rotY(uTime * 0.045 * (0.6 + aSeed.x)) * aP0;
      p.y += sin(uTime * 0.4 + aSeed.z * 6.283) * 0.12;
    } else if (idx < 1.5) {
      p = aP1;
      float span = uView.y * 1.5;
      p.y = uView.y * 0.75 - mod(p.y + uTime * (0.22 + aSeed.y * 0.3), span);
      p.x += sin(uTime * 0.7 + aSeed.z * 6.283) * 0.22;
    } else if (idx < 2.5) {
      p = aP2;
      float hang = clamp((uView.y * 0.7 - p.y) / uView.y, 0., 1.);
      p.x += sin(uTime * 0.9 + p.x * 0.6) * 0.07 * hang;
      p.z += cos(uTime * 0.7 + p.x) * 0.05 * hang;
    } else if (idx < 3.5) {
      p = aP3;
      float r = max(length(p.xz), 0.4);
      p = rotY(uTime * 0.32 / r) * p;
      p = rotX(uOrbit.x) * p;
      p.x += uOrbit.y;
      p.y += uOrbit.z;
    } else if (idx < 4.5) {
      p = rotY(uTime * 0.015) * aP4;
      p.y += sin(uTime * 0.25 + aSeed.w * 6.283) * 0.25;
    } else {
      p = aP5 - uHeart;
      float beat = 1. + 0.035 * pow(abs(sin(uTime * 1.6)), 6.);
      p = rotY(sin(uTime * 0.35) * 0.45) * (p * beat);
      p += uHeart;
    }
    return p;
  }

  void main() {
    float base = floor(uMorph);
    float t = clamp(uMorph - base, 0., 1.);
    float lag = aSeed.x * 0.35;
    float k = clamp((t - lag) / 0.65, 0., 1.);
    k = k * k * (3. - 2. * k);

    vec3 a = shape(base);
    vec3 b = shape(min(base + 1., 5.));
    vec3 centre = mix(a, b, k);

    vec3 swirl = normalize(aAxis + vec3(0.0001));
    centre += swirl * sin(k * 3.14159) * (0.6 + aSeed.y);

    vec2 toPointer = centre.xy - uPointer;
    float d = length(toPointer);
    centre.xy += normalize(toPointer + 0.0001) * max(0., 1.1 - d) * 0.45;

    float spin = uTime * (0.35 + aSeed.y * 0.9) + aSeed.z * 6.283;
    mat3 rot = axisAngle(aAxis, spin);

    float size = uSize * (0.65 + aSeed.w * 0.7);
    vec3 local = rot * (position * size);

    vNormal = normalize(normalMatrix * (rot * normal));
    vTip = position.y + 0.5;
    vSeed = aSeed;

    vec4 mv = modelViewMatrix * vec4(centre + local, 1.0);
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }
`;

export const petalFragment = /* glsl */ `
  uniform vec3 uColA;
  uniform vec3 uColB;
  uniform vec3 uColC;
  uniform float uAlpha;

  varying vec3 vNormal;
  varying float vTip;
  varying float vDepth;
  varying vec4 vSeed;

  void main() {
    vec3 col = mix(uColA, uColB, vSeed.y);
    col = mix(col, uColC, step(0.82, vSeed.z));

    vec3 n = normalize(vNormal);
    if (!gl_FrontFacing) n = -n;
    vec3 light = normalize(vec3(0.35, 0.8, 0.6));
    float diff = 0.62 + 0.45 * max(dot(n, light), 0.);
    float rim = pow(1. - abs(n.z), 2.) * 0.25;

    float grad = mix(0.8, 1.08, smoothstep(0., 1., vTip));
    vec3 shaded = col * diff * grad + rim;

    float far = smoothstep(20., 10., vDepth);
    float near = smoothstep(5., 9.5, vDepth);
    float alpha = uAlpha * mix(0.3, 1., far) * mix(0.25, 1., near);

    gl_FragColor = vec4(shaded, alpha);
  }
`;
