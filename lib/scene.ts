// Orthographic projection. One drawing unit maps to one pixel on a 640×390 stage.
export function mountScene(
   canvas: HTMLCanvasElement,
   animate: boolean,
   compact: boolean,
   state: { dx: number; dy: number; seconds: number }
) {
   const ctx = canvas.getContext("2d");
   if (!ctx) return () => {};
   const c = ctx;
   let dx = state.dx,
      dy = state.dy,
      tx = 0,
      ty = 0,
      seconds = state.seconds,
      last = 0,
      frame = 0;
   type Point = [number, number];
   function draw() {
      const angle = Math.PI / 4 + dx * 0.18 + 0.045 * Math.sin(seconds * 0.55);
      const tilt = 0.5 + dy * 0.075,
         co = Math.cos(angle),
         si = Math.sin(angle);
      function project(x: number, y: number, z: number): Point {
         return [
            320 + x * co - y * si,
            192 + (x * si + y * co) * Math.sin(tilt) - z * Math.cos(tilt),
         ];
      }
      function path(points: Point[], color: string, width = 1, fill?: string | CanvasGradient) {
         c.beginPath();
         points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
         if (fill) {
            c.closePath();
            c.fillStyle = fill;
            c.fill();
         }
         c.strokeStyle = color;
         c.lineWidth = width;
         c.stroke();
      }
      function dot([x, y]: Point, r: number, color: string) {
         c.fillStyle = color;
         c.beginPath();
         c.arc(x, y, r, 0, Math.PI * 2);
         c.fill();
      }
      function slab(x: number, y: number, z: number, r: number, h: number, bright = false) {
         function ring(a: number) {
            return [
               project(x - r, y - r, a),
               project(x + r, y - r, a),
               project(x + r, y + r, a),
               project(x - r, y + r, a),
            ];
         }
         const top = ring(z),
            bottom = ring(z - h);
         const fill = c.createLinearGradient(top[3][0], top[0][1], top[1][0], top[2][1]);
         fill.addColorStop(0, bright ? "#86cfff" : "#365497");
         fill.addColorStop(0.52, bright ? "#4176ed" : "#1d3566");
         fill.addColorStop(1, bright ? "#393caa" : "#141f43");
         for (const i of [1, 2]) {
            path(
               [top[i], bottom[i], bottom[i + 1], top[i + 1]],
               "#6b9eff99",
               1,
               bright ? (i === 1 ? "#2c35a7" : "#1c56c7") : i === 1 ? "#0d1734" : "#182953"
            );
         }
         path(top, bright ? "#cafaff" : "#80adff", 1.4, fill);
         if (r > 38)
            for (let j = 0; j < 3; j++) dot(project(-r + 12 + 8 * j, r, z - h / 2), 2, "#7fffe6");
      }
      c.clearRect(0, 0, 640, 390);
      for (let i = -400; i <= 400; i += 32) {
         path([project(i, -500, -48), project(i, 500, -48)], "#699fff1c");
         path([project(-500, i, -48), project(500, i, -48)], "#699fff1c");
      }
      for (let i = 0; i < 54; i++) {
         const x = (i * 277) % 640,
            y = (i * 157) % 390;
         dot(
            [x, y + Math.sin(seconds + i) * 4],
            0.8 + 0.5 * Math.sin(seconds * 1.4 + i),
            "#88bfffaa"
         );
      }
      const nodes: [number, number, string][] = [
         [-225, 0, "React"],
         [0, -225, "Redis"],
         [0, 225, "PostgreSQL"],
         [225, 0, "Celery"],
      ];
      for (const [i, [x, y]] of nodes.entries()) {
         for (const offset of [-6, 6]) {
            const wire = (f: number) =>
               project(x * f + (y ? offset : 0), y * f + (x ? offset : 0), -30);
            path([wire(0), wire(1)], "#579dff9c", 1.5);
            const u = (seconds * 0.38 + i * 0.24) % 1;
            for (let j = 0; j < 14; j++) {
               const t = u - j * 0.009;
               if (t < 0) continue;
               dot(
                  wire(offset > 0 ? t : 1 - t),
                  2.9 - j * 0.16,
                  offset > 0 ? "#78fdff" : "#9c94ff"
               );
            }
         }
      }
      const label = (text: string, [x, y]: Point) => {
         c.font = compact ? "600 20px ui-monospace,monospace" : "600 16px ui-monospace,monospace";
         c.textAlign = "center";
         c.fillStyle = "#d6e6ff";
         c.fillText(text, x, y);
      };
      for (const [i, [x, y, name]] of nodes.entries()) {
         const z = -5 + Math.sin(seconds * 1.2 + i) * 4;
         slab(x, y, -26, 33, 9);
         slab(x, y, z, 27, 11);
         const center = project(x, y, z + 3);
         dot(center, 11, "#75dfff33");
         dot(center, 5, i % 2 ? "#ccbcff" : "#64f2eb");
         label(name, project(x, y, i < 2 ? 44 : -86));
      }
      for (let i = 0; i < 3; i++) {
         const h = -22 + i * 43 + Math.sin(seconds * 1.4 - i * 0.45) * 5;
         c.shadowColor = "#357bff99";
         c.shadowBlur = compact ? 0 : 16;
         slab(0, 0, h, 69, 19, i === 2);
         c.shadowBlur = 0;
      }
      const mark = project(0, 0, 66 + Math.sin(seconds * 1.4 - 0.9) * 5);
      c.save();
      c.translate(...mark);
      c.scale(1, 0.82);
      c.font = "bold 24px ui-monospace,monospace";
      c.fillStyle = "#fff";
      c.fillText("</>", 0, 8);
      c.restore();
      label("FastAPI", project(0, 0, 151));
   }
   function loop(now: number) {
      if (now - last >= (compact ? 48 : 24)) {
         seconds += Math.min((now - last) / 1000, 0.08);
         last = now;
         dx += (tx - dx) * 0.13;
         dy += (ty - dy) * 0.13;
         draw();
      }
      frame = requestAnimationFrame(loop);
   }
   function resize() {
      const scale = Math.min(compact ? 1.25 : 2, (canvas.clientWidth * devicePixelRatio) / 640);
      canvas.width = Math.round(640 * scale);
      canvas.height = Math.round(390 * scale);
      c.setTransform(scale, 0, 0, scale, 0, 0);
      draw();
   }
   function move(e: PointerEvent) {
      const rect = canvas.getBoundingClientRect();
      tx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ty = ((e.clientY - rect.top) / rect.height) * 2 - 1;
   }
   function reset() {
      tx = ty = 0;
   }
   const observer = new ResizeObserver(resize);
   observer.observe(canvas);
   if (animate) {
      frame = requestAnimationFrame(loop);
      canvas.addEventListener("pointermove", move);
      canvas.addEventListener("pointerleave", reset);
   }
   return () => {
      Object.assign(state, { dx, dy, seconds });
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
   };
}
