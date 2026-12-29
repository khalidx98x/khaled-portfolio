"use client";

import { useEffect, useRef } from "react";
import { loadImage, makeProgram, makeTexture, prefersStill, uniforms } from "@/components/night/gl";
import styles from "./walk.module.css";

const VERT = `attribute vec2 p; varying vec2 v; void main(){ v = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }`;

/** One painting, moved by soft "bones": every pixel looks up where it came from. */
const FRAG = `
precision highp float;
varying vec2 v;
uniform sampler2D uOpen, uShut;
uniform vec2 uEyes;
uniform float uTime, uLid, uTilt, uEarL, uEarR, uWag;

float area(vec2 p, vec2 c, float r){ vec2 d = p - c; return exp(-dot(d, d) / (r * r)); }
vec2 spin(vec2 p, vec2 c, float a){ vec2 d = p - c; float s = sin(a), k = cos(a); return c + vec2(k * d.x - s * d.y, s * d.x + k * d.y); }

void main(){
  vec2 q = v;
  // deep, slow breaths: ribs swell, back lifts, paws stay planted
  float breath = sin(uTime * 1.25);
  float body = 1. - smoothstep(.58, .74, v.y);
  q.y += breath * .0045 * body;
  q -= (q - vec2(.56, .46)) * breath * .016 * area(v, vec2(.58, .47), .20);
  // head follows you, turning on the neck
  float head = area(v, vec2(.29, .24), .21);
  head = smoothstep(.18, .75, head);
  q = mix(q, spin(q, vec2(.33, .40), uTilt), head);
  q.x -= uEyes.x * .009 * head;
  q.y -= uEyes.y * .005 * head;
  // ears flick on their own
  q = mix(q, spin(q, vec2(.225, .165), uEarL), smoothstep(.2, .8, area(v, vec2(.185, .10), .075)));
  q = mix(q, spin(q, vec2(.365, .165), uEarR), smoothstep(.2, .8, area(v, vec2(.395, .10), .075)));
  // the loose end of the scarf, travelling from the knot to the fringe
  float tail = smoothstep(.50, .78, v.y) * (1. - smoothstep(.25, .31, v.x));
  float wind = sin(uTime * 1.9 - v.y * 9.) + .5 * sin(uTime * 3.1 - v.y * 15.);
  q.x += wind * .011 * tail;
  q.y += cos(uTime * 2.3 - v.x * 14.) * .006 * tail;
  // tail
  float t = smoothstep(.56, .70, v.y) * smoothstep(.81, .86, v.x);
  q = mix(q, spin(q, vec2(.835, .55), sin(uTime * .9) * .05 + uWag), t);
  // fur ruffles along the back
  float back = smoothstep(.42, .55, v.x) * (1. - smoothstep(.34, .46, v.y));
  q += vec2(sin(uTime * 2.6 - v.x * 40.), cos(uTime * 2.2 - v.x * 33.)) * .0016 * back;

  // only the irises slide
  vec2 e = q - uEyes * vec2(.0046, .0026) * (smoothstep(.35, .9, area(q, vec2(.2435, .2235), .0165)) + smoothstep(.35, .9, area(q, vec2(.3365, .2235), .0165)));
  vec4 c = mix(texture2D(uOpen, e), texture2D(uShut, q), uLid);

  // sit him in the cold light: blue from the sky, a little coral from the dawn behind
  float l = dot(c.rgb, vec3(.3, .6, .1));
  float vivid = smoothstep(.10, .34, max(c.r, c.b) - min(c.g, min(c.r, c.b))); // the scarf and the eyes keep their warmth
  c.rgb = mix(c.rgb, vec3(l) * vec3(.80, .95, 1.25), .22 * (1. - vivid));
  float iris = (1. - uLid) * (area(q, vec2(.2435, .2235), .0125) + area(q, vec2(.3365, .2235), .0125));
  c.rgb += c.rgb * vec3(1.1, .62, .12) * iris * smoothstep(.12, .4, l);
  c.rgb += c.a * vec3(.10, .15, .23) * smoothstep(.55, 1., v.y) * .45;
  gl_FragColor = c;
}`;

