"use client";

import { useEffect, useRef, useState } from "react";
import { loadImage, makeProgram, makeTexture, prefersStill, uniforms } from "./gl";
import styles from "./night.module.css";

export type Scene = { id: string; src: string; depth: string; /** what to keep in view on narrow screens, 0 to 1 */ focus: number };

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

/**
 * Two paintings, each with a depth map. Every pixel is pushed by its own depth,
 * so near things slide more than far ones. Between scenes the picture is wiped
 * with brush strokes while the camera drops, like a lift passing a floor.
 */
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D uA, uB, uDA, uDB;
uniform vec2 uRes, uMouse;
uniform float uTime, uT, uImg, uFA, uFB, uLamp, uEmber;

float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }

// cover-fit the picture, zoomed in a little so the parallax never shows an edge
vec2 fit(vec2 uv, float focus){
  float r = uRes.x / uRes.y;
  vec2 s = r > uImg ? vec2(1., uImg / r) : vec2(r / uImg, 1.);
  s *= .9;
  vec2 c = vec2(clamp(focus, s.x * .5 + .04, 1. - s.x * .5 - .04), .5);
  vec2 q = c + (uv - .5) * s;
  return vec2(q.x, 1. - q.y);
}

// walk from the nearest layer to the farthest, then settle between the last two steps
vec2 dig(sampler2D d, vec2 uv, vec2 push){
  const float N = 24.;
  float above = 0., layer = 1.;
  float jit = hash(uv * uRes) / N;
  for (int i = 0; i < 25; i++) {
    layer = 1. - float(i) / N + jit * .5;
    float gap = layer - texture2D(d, uv - push * (layer - .35)).r;
    if (gap <= 0.) { layer += (gap / min(gap - above, -.0001)) / N; break; }
    above = gap;
  }
  return uv - push * (layer - .35);
}

vec3 paint(sampler2D img, sampler2D dep, vec2 uv, vec2 push){
  vec2 q = dig(dep, uv, push);
  vec3 c = texture2D(img, q).rgb;
  float z = texture2D(dep, q).r;
  // windows and lanterns flicker, each on its own clock
  float lum = max(c.r, c.b);
  float warm = smoothstep(.55, .95, lum) * smoothstep(.12, .45, lum - min(c.g, min(c.r, c.b)));
  float cell = noise(q * vec2(30., 17.) + 3.);
  float beat = .5 + .5 * sin(uTime * 1.7 + cell * 24.) * sin(uTime * .9 + cell * 11.);
  c += c * warm * (beat * .5 - .1) * smoothstep(.1, .22, z); // the moon keeps still
  // mist between the layers
  float fog = fbm(vec2(q.x * 3. + uTime * .035, q.y * 4. - uTime * .012) + z * 3.);
  c = mix(c, vec3(.17, .29, .34) + c * .35, smoothstep(.42, .85, fog) * (1. - smoothstep(.12, .62, z)) * .5);
  return c;
}

float embers(vec2 uv){
  float s = 0.;
  for (int i = 0; i < 3; i++) {
    float k = float(i);
    float g = 7. + k * 6.;
    vec2 p = uv * vec2(uRes.x / uRes.y, 1.) * g + uMouse * (1.6 - k * .5);
    p.y -= uTime * (.12 + k * .06); p.x += sin(uTime * .3 + p.y * .8 + k) * .35;
    vec2 id = floor(p), f = fract(p) - .5;
    float h = hash(id + k * 17.);
    vec2 o = vec2(hash(id + 3.1), hash(id + 8.7)) - .5;
    float on = step(.82, h);
    s += on * smoothstep(.07, 0., length(f - o * .7)) * (.45 + .55 * sin(uTime * (1. + h * 3.) + h * 30.));
  }
  return max(s, 0.);
}

