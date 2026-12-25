// Loading page: glowing arcs of light ripple outwards (the "light ripple" shader, Spectrum look) while drops of colour fall into the letters AK until they are full, then the page shows through.
// Click or press any key to skip. It is left out when arriving at a section, and with reduced motion.
(() => {
  const box = document.querySelector(".pre");
  if (!box || location.hash || matchMedia("(prefers-reduced-motion: reduce)").matches) { box?.remove(); return; }
  document.documentElement.classList.add("loading");
  const canvas = box.querySelector("canvas"), c = canvas.getContext("2d"), label = box.querySelector("p");
  const css = getComputedStyle(document.documentElement), v = name => css.getPropertyValue(name).trim();
  const ink = "#fff", paints = ["--accent", "--glow", "--d1", "--d2", "--d3"].map(v);
  const TAU = Math.PI * 2, started = performance.now(), MIN = 2300, MAX = 6500;
  let W, H, step, labelY, dots = [], field = [], surface, speed, top, bottom, left, right;
  let ready = false, level = 0, leaving = 0, last = started, spawn = 0, over = false;
  const drops = [], splash = [], rings = [], holes = [];
  // The light ripple. The shader is drawn on its own canvas and used as the backdrop of each frame.
  const glass = document.createElement("canvas"), gl = glass.getContext("webgl", { alpha: false });
  let uTime, uSize, lit = false;
  if (gl) {
    const program = gl.createProgram();
    for (const [type, code] of [[gl.VERTEX_SHADER, "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"], [gl.FRAGMENT_SHADER, `
      precision highp float;
      uniform vec2 resolution;
      uniform float time;
      void main() {
        vec2 uv = (gl_FragCoord.xy * 2.0 - resolution.xy) / min(resolution.x, resolution.y);
        float t = time * 0.05;
        vec3 color = vec3(0.0);
        for (int j = 0; j < 3; j++) {
          for (int i = 0; i < 5; i++) {
            color[j] += 0.002 * float(i * i) /
              abs(fract(t - 0.01 * float(j) + float(i) * 0.01) * 5.0 - length(uv) + mod(uv.x + uv.y, 0.2));
          }
        }
        gl_FragColor = vec4(color, 1.0);
      }`]]) {
      const shader = gl.createShader(type);
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.useProgram(program);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const place = gl.getAttribLocation(program, "p");
      gl.enableVertexAttribArray(place);
      gl.vertexAttribPointer(place, 2, gl.FLOAT, false, 0, 0);
      uTime = gl.getUniformLocation(program, "time");
      uSize = gl.getUniformLocation(program, "resolution");
      lit = true;
    }
  }
  function light(seconds) {
    c.fillStyle = "#000";
    c.fillRect(0, 0, W, H);
    if (!lit) return;
    gl.uniform1f(uTime, 1 + seconds * 1.9);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    c.drawImage(glass, 0, 0, W, H);
  }
  // A fixed sequence keeps the paint pattern the same after a resize.
  let seed = 7;
  const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;

  function layout() {
    const ratio = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight; seed = 7;
    canvas.width = W * ratio; canvas.height = H * ratio;
    c.setTransform(ratio, 0, 0, ratio, 0, 0);
    const fine = Math.min(1.5, devicePixelRatio || 1);
    glass.width = W * fine; glass.height = H * fine;
    if (lit) { gl.viewport(0, 0, glass.width, glass.height); gl.uniform2f(uSize, glass.width, glass.height); }
    const size = Math.min(W * .62, H * .56, 560);
    const mask = document.createElement("canvas"), m = mask.getContext("2d", { willReadFrequently: true });
    mask.width = W; mask.height = H;
    m.font = `800 ${size}px Archivo, Arial, sans-serif`;
    m.textAlign = "center"; m.textBaseline = "alphabetic";
    const base = H * .47 + size * .35;
    m.fillText("AK", W / 2, base);
    const px = m.getImageData(0, 0, W, H).data;
    step = Math.max(6.5, size / 46);
    dots = []; field = [];
    top = H; bottom = 0; left = W; right = 0;
    for (let row = 0, y = step / 2; y < H; y += step * .87, row++) {
      for (let x = row % 2 ? step : step / 2; x < W; x += step) {
        if (px[((y | 0) * W + (x | 0)) * 4 + 3] < 130) continue;
        const blot = Math.sin(x / size * 9 + Math.sin(y / size * 7) * 1.6) + Math.cos(y / size * 8 - x / size * 3);
        const pick = Math.floor((blot + 2) / 4 * paints.length * .999 + (rand() - .5) * .9);
        dots.push({ x, y, wobble: rand() * TAU, size: .8 + rand() * .32, paint: paints[Math.max(0, Math.min(paints.length - 1, pick))] });
        top = Math.min(top, y); bottom = Math.max(bottom, y); left = Math.min(left, x); right = Math.max(right, x);
      }
    }
    const gap = Math.max(24, Math.min(W, H) / 30);
    for (let y = gap / 2; y < H; y += gap) for (let x = gap / 2; x < W; x += gap) field.push([x, y]);
    surface = new Float32Array(64); speed = new Float32Array(64);
    labelY = base + Math.max(26, size * .1) + 13;
    label.style.top = labelY - 13 + "px";
  }

  const column = x => Math.max(0, Math.min(63, Math.round((x - left) / (right - left || 1) * 63)));
  const water = x => bottom + step - level * (bottom - top + step * 3) + surface[column(x)];
  function tear(x, y, r, paint) {
    c.fillStyle = paint;
    c.beginPath();
    c.moveTo(x, y - r * 2.5);
    c.bezierCurveTo(x + r * .3, y - r * 1.3, x + r, y - r * .8, x + r, y);
    c.arc(x, y, r, 0, Math.PI);
    c.bezierCurveTo(x - r, y - r * .8, x - r * .3, y - r * 1.3, x, y - r * 2.5);
    c.fill();
    c.fillStyle = "#ffffffb0";
    c.beginPath(); c.ellipse(x - r * .38, y - r * .1, r * .16, r * .34, .35, 0, TAU); c.fill();
  }

  function frame(now) {
    if (over) return;
    const dt = Math.min(.034, (now - last) / 1000), age = now - started;
    last = now;
    // Rise steadily to nine tenths, and finish only once the page itself is ready.
    const goal = Math.min(ready ? 1 : .9, age / MIN);
    level += (goal - level) * Math.min(1, dt * 7);
    if ((level > .985 && ready || age > MAX) && !leaving) leave(now);

    if (!leaving) {
      spawn -= dt;
      if (spawn <= 0 && level < .93) {
        spawn = .035 + Math.random() * .07;
        const d = dots[Math.random() * dots.length | 0];
        if (d) drops.push({ x: d.x, y: -20, v: 260 + Math.random() * 300, r: step * (.42 + Math.random() * .62), paint: d.paint });
      }
    }
    for (let i = 1; i < 63; i++) speed[i] += ((surface[i - 1] + surface[i + 1]) / 2 - surface[i]) * 70 * dt - surface[i] * 11 * dt;
    for (let i = 0; i < 64; i++) { speed[i] *= 1 - 1.9 * dt; surface[i] += speed[i] * dt * 9; }

    c.globalCompositeOperation = "source-over";
    light(age / 1000);

    // Quiet dots across the page. Rings from each landing drop pass through them.
    c.fillStyle = ink;
    for (let i = rings.length; i--;) if ((rings[i].t += dt) > 1.1) rings.splice(i, 1);
    for (const [x, y] of field) {
      if (Math.abs(x - W / 2) < 36 && Math.abs(y - labelY) < 20) continue;
      let lift = 0;
      for (const g of rings) {
        const away = Math.hypot(x - g.x, y - g.y) - g.t * 430;
        if (away > -46 && away < 46) lift += (1 - Math.abs(away) / 46) * (1 - g.t / 1.1);
      }
      c.globalAlpha = .1 + Math.min(.6, lift * .6);
      c.beginPath(); c.arc(x, y, 1.15 + Math.min(3, lift * 2.8), 0, TAU); c.fill();
    }
    c.globalAlpha = 1;

    const seconds = now / 1000;
    for (const d of dots) {
      const line = water(d.x) + Math.sin(d.x / step * .31 + seconds * 3.2) * step * .55;
      const full = Math.max(0, Math.min(1, (d.y - line) / (step * 2.4)));
      if (full < 1) {
        c.fillStyle = ink; c.globalAlpha = .5 * (1 - full);
        c.beginPath(); c.arc(d.x, d.y, step * .15, 0, TAU); c.fill();
        c.globalAlpha = 1;
      }
      if (full > 0) {
        const pulse = 1 + Math.sin(seconds * 3 + d.wobble) * .07;
        c.fillStyle = d.paint;
        c.beginPath(); c.arc(d.x, d.y, step * .5 * d.size * full * pulse, 0, TAU); c.fill();
      }
    }

    for (let i = drops.length; i--;) {
      const d = drops[i];
      d.v += 1500 * dt; d.y += d.v * dt;
      const line = water(d.x);
      if (d.y >= Math.max(line, top)) {
        const at = column(d.x);
        speed[at] += d.r * 1.7;
        if (rings.length < 7) rings.push({ x: d.x, y: d.y, t: 0 });
        for (let k = 0; k < 4; k++) splash.push({ x: d.x, y: line, vx: (Math.random() - .5) * 250, vy: -120 - Math.random() * 190, r: d.r * (.2 + Math.random() * .24), paint: d.paint });
        drops.splice(i, 1);
      } else tear(d.x, d.y, d.r, d.paint);
    }
    for (let i = splash.length; i--;) {
      const s = splash[i];
      s.vy += 900 * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.r -= dt * 3.4;
      if (s.r <= 0) { splash.splice(i, 1); continue; }
      c.fillStyle = s.paint; c.beginPath(); c.arc(s.x, s.y, s.r, 0, TAU); c.fill();
    }
    label.textContent = Math.round(Math.min(1, level * 1.012) * 100) + "%";

    // Leaving: drops open up in the sheet until the page underneath is clear.
    if (leaving) {
      const t = (now - leaving) / 820;
      c.globalCompositeOperation = "destination-out";
      for (const h of holes) {
        const g = Math.max(0, Math.min(1, (t - h.wait) / (1 - h.wait)));
        if (g) { c.beginPath(); c.arc(h.x, h.y, h.far * g * g * (3 - 2 * g), 0, TAU); c.fill(); }
      }
      if (t >= 1) return finish();
    }
    requestAnimationFrame(frame);
  }
  function leave(now) {
    leaving = now;
    label.style.opacity = 0;
    box.style.background = "none";
    document.documentElement.classList.remove("loading");
    const far = Math.hypot(W, H);
    holes.push({ x: W / 2, y: H * .47, wait: 0, far: far * .56 });
    for (let i = 0; i < 9; i++) holes.push({ x: W * ((i * .37 + .09) % 1), y: H * ((i * .61 + .14) % 1), wait: .06 + i * .045, far: far * .3 });
  }
  function finish() {
    if (over) return;
    over = true;
    document.documentElement.classList.remove("loading");
    box.remove();
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    removeEventListener("resize", layout);
    for (const type of ["pointerdown", "keydown"]) removeEventListener(type, skip);
  }
  function skip() { ready = true; if (!leaving && dots.length) leave(performance.now()); }

  addEventListener("resize", layout);
  for (const type of ["pointerdown", "keydown"]) addEventListener(type, skip);
  if (document.readyState === "complete") ready = true;
  else addEventListener("load", () => { ready = true; });
  // Whatever happens, nobody stays behind the loading page.
  setTimeout(finish, MAX + 2000);
  const begin = () => { if (over) return; layout(); last = performance.now(); requestAnimationFrame(frame); };
  document.fonts.load("800 100px Archivo", "AK").then(begin, begin);
})();