export function PaintedWolf({ open, shut, label, hello }: { open: string; shut: string; label: string; hello: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const btn = ref.current;
    const cv = canvas.current;
    if (!btn || !cv) return;
    let petted = 0;
    const pet = () => {
      petted = performance.now();
      btn.dataset.pet = "true";
      window.clearTimeout(bye);
      bye = window.setTimeout(() => delete btn.dataset.pet, 2600);
    };
    let bye = 0;
    btn.addEventListener("click", pet);
    const off = () => {
      window.clearTimeout(bye);
      btn.removeEventListener("click", pet);
    };

    const gl = prefersStill() ? null : cv.getContext("webgl", { alpha: true, premultipliedAlpha: true });
    const prog = gl ? makeProgram(gl, VERT, FRAG) : null;
    if (!gl || !prog) return off;
    const u = uniforms(gl, prog);
    let raf = 0;
    let dead = false;
    let seen = true;
    const aim = { x: -0.5, y: 0.1 };
    const eyes = { x: 0, y: 0 };
    let moved = -9999;
    let tilt = 0;
    let lid = 0;
    let wag = 0;

    const move = (e: PointerEvent) => {
      const r = btn.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width * 0.29)) / (window.innerWidth * 0.4);
      const y = (e.clientY - (r.top + r.height * 0.22)) / (window.innerHeight * 0.5);
      const d = Math.max(1, Math.hypot(x, y));
      aim.x = x / d;
      aim.y = y / d;
      moved = performance.now();
    };

    /** a quick flick that settles, once every `every` seconds */
    const flick = (s: number, every: number, at: number) => {
      const t = (s % every) - at;
      return t > 0 && t < 0.7 ? Math.sin(t * 26) * Math.exp(-t * 7) * 0.22 : 0;
    };

    let last = performance.now();
    const t0 = last;
    function draw(t: number) {
      if (dead || !gl || !cv || !seen) return;
      const dt = Math.min(0.1, (t - last) / 1000);
      last = t;
      const s = (t - t0) / 1000;
      const w = Math.round(cv.clientWidth * Math.min(2, window.devicePixelRatio || 1));
      if (cv.width !== w) {
        cv.width = w;
        cv.height = w;
        gl.viewport(0, 0, w, w);
      }
      // nobody moving: he looks out over the valley, then back at you
      if (t - moved > 5000) {
        const away = s % 12 < 5;
        aim.x = away ? -0.95 : 0;
        aim.y = away ? 0.15 : 0;
      }
      const ease = (k: number) => 1 - Math.exp(-dt * k);
      eyes.x += (aim.x - eyes.x) * ease(5);
      eyes.y += (aim.y - eyes.y) * ease(5);
      const since = petted ? (t - petted) / 1000 : 99;
      const happy = since < 2.4;
      tilt += ((happy ? 0.075 : -eyes.x * 0.03) + Math.sin(s * 0.6) * 0.008 - tilt) * ease(4);
      const blink = s % 5.3;
      lid += ((happy || blink < 0.2 ? 1 : 0) - lid) * ease(happy ? 9 : 22);
      wag += ((happy ? Math.sin(s * 11) * 0.16 : 0) - wag) * ease(8);
      gl.uniform1f(u("uTime"), s);
      gl.uniform2f(u("uEyes"), eyes.x, eyes.y);
      gl.uniform1f(u("uLid"), lid);
      gl.uniform1f(u("uTilt"), tilt);
      gl.uniform1f(u("uEarL"), flick(s, 7.1, 2.2) + (happy ? -0.12 : 0));
      gl.uniform1f(u("uEarR"), flick(s, 9.7, 5.4) + (happy ? 0.12 : 0));
      gl.uniform1f(u("uWag"), wag);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      raf = requestAnimationFrame(draw);
    }
    const eye = new IntersectionObserver(([e]) => {
      const was = seen;
      seen = e.isIntersecting;
      if (seen && !was) raf = requestAnimationFrame(draw);
    });

    Promise.all([open, shut].map(loadImage))
      .then((imgs) => {
        if (dead) return;
        gl.useProgram(prog);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        imgs.forEach((im, i) => {
          gl.activeTexture(gl.TEXTURE0 + i);
          makeTexture(gl, im);
          gl.uniform1i(u(["uOpen", "uShut"][i]), i);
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
    return () => {
      off();
      dead = true;
      cancelAnimationFrame(raf);
      eye.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [open, shut]);

  return (
    <button aria-label={label} className={styles.wolf} ref={ref} type="button">
      <img alt="" src={open} />
      <canvas aria-hidden="true" ref={canvas} />
      <i aria-hidden="true" className={styles.steam} />
      <span className={styles.hello} role="status">
        <span>{hello}</span>
      </span>
    </button>
  );
}
