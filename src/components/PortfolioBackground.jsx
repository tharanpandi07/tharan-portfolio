import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import "../styles/PortfolioBackground.css";

/* ================================================================
   SHADERS
================================================================ */

const NOISE = /* glsl */ `
float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
`;

/* ---------- Background: black + drifting deep red haze ---------- */

const hazeVertex = /* glsl */ `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`;

const hazeFragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uViewport;
varying vec2 vUv;
${NOISE}

float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(11.7, 5.3);
    a *= 0.5;
  }
  return v;
}

void main() {
  float aspect = uViewport.x / uViewport.y;
  vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);

  vec2 q = p * 2.2 + vec2(uTime * 0.012, -uTime * 0.035);
  float warp = fbm(q + fbm(q * 1.4 - uTime * 0.02));
  float smoke = smoothstep(0.25, 0.8, warp);

  float bottom = exp(-pow((vUv.y + 0.05) * 2.6, 2.0));
  float sides = smoothstep(0.2, 0.55, abs(vUv.x - 0.5));
  float centre = smoothstep(0.12, 0.7, length((vUv - 0.5) * vec2(1.5, 1.2)));

  vec3 col = vec3(5.0 / 255.0);
  col += vec3(0.23, 0.018, 0.008) * smoke * (bottom * 0.95 + sides * 0.22) * (0.35 + 0.65 * centre);
  col += vec3(0.16, 0.035, 0.004) * bottom * bottom * (0.45 + 0.55 * smoke);

  // dithering stops colour banding in dark gradients
  col += (hash(gl_FragCoord.xy) - 0.5) / 255.0;

  gl_FragColor = vec4(col, 1.0);
}
`;

/* ---------- Embers: all motion is computed on the GPU ---------- */

const emberVertex = /* glsl */ `
precision highp float;

attribute vec4 aSeed;
attribute float aType;   // 0 dust, 1 spark, 2 ember, 3 near (out of focus)

uniform float uTime;
uniform vec2 uViewport;
uniform vec2 uMouse;
uniform vec2 uMouseVel;
uniform vec2 uParallax;
uniform float uMouseStrength;

varying vec2 vUv;
varying vec3 vColor;
varying float vType;
varying float vSeed;
varying float vAlpha;

${NOISE}

// Position in "screen height" units, so movement looks the same on any screen.
vec2 flight(float age, vec2 start, float speed, float wind, float amp, vec4 s) {
  vec2 p = start;
  p.y += speed * age;
  p.x += wind * age;
  p.x += amp * (sin(age * (0.7 + s.x * 1.3) + s.y * 6.283)
        + 0.45 * sin(age * (1.9 + s.z * 2.1) + s.w * 6.283));
  p.y += amp * 0.5 * sin(age * (1.1 + s.w * 1.7) + s.x * 6.283);
  // swirling air shared by neighbours, changing slowly over time
  p.x += amp * 1.2 * sin(p.y * 6.0 + uTime * 0.31 + s.z * 2.0);
  p.x += 0.035 * sin(p.y * 4.3 - uTime * 0.23) + 0.018 * sin(p.y * 11.0 + uTime * 0.47);
  p.y += 0.02 * sin(p.x * 7.0 + uTime * 0.29);
  return p;
}

