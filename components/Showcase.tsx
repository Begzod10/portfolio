"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { FiPause, FiPlay, FiArrowUpRight } from "react-icons/fi";
import { mountScene } from "@/lib/scene";
export default function Showcase({
   frames,
   href,
   labels,
}: {
   frames: string[];
   href: string;
   labels: string[];
}) {
   const [slide, setSlide] = useState(0),
      [paused, pause] = useState(false),
      [visible, show] = useState(false),
      [reduced, reduce] = useState(true);
   const state = useRef({ dx: 0, dy: 0, seconds: 0 });
   const box = useRef<HTMLDivElement>(null),
      canvas = useRef<HTMLCanvasElement>(null);
   useEffect(() => {
      const media = matchMedia("(prefers-reduced-motion: reduce)");
      const change = () => reduce(media.matches);
      change();
      media.addEventListener("change", change);
      let intersect = false;
      const check = () => show(intersect && !document.hidden);
      const observer = new IntersectionObserver(([entry]) => {
         intersect = entry.isIntersecting;
         check();
      });
      observer.observe(box.current!);
      document.addEventListener("visibilitychange", check);
      return () => {
         observer.disconnect();
         media.removeEventListener("change", change);
         document.removeEventListener("visibilitychange", check);
      };
   }, []);
   const running = visible && !paused && !reduced;
   useEffect(() => {
      if (slide || !canvas.current) return;
      const compact = innerWidth < 840 || navigator.hardwareConcurrency <= 4;
      return mountScene(canvas.current, running, compact, state.current);
   }, [running, slide]);
   useEffect(() => {
      if (!running) return;
      const timer = setTimeout(
         () => setSlide((slide + 1) % (frames.length + 1)),
         slide ? 4500 : 14000
      );
      return () => clearTimeout(timer);
   }, [running, slide, frames.length]);
   return (
      <div className="showcase" ref={box}>
         <div className="scene" key={slide}>
            {slide === 0 ? (
               <canvas
                  ref={canvas}
                  title={labels[0]}
                  width={640}
                  height={390}
                  aria-label={labels[0]}
                  role="img"
               />
            ) : (
               <a href={href}>
                  <Image
                     fill
                     sizes="(max-width:840px) 91vw,540px"
                     src={frames[slide - 1]}
                     alt={"Andoza AI " + slide}
                  />
               </a>
            )}
         </div>
         <div className="deck">
            <a href={href}>
               Andoza AI <FiArrowUpRight />
            </a>
            <div>
               {[0, ...frames].map((_, i) => (
                  <button
                     key={i}
                     aria-label={i ? "Andoza AI " + i : labels[0]}
                     aria-pressed={slide === i}
                     onClick={() => {
                        setSlide(i);
                        pause(true);
                     }}
                  />
               ))}
            </div>
            {!reduced && (
               <button aria-label={paused ? labels[2] : labels[1]} onClick={() => pause(!paused)}>
                  {paused ? <FiPlay /> : <FiPause />}
               </button>
            )}
         </div>
      </div>
   );
}
