"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import { FiArrowLeft, FiArrowRight, FiZoomIn, FiZoomOut, FiMaximize, FiX } from "react-icons/fi";
import type { ProjectImage } from "@/types/projects";
export default function Gallery({
   images,
   labels,
   slug,
}: {
   slug: string;
   images: ProjectImage[];
   labels: string[];
}) {
   const [index, setIndex] = useState(0);
   const [zoom, setZoom] = useState(false);
   const dialog = useRef<HTMLDialogElement>(null);
   const start = useRef<[number, number] | null>(null);
   const current = images[index];
   function select(i: number) {
      setIndex((i + images.length) % images.length);
      setZoom(false);
   }
   function open() {
      setZoom(false);
      dialog.current?.showModal();
   }
   const swipe = {
      onTouchStart(e: React.TouchEvent) {
         const pt = e.touches[0];
         start.current = e.touches.length === 1 ? [pt.clientX, pt.clientY] : null;
      },
      onTouchEnd(e: React.TouchEvent) {
         if (!start.current || zoom) return;
         const [x, y] = start.current;
         start.current = null;
         const pt = e.changedTouches[0];
         const dx = x - pt.clientX;
         if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(y - pt.clientY))
            select(index + Math.sign(dx));
      },
   };
   const controls = (
      <div className="controls">
         {images.length > 1 && (
            <>
               <button className="icon" aria-label={labels[0]} onClick={() => select(index - 1)}>
                  <FiArrowLeft />
               </button>
               <span aria-live="polite">
                  {index + 1} / {images.length}
               </span>
               <button className="icon" aria-label={labels[1]} onClick={() => select(index + 1)}>
                  <FiArrowRight />
               </button>
            </>
         )}
      </div>
   );
   return (
      <div className="gallery">
         <button
            className="stage"
            style={{ viewTransitionName: "project-" + slug }}
            onClick={open}
            aria-label={labels[2]}
            {...swipe}
         >
            <Image
               fill
               priority
               sizes="(max-width: 1200px) 92vw, 1160px"
               src={current.src}
               alt={current.alt}
            />
            <FiMaximize />
         </button>
         <div className="between">
            <div className="thumbs">
               {images.map((im, i) => (
                  <button key={im.src} aria-pressed={i === index} onClick={() => select(i)}>
                     <Image fill sizes="84px" src={im.src} alt={im.alt} />
                  </button>
               ))}
            </div>
            {controls}
         </div>
         <dialog
            ref={dialog}
            aria-label={labels[2]}
            onClose={() => setZoom(false)}
            onKeyDown={(e) => {
               if (!zoom && e.key === "ArrowRight") select(index + 1);
               if (!zoom && e.key === "ArrowLeft") select(index - 1);
            }}
         >
            <div className="between">
               {controls}
               <div className="tools">
                  <button
                     className="icon"
                     aria-label={zoom ? labels[4] : labels[3]}
                     onClick={() => setZoom(!zoom)}
                  >
                     {zoom ? <FiZoomOut /> : <FiZoomIn />}
                  </button>
                  <button
                     className="icon"
                     aria-label={labels[5]}
                     onClick={() => dialog.current?.close()}
                  >
                     <FiX />
                  </button>
               </div>
            </div>
            <div className="viewport" tabIndex={0} {...swipe}>
               <button
                  className={zoom ? "enlarged" : ""}
                  aria-label={zoom ? labels[4] : labels[3]}
                  onClick={() => setZoom(!zoom)}
               >
                  <Image unoptimized fill src={current.src} alt={current.alt} />
               </button>
            </div>
         </dialog>
      </div>
   );
}
