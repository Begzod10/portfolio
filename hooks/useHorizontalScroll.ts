import { useEffect, useRef } from "react";

export function useHorizontalScroll<T extends HTMLElement>({
   wheelSpeed = 2,
   dragSpeed = 1, // >1 = faster drag
   inertia = 0.92, // 0.9–0.96 works well
} = {}) {
   const ref = useRef<T | null>(null);

   useEffect(() => {
      const el = ref.current;
      if (!el) return;

      // wheel (vertical -> horizontal)
      const onWheel = (e: WheelEvent) => {
         const delta = e.shiftKey ? e.deltaX : e.deltaY;
         if (delta === 0) return;
         e.preventDefault();
         el.scrollLeft += delta * wheelSpeed;
      };

      // drag
      let isDown = false;
      let startX = 0;
      let startLeft = 0;
      let vx = 0; // velocity for inertia
      let raf = 0;

      const onPointerDown = (e: PointerEvent) => {
         isDown = true;
         el.setPointerCapture(e.pointerId);
         startX = e.clientX;
         startLeft = el.scrollLeft;
         vx = 0;
         if (raf) cancelAnimationFrame(raf);
      };

      const onPointerMove = (e: PointerEvent) => {
         if (!isDown) return;
         const dx = (e.clientX - startX) * dragSpeed;
         const next = startLeft - dx;
         vx = el.scrollLeft - next;
         el.scrollLeft = next;
      };

      const onPointerUp = (e: PointerEvent) => {
         if (!isDown) return;
         isDown = false;
         el.releasePointerCapture(e.pointerId);
         // inertia
         const tick = () => {
            vx *= inertia;
            if (Math.abs(vx) < 0.5) return;
            el.scrollLeft -= vx;
            raf = requestAnimationFrame(tick);
         };
         raf = requestAnimationFrame(tick);
      };

      el.addEventListener("wheel", onWheel, { passive: false });
      el.addEventListener("pointerdown", onPointerDown);
      el.addEventListener("pointermove", onPointerMove);
      el.addEventListener("pointerup", onPointerUp);
      el.addEventListener("pointercancel", onPointerUp);
      el.addEventListener("pointerleave", onPointerUp);

      return () => {
         el.removeEventListener("wheel", onWheel);
         el.removeEventListener("pointerdown", onPointerDown);
         el.removeEventListener("pointermove", onPointerMove);
         el.removeEventListener("pointerup", onPointerUp);
         el.removeEventListener("pointercancel", onPointerUp);
         el.removeEventListener("pointerleave", onPointerUp);
         if (raf) cancelAnimationFrame(raf);
      };
   }, [wheelSpeed, dragSpeed, inertia]);

   return ref;
}
