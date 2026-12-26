"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
export default function Preview({ frames, slug }: { frames: string[]; slug: string }) {
   const [active, setActive] = useState(false),
      [index, setIndex] = useState(0);
   useEffect(() => {
      if (!active || frames.length < 2) return;
      const timer = setInterval(() => setIndex((i) => (i + 1) % frames.length), 1650);
      return () => clearInterval(timer);
   }, [active, frames.length]);
   return (
      <div
         className="cover"
         style={{ viewTransitionName: "project-" + slug }}
         onPointerEnter={(e) => {
            if (
               e.pointerType === "mouse" &&
               !matchMedia("(prefers-reduced-motion: reduce)").matches
            )
               setActive(true);
         }}
         onPointerLeave={() => {
            setActive(false);
            setIndex(0);
         }}
      >
         <Image
            fill
            sizes="(max-width:680px) 91vw,(max-width:1000px) 45vw,380px"
            src={frames[0]}
            alt=""
         />
         {index !== 0 && (
            <Image
               key={index}
               fill
               sizes="400px"
               src={frames[index]}
               alt=""
               className="alternate"
            />
         )}
      </div>
   );
}
