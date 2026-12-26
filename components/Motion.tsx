"use client";
import { useEffect } from "react";
export default function Motion() {
   useEffect(() => {
      const media = matchMedia("(prefers-reduced-motion: reduce)");
      const fine = matchMedia("(hover:hover) and (pointer:fine)");
      const main = document.querySelector("main")!;
      const progress = document.querySelector<HTMLElement>(".reading")!;
      const timeline = main.querySelector<HTMLElement>(".timeline");
      const scene = main.querySelector<HTMLElement>(".showcase");
      const cursor = document.querySelector<HTMLElement>(".halo")!;
      let raf = 0,
         active: HTMLElement | null = null;
      function scroll() {
         raf = 0;
         const max = document.documentElement.scrollHeight - innerHeight;
         progress.style.transform =
            "scaleX(" + (max > 0 ? Math.max(0, Math.min(1, scrollY / max)) : 0) + ")";
         if (timeline) {
            const rect = timeline.getBoundingClientRect();
            timeline.style.setProperty(
               "--travel",
               String(Math.min(1, Math.max(0, (innerHeight * 0.76 - rect.top) / rect.height)))
            );
         }
         if (scene)
            scene.style.setProperty(
               "--shift",
               media.matches || !fine.matches ? "0px" : Math.min(38, scrollY * 0.085) + "px"
            );
      }
      function update() {
         if (!raf) raf = requestAnimationFrame(scroll);
      }
      const observer = new IntersectionObserver(
         (entries) => {
            for (const entry of entries)
               if (entry.isIntersecting) {
                  const node = entry.target as HTMLElement;
                  observer.unobserve(node);
                  if (media.matches) continue;
                  if (node.dataset.count) {
                     const value = Number(node.dataset.count);
                     const start = performance.now();
                     function tick(now: number) {
                        if (!node.isConnected) return;
                        const k = Math.min(1, Math.max(0, (now - start) / 850));
                        node.textContent = String(Math.round(value * (1 - (1 - k) ** 3)));
                        if (k < 1) requestAnimationFrame(tick);
                     }
                     requestAnimationFrame(tick);
                  } else node.classList.add("revealed");
               }
         },
         { threshold: 0.05 }
      );
      const register = () =>
         main
            .querySelectorAll(".card,.timeline article,.line,.contact-list a,[data-count]")
            .forEach((el) => observer.observe(el));
      register();
      const cards = main.querySelector(".cards");
      const changes = new MutationObserver(() => {
         register();
         update();
      });
      if (cards) changes.observe(cards, { childList: true });
      function release() {
         if (active) {
            active.style.removeProperty("transform");
            active.style.removeProperty("--spot");
            active = null;
         }
      }
      function move(e: PointerEvent) {
         if (!fine.matches || media.matches || e.pointerType !== "mouse") return;
         cursor.style.opacity = "1";
         cursor.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
         const el = (e.target as Element).closest<HTMLElement>(".card,.btn");
         if (el !== active) release();
         if (!el) return;
         active = el;
         const r = el.getBoundingClientRect(),
            x = (e.clientX - r.left) / r.width - 0.5,
            y = (e.clientY - r.top) / r.height - 0.5;
         if (el.classList.contains("card")) {
            el.style.transform =
               "perspective(950px) rotateX(" +
               -y * 8 +
               "deg) rotateY(" +
               x * 9 +
               "deg) translateY(-4px)";
            el.style.setProperty("--spot", (x + 0.5) * 100 + "% " + (y + 0.5) * 100 + "%");
         } else el.style.transform = "translate(" + x * 10 + "px," + y * 9 + "px)";
      }
      function leave() {
         release();
         cursor.style.opacity = "0";
      }
      const abort = new AbortController();
      const options = { passive: true, signal: abort.signal };
      window.addEventListener("scroll", update, options);
      window.addEventListener("resize", update, options);
      window.addEventListener("pointermove", move, options);
      document.documentElement.addEventListener("pointerleave", leave, options);
      window.addEventListener("blur", leave, options);
      update();
      return () => {
         abort.abort();
         observer.disconnect();
         changes.disconnect();
         cancelAnimationFrame(raf);
         leave();
      };
   }, []);
   return (
      <>
         <div aria-hidden className="reading" />
         <div aria-hidden className="halo" />
      </>
   );
}