void main() {
  float aspect = uViewport.x / uViewport.y;
  float isSpark = step(0.5, aType) * step(aType, 1.5);
  float isEmber = step(1.5, aType) * step(aType, 2.5);
  float isNear  = step(2.5, aType);

  // depth: 1 = closest, larger = farther away
  float depth = mix(2.4, 4.5, aSeed.x);
  depth = mix(depth, mix(1.3, 2.8, aSeed.x), isSpark);
  depth = mix(depth, mix(1.2, 2.4, aSeed.x), isEmber);
  depth = mix(depth, mix(0.65, 1.0, aSeed.x), isNear);
  float persp = 1.0 / depth;

  // each particle has its own life, and a new random path after every rebirth
  float lifetime = mix(4.0, 11.0, aSeed.y) * mix(1.0, 0.65, isSpark);
  float clock = uTime / lifetime + aSeed.z;
  float cycle = floor(clock);
  float life = fract(clock);
  float age = life * lifetime;

  vec2 id = aSeed.xw * 917.0 + cycle * vec2(7.13, 3.71);
  vec4 r = vec4(hash(id), hash(id + 19.1), hash(id + 47.7), hash(id + 83.3));

  // spawn mostly low down, and a little more towards the sides
  float sx = r.x - 0.5;
  sx = mix(sx, sign(sx) * pow(abs(sx) * 2.0, 0.6) * 0.5, 0.55);
  vec2 start = vec2(sx * (aspect + 0.25), -0.65 + pow(r.y, 2.1) * 1.0);

  float speed = mix(0.07, 0.17, r.z) * (0.45 + persp * 0.8) * mix(1.0, 1.9, isSpark);
  float wind = (r.w - 0.36) * 0.16 + 0.018 * sin(cycle * 2.4 + aSeed.w * 6.283);
  float amp = mix(0.008, 0.038, aSeed.w) * (0.5 + persp * 0.7);

  vec2 p = flight(age, start, speed, wind, amp, r);
  vec2 prev = flight(age - 0.05, start, speed, wind, amp, r);
  vec2 vel = (p - prev) / 0.05;

  // camera parallax and cursor disturbance
  p += uParallax * persp * 0.035;
  vec2 away = p - uMouse;
  float reach = exp(-dot(away, away) * 38.0) * uMouseStrength * (1.0 - 0.6 * isNear);
  p += away / (length(away) + 0.02) * reach * 0.055;
  p += uMouseVel * reach * 0.07;

  // size in CSS pixels
  float scale = clamp(uViewport.y / 900.0, 0.7, 1.4);
  float sizeBias = aSeed.w * aSeed.w;
  float px = mix(2.8, 6.0, sizeBias);                       // dust
  px = mix(px, mix(3.0, 6.0, sizeBias), isSpark);
  px = mix(px, mix(10.0, 27.0, sizeBias), isEmber);
  px = mix(px, mix(24.0, 58.0, sizeBias), isNear);
  px *= scale * (1.0 - 0.3 * life);
  float halfSize = px / uViewport.y;

  // sparks stretch along their direction of travel (motion blur)
  float stretch = mix(1.0, 1.8 + 2.4 * r.z * r.z, isSpark);
  vec2 dir = normalize(vel + vec2(0.0, 0.0001));
  float angle = aSeed.y * 6.283 + age * (r.x - 0.5) * 4.0;
  vec2 axis = mix(vec2(sin(angle), cos(angle)), dir, isSpark);
  vec2 side = vec2(axis.y, -axis.x);

  // embers tumble, so they thin out as they turn edge-on
  float tumble = mix(1.0, 0.45 + 0.55 * abs(sin(age * (1.0 + r.y * 3.0) + r.w * 6.283)), isEmber);
  vec2 corner = side * position.x * halfSize * tumble + axis * position.y * halfSize * stretch;
  vec2 world = p + corner;

  gl_Position = vec4(world.x * 2.0 / aspect, world.y * 2.0, 0.0, 1.0);

  // fade, flicker, cooling
  float fade = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.6, 1.0, life));
  float flicker = 0.72
    + 0.28 * noise(vec2(uTime * (3.0 + r.y * 7.0), aSeed.x * 191.0))
    + 0.22 * sin(uTime * (7.0 + r.z * 11.0) + aSeed.w * 40.0) * r.w;

  // keep the middle calm so text stays readable
  vec2 ndc = vec2(p.x * 2.0 / aspect, p.y * 2.0);
  float edge = smoothstep(0.25, 0.95, length(ndc * vec2(1.0, 1.1)));
  float quiet = mix(mix(0.3, 0.06, isNear), 1.0, edge);

  float heat = clamp(r.z * 0.75 + 0.35 - life * 0.45, 0.0, 1.0);
  vec3 col = mix(vec3(0.75, 0.04, 0.0), vec3(1.0, 0.31, 0.015), smoothstep(0.0, 0.5, heat));
  col = mix(col, vec3(1.0, 0.68, 0.18), smoothstep(0.5, 1.0, heat));

  float power = mix(1.25, 2.4, isSpark);
  power = mix(power, 1.8, isEmber);
  power = mix(power, 0.5, isNear);

  vColor = col * power;
  vAlpha = fade * flicker * quiet;
  vUv = position.xy;
  vType = aType;
  vSeed = aSeed.x * 53.0 + aSeed.y * 17.0;
}
`;

const emberFragment = /* glsl */ `
precision highp float;

varying vec2 vUv;
varying vec3 vColor;
varying float vType;
varying float vSeed;
varying float vAlpha;

${NOISE}