void main(){
  vec2 m = uMouse * vec2(.030, -.018) + vec2(sin(uTime * .21), cos(uTime * .17)) * .004;
  float t = smoothstep(0., 1., uT);
  vec2 dropA = vec2(0., t * .07);
  vec2 dropB = vec2(0., -(1. - t) * .07);

  // brush-stroke edge: long horizontal streaks with a ragged lip, climbing the screen
  float streak = fbm(vec2(v.x * 2.2, v.y * 26.)) * .5 + fbm(v * vec2(9., 60.)) * .16;
  float edge = v.y + (streak - .33) * .75;
  float w = uT <= .001 ? 0. : uT >= .999 ? 1. : smoothstep(.0, .035, t * 1.9 - .42 - edge);

  vec3 c;
  if (w < .999) c = paint(uA, uDA, fit(v, uFA), m + dropA);
  if (w > .001) {
    vec3 b = paint(uB, uDB, fit(v, uFB), m + dropB);
    c = w > .999 ? b : mix(c, b, w);
    c += vec3(1., .55, .22) * w * (1. - w) * 1.6; // wet paint catches the light
  }

  // the pointer carries a lantern
  vec2 l = (v - vec2(uMouse.x, -uMouse.y) * .5 - .5) * vec2(uRes.x / uRes.y, 1.);
  c += (c * 1.5 + .02) * vec3(1., .68, .38) * exp(-dot(l, l) * 11.) * uLamp;

  if (uEmber > 0.) c += vec3(1., .62, .3) * embers(v) * .8;
  vec2 q = v - .5;
  c *= 1. - dot(q, q) * .75;
  c += (hash(v * uRes + fract(uTime) * 61.) - .5) * .035;
  gl_FragColor = vec4(c, 1.);
}`;

type Loaded = { color: WebGLTexture | null; depth: WebGLTexture | null };

export function PaintedWorld({ scenes, embers = true }: { scenes: Scene[]; embers?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  // the plain painting that shows before, or without, WebGL
  const [plain, setPlain] = useState(0);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const still = prefersStill();
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
    const prog = gl ? makeProgram(gl, VERT, FRAG) : null;

    const floors = () => Array.from(document.querySelectorAll<HTMLElement>("[data-floor]"));
    /** Where the lift is: 1.4 means 40% of the way from floor 1 to floor 2. */
    const position = () => {
      const h = window.innerHeight;
      const f = floors();
      let pos = 0;
      for (let i = 1; i < f.length; i++) {
        const top = f[i].getBoundingClientRect().top;
        pos = i - 1 + Math.min(1, Math.max(0, 1 - top / h));
        if (top > 0) break;
      }
      return pos;
    };

    if (!gl || !prog) {
      const on = () => setPlain(Math.min(scenes.length - 1, Math.round(position())));
      on();
      window.addEventListener("scroll", on, { passive: true });
      return () => window.removeEventListener("scroll", on);
    }

    let raf = 0;
    let dead = false;
    let ratio = 16 / 9;
    const u = uniforms(gl, prog);
    const tex: (Loaded | undefined)[] = [];
    const asked = new Set<number>();
    const load = async (i: number) => {
      if (i < 0 || i >= scenes.length || asked.has(i)) return;
      asked.add(i);
      try {
        const [c, d] = await Promise.all([loadImage(scenes[i].src), loadImage(scenes[i].depth)]);
        if (dead) return;
        ratio = c.width / c.height;
        tex[i] = { color: makeTexture(gl, c), depth: makeTexture(gl, d) };
        cv.dataset.ready = "true";
        if (still) requestAnimationFrame(draw);
      } catch {
        asked.delete(i);
      }
    };

    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "p");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    ["uA", "uB", "uDA", "uDB"].forEach((n, i) => gl.uniform1i(u(n), i));

    let scale = Math.min(1.5, window.devicePixelRatio || 1);
    const size = () => {
      cv.width = Math.round(cv.clientWidth * scale);
      cv.height = Math.round(cv.clientHeight * scale);
      gl.viewport(0, 0, cv.width, cv.height);
      if (still) requestAnimationFrame(draw);
    };

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    let lamp = 0;
    let lampOn = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      lampOn = 1;
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    // a tilted phone looks around too, where the browser allows it without asking
    const tilt = (e: DeviceOrientationEvent) => {
      if (e.gamma === null || e.beta === null) return;
      mouse.tx = Math.max(-1, Math.min(1, e.gamma / 28));
      mouse.ty = Math.max(-1, Math.min(1, (e.beta - 45) / 28));
    };

    let eased = position();
    let last = performance.now();
    let slow = 0;
    const t0 = last;
    function draw(now: number = performance.now()) {
      if (dead || !gl || !cv) return;
      const dt = Math.min(0.1, (now - last) / 1000);
      last = now;
      const target = position();
      eased = still ? target : eased + (target - eased) * (1 - Math.exp(-dt * 9));
      mouse.x += (mouse.tx - mouse.x) * (1 - Math.exp(-dt * 3.5));
      mouse.y += (mouse.ty - mouse.y) * (1 - Math.exp(-dt * 3.5));
      lamp += (lampOn - lamp) * (1 - Math.exp(-dt * 2));
      let i = Math.min(scenes.length - 1, Math.floor(eased + 0.0005));
      let t = Math.min(1, Math.max(0, eased - i));
      load(i);
      load(i + 1);
      const j = Math.min(scenes.length - 1, i + 1);
      if (still) {
        // no wipes: change picture once, halfway
        if (t > 0.5) i = j;
        t = 0;
      }
      const a = tex[i] ?? tex[j];
      const b = tex[j] ?? a;
      if (a && b) {
        [a.color, b.color, a.depth, b.depth].forEach((x, k) => {
          gl.activeTexture(gl.TEXTURE0 + k);
          gl.bindTexture(gl.TEXTURE_2D, x);
        });
        gl.uniform2f(u("uRes"), cv.width, cv.height);
        gl.uniform2f(u("uMouse"), still ? 0 : mouse.x, still ? 0 : mouse.y);
        gl.uniform1f(u("uTime"), still ? 4 : (now - t0) / 1000);
        gl.uniform1f(u("uT"), tex[j] ? t : 0);
        gl.uniform1f(u("uImg"), ratio);
        gl.uniform1f(u("uFA"), scenes[i].focus);
        gl.uniform1f(u("uFB"), scenes[j].focus);
        gl.uniform1f(u("uLamp"), still ? 0 : lamp);
        gl.uniform1f(u("uEmber"), embers ? 1 : 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (still) return;
      // slow machine: paint fewer pixels rather than drop frames
      slow = dt > 0.03 ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 40 && scale > 0.6) {
        scale *= 0.75;
        slow = 0;
        size();
      }
      raf = requestAnimationFrame(draw);
    }
    const wake = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(draw);
      }
    };
    const onScroll = () => {
      if (still) requestAnimationFrame(draw);
    };

    size();
    raf = requestAnimationFrame(draw);
    window.addEventListener("resize", size);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("deviceorientation", tilt);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", wake);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("deviceorientation", tilt);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", wake);
    };
  }, [scenes, embers]);

  return (
    <div aria-hidden="true" className={styles.world} style={{ backgroundImage: `url(${scenes[plain].src})`, backgroundPosition: `${scenes[plain].focus * 100}% 50%` }}>
      <canvas className={styles.worldCanvas} ref={ref} />
    </div>
  );
}
