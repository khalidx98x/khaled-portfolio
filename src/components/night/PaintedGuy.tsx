"use client";

import { useEffect, useRef } from "react";
import { loadImage, makeProgram, makeTexture, prefersStill, uniforms } from "./gl";
import styles from "./night.module.css";

const A = "/media/night/guy-";
const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

/**
 * A rig made from one painting. Each "bone" is a pivot, a soft area of influence
 * and a small move; every pixel looks up where it came from. The three frames
 * share every pixel except the face, so swapping them reads as a glance and a blink.
 */
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D uDown, uLook, uBlink;
uniform float uTime, uGaze, uLid, uNod, uTurn, uPoke;
const float R = 1.315; // height over width

float area(vec2 p, vec2 c, float r){ vec2 d = (p - c) * vec2(1., R); return exp(-dot(d, d) / (r * r)); }
vec2 spin(vec2 p, vec2 c, float a){
  vec2 d = (p - c) * vec2(1., R); float s = sin(a), k = cos(a);
  return c + vec2(k * d.x - s * d.y, s * d.x + k * d.y) / vec2(1., R);
}

void main(){
  vec2 q = v;
  float breath = sin(uTime * 1.5);
  // chest and shoulders fill, the head rides on top
  q.y += breath * .0042 * (1. - smoothstep(.30, .56, v.y));
  q.x -= (q.x - .60) * breath * .010 * area(v, vec2(.60, .36), .22);
  // head: tips on the neck
  float head = 1. - smoothstep(.17, .27, v.y);
  q = mix(q, spin(q, vec2(.547, .246), uNod) + vec2(uTurn, 0.), head);
  // drawing hand: small loops with pauses
  float busy = smoothstep(-.2, .5, sin(uTime * .55)) * (1. - uGaze);
  vec2 loop = vec2(sin(uTime * 5.1) * .006 + sin(uTime * 2.3) * .004, cos(uTime * 4.3) * .0035);
  q -= loop * busy * area(v, vec2(.29, .425), .085);
  // hood cords and hanging feet
  q.x += sin(uTime * 1.5 - .7) * .004 * area(v, vec2(.525, .33), .06);
  q = mix(q, spin(q, vec2(.27, .72), sin(uTime * 1.1) * .055 + uPoke * .16), smoothstep(.74, .84, v.y) * area(v, vec2(.235, .835), .13));
  q = mix(q, spin(q, vec2(.42, .79), sin(uTime * 1.1 + 1.9) * .050 - uPoke * .12), smoothstep(.80, .89, v.y) * area(v, vec2(.37, .90), .14));

  vec4 c = mix(texture2D(uDown, q), mix(texture2D(uLook, q), texture2D(uBlink, q), uLid), uGaze);
  // the tablet lights him from below
  float glow = .75 + .25 * sin(uTime * 2.1) * sin(uTime * 1.3);
  c.rgb += c.a * c.rgb * vec3(1., .55, .22) * glow * (area(v, vec2(.32, .49), .15) * .5 + area(v, vec2(.44, .16), .12) * .22);
  gl_FragColor = c;
}`;

export function PaintedGuy({ hello }: { hello: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const btn = ref.current;
    const cv = canvas.current;
    if (!btn || !cv || prefersStill()) return;
    const gl = cv.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    const prog = gl ? makeProgram(gl, VERT, FRAG) : null;
    if (!gl || !prog) return;
    const u = uniforms(gl, prog);
    let raf = 0;
    let dead = false;
    let near = false;
    let seen = true;
    let turn = 0;
    let poke = 0;
    const now = { gaze: 0, nod: 0, turn: 0, poke: 0 };

    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width * 0.5) / r.width;
      const y = (e.clientY - r.top - r.height * 0.25) / r.height;
      near = Math.hypot(x, y) < 0.75;
      turn = Math.max(-1, Math.min(1, x));
    };
    const tap = () => {
      poke = 1;
      near = true;
    };
    const eye = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) raf = requestAnimationFrame(draw);
    });

    let last = performance.now();
    const t0 = last;
    function draw(t: number) {
      if (dead || !gl || !cv || !btn || !seen) return;
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      const s = (t - t0) / 1000;
      const w = Math.round(cv.clientWidth * Math.min(2, window.devicePixelRatio || 1));
      if (cv.width !== w) {
        cv.width = w;
        cv.height = Math.round(w * 1.315);
        gl.viewport(0, 0, cv.width, cv.height);
      }
      // he also looks up by himself now and then
      const look = near || document.activeElement === btn || s % 11 > 8.6;
      btn.dataset.look = String(look);
      const ease = (k: number) => 1 - Math.exp(-dt * k);
      now.gaze += ((look ? 1 : 0) - now.gaze) * ease(14);
      now.nod += ((look ? -0.05 + turn * 0.03 : Math.sin(s * 0.7) * 0.018) - now.nod) * ease(5);
      now.turn += ((look ? -turn * 0.008 : 0) - now.turn) * ease(5);
      poke *= Math.exp(-dt * 1.6);
      now.poke = poke * Math.sin(s * 9);
      const blink = s % 3.7;
      gl.uniform1f(u("uTime"), s);
      gl.uniform1f(u("uGaze"), now.gaze);
      gl.uniform1f(u("uLid"), blink < 0.13 || (blink > 0.3 && blink < 0.38 && s % 7.4 > 3.7) ? 1 : 0);
      gl.uniform1f(u("uNod"), now.nod);
      gl.uniform1f(u("uTurn"), now.turn);
      gl.uniform1f(u("uPoke"), now.poke);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    }

    Promise.all(["down", "look", "blink"].map((n) => loadImage(`${A}${n}.webp`)))
      .then((imgs) => {
        if (dead) return;
        gl.useProgram(prog);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        imgs.forEach((im, i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          makeTexture(gl, im);
          gl.uniform1i(u(["uDown", "uLook", "uBlink"][i]), i);
        });
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(prog, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        btn.dataset.live = "true";
        eye.observe(btn);
        raf = requestAnimationFrame(draw);
      })
      .catch(() => undefined);
    window.addEventListener("pointermove", move, { passive: true });
    btn.addEventListener("click", tap);
    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      eye.disconnect();
      window.removeEventListener("pointermove", move);
      btn.removeEventListener("click", tap);
    };
  }, []);

  return (
    <button aria-label="Khaled's painted character, drawing on a rooftop. Press to say hi." className={styles.guy} ref={ref} type="button">
      <img alt="" src={`${A}down.webp`} />
      <canvas aria-hidden="true" ref={canvas} />
      <span aria-hidden="true" className={styles.hello}>
        {hello}
      </span>
    </button>
  );
}