void main() {
  float r = length(vUv);
  float window = 1.0 - smoothstep(0.7, 1.0, r);   // hides the quad edges
  if (window <= 0.0) discard;

  float light;
  float hot = 0.0;

  if (vType > 0.5 && vType < 1.5) {
    // spark: thin tapered streak with a bright head
    float along = vUv.y * 0.5 + 0.5;
    float width = mix(0.08, 0.3, along);
    float core = exp(-pow(vUv.x / width, 2.0)) * smoothstep(0.0, 0.7, along)
               * (1.0 - smoothstep(0.75, 0.98, vUv.y));
    light = core + exp(-r * r * 4.0) * 0.18;
    hot = core * along;
  } else if (vType > 1.5 && vType < 2.5) {
    // ember: ragged burning flake with mottled hot spots
    float n = noise(vUv * 3.1 + vSeed);
    float n2 = noise(vUv * 7.0 - vSeed);
    float d = length(vUv * vec2(1.5, 0.95)) + (n - 0.5) * 0.55 + (n2 - 0.5) * 0.22;
    float body = 1.0 - smoothstep(0.2, 0.46, d);
    light = body * (0.35 + 1.1 * n2) + exp(-r * r * 3.8) * 0.36;
    hot = body * smoothstep(0.5, 0.85, n);
  } else if (vType > 2.5) {
    // near ember: uneven, out of focus glow
    float n = noise(vUv * 1.9 + vSeed);
    float d = length(vUv * vec2(1.25, 0.9)) + (n - 0.5) * 0.5;
    light = (1.0 - smoothstep(0.05, 0.85, d)) * (0.65 + 0.7 * n);
  } else {
    // distant dust
    float d = length(vUv * vec2(1.5, 1.0));
    light = exp(-d * d * 7.0);
  }

  vec3 col = vColor * light + vec3(1.0, 0.78, 0.42) * hot * 1.1;
  col *= vAlpha * window;
  col = 1.0 - exp(-col * 1.25);   // soft HDR-style highlight rolloff

  gl_FragColor = vec4(col, 1.0);
}
`;

/* ================================================================
   SCENE
================================================================ */

function createEmberGeometry(count) {
  const geometry = new THREE.InstancedBufferGeometry();
  geometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)
  );
  geometry.setIndex([0, 1, 2, 0, 2, 3]);

  const seeds = new Float32Array(count * 4);
  const types = new Float32Array(count);
  for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
  for (let i = 0; i < count; i++) {
    const t = Math.random();
    types[i] = t < 0.52 ? 0 : t < 0.79 ? 1 : t < 0.965 ? 2 : 3;
  }

  geometry.setAttribute("aSeed", new THREE.InstancedBufferAttribute(seeds, 4));
  geometry.setAttribute("aType", new THREE.InstancedBufferAttribute(types, 1));
  geometry.instanceCount = count;
  return geometry;
}

function EmberScene({ count, reducedMotion, pointer }) {
  const size = useThree((state) => state.size);
  const invalidate = useThree((state) => state.invalidate);

  const geometry = useMemo(() => createEmberGeometry(count), [count]);

  const { haze, embers, uniforms } = useMemo(() => {
    const shared = {
      uTime: { value: 20 },
      uViewport: { value: new THREE.Vector2(1, 1) },
      uMouse: { value: new THREE.Vector2(10, 10) },
      uMouseVel: { value: new THREE.Vector2() },
      uParallax: { value: new THREE.Vector2() },
      uMouseStrength: { value: 0 },
    };
    const base = { uniforms: shared, depthTest: false, depthWrite: false };
    return {
      uniforms: shared,
      haze: new THREE.ShaderMaterial({
        ...base,
        vertexShader: hazeVertex,
        fragmentShader: hazeFragment,
      }),
      embers: new THREE.ShaderMaterial({
        ...base,
        vertexShader: emberVertex,
        fragmentShader: emberFragment,
        transparent: true,
        blending: THREE.AdditiveBlending,
        side: THREE.DoubleSide,
      }),
    };
  }, []);

  useEffect(() => () => geometry.dispose(), [geometry]);
  useEffect(
    () => () => {
      haze.dispose();
      embers.dispose();
    },
    [haze, embers]
  );
  useEffect(() => invalidate(), [size, reducedMotion, invalidate]);

  // phones: draw the background at 30 fps to leave room for scrolling
  useEffect(() => {
    if (reducedMotion || !matchMedia("(max-width: 600px)").matches) return;
    const id = setInterval(invalidate, 33);
    return () => clearInterval(id);
  }, [reducedMotion, invalidate]);

  useFrame((_, delta) => {
    const dt = Math.min(Math.max(delta, 0), 0.05); // no jumps after tab switches
    uniforms.uViewport.value.set(size.width, size.height);

    if (reducedMotion) {
      uniforms.uMouseStrength.value = 0;
      uniforms.uParallax.value.set(0, 0);
      return;
    }

    uniforms.uTime.value += dt;

    const m = pointer.current;
    const aspect = size.width / size.height;
    const ease = 1 - Math.exp(-dt * 6);
    const mouse = uniforms.uMouse.value;

    if (m.active) {
      const tx = (m.x - 0.5) * aspect;
      const ty = 0.5 - m.y;
      if (mouse.x > 5) mouse.set(tx, ty);

      const dx = (tx - mouse.x) * ease;
      const dy = (ty - mouse.y) * ease;
      mouse.x += dx;
      mouse.y += dy;

      const vel = uniforms.uMouseVel.value;
      const inv = 1 / Math.max(dt, 0.001);
      vel.x += (THREE.MathUtils.clamp(dx * inv, -1, 1) - vel.x) * ease;
      vel.y += (THREE.MathUtils.clamp(dy * inv, -1, 1) - vel.y) * ease;
    } else {
      uniforms.uMouseVel.value.multiplyScalar(1 - ease);
    }

    const strength = uniforms.uMouseStrength;
    strength.value += ((m.active ? 1 : 0) - strength.value) * ease * 0.5;

    const parallax = uniforms.uParallax.value;
    const slow = ease * 0.35;
    parallax.x += ((m.active ? 0.5 - m.x : 0) - parallax.x) * slow;
    parallax.y += ((m.active ? m.y - 0.5 : 0) - parallax.y) * slow;
  });

  return (
    <>
      <mesh material={haze} frustumCulled={false} renderOrder={0}>
        <planeGeometry args={[2, 2]} />
      </mesh>
      <mesh geometry={geometry} material={embers} frustumCulled={false} renderOrder={1} />
    </>
  );
}

/* ================================================================
   COMPONENT
================================================================ */

// If WebGL is blocked or missing, skip the canvas and keep the CSS background.
let webglOk;
function hasWebGL() {
  if (webglOk === undefined) {
    const gl = document.createElement("canvas").getContext("webgl2");
    webglOk = !!gl;
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  }
  return webglOk;
}

class CanvasBoundary extends React.Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => typeof window !== "undefined" && window.matchMedia(query).matches
  );
  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);
  return matches;
}

/**
 * <PortfolioBackground />        fills the nearest positioned parent (e.g. .hero)
 * <PortfolioBackground fixed />  stays behind the whole page
 */
export default function PortfolioBackground({ fixed = false, children }) {
  const rootRef = useRef(null);
  const pointer = useRef({ x: 0.5, y: 0.5, active: false });
  const [visible, setVisible] = useState(true);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const mobile = useMediaQuery("(max-width: 600px)");

  // pause rendering while scrolled out of view
  useEffect(() => {
    const observer = new IntersectionObserver((entries) =>
      setVisible(entries[entries.length - 1].isIntersecting)
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);

  // listen on window, so the background never blocks clicks
  useEffect(() => {
    const move = (e) => {
      const rect = rootRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      pointer.current = { x, y, active: x >= 0 && x <= 1 && y >= 0 && y <= 1 };
    };
    const leave = () => {
      pointer.current.active = false;
    };
    const up = (e) => {
      if (e.pointerType !== "mouse") leave();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <div
        ref={rootRef}
        className={`portfolio-bg${fixed ? " portfolio-bg--fixed" : ""}`}
        aria-hidden="true"
      >
        {hasWebGL() && (
        <CanvasBoundary>
        <Canvas
          dpr={mobile ? 0.8 : [1, 1.5]}
          frameloop={!visible ? "never" : reducedMotion || mobile ? "demand" : "always"}
          gl={{ alpha: false, antialias: false }}
          style={{ pointerEvents: "none" }}
        >
          <EmberScene
            count={mobile ? 300 : 1100}
            reducedMotion={reducedMotion}
            pointer={pointer}
          />
        </Canvas>
        </CanvasBoundary>
        )}
      </div>
      {children}
    </>
  );
}