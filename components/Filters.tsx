"use client";
import { useState, ReactNode } from "react";
export default function Filters({
   labels,
   groups,
   children,
}: {
   labels: string[];
   groups: number[][];
   children: ReactNode[];
}) {
   const [active, set] = useState(0);
   return (
      <>
         <div className="filters">
            {labels.map((label, i) => (
               <button key={label} aria-pressed={active === i} onClick={() => set(i)}>
                  {label} <span>{groups.filter((g) => !i || g.includes(i)).length}</span>
               </button>
            ))}
         </div>
         <div className="cards" aria-live="polite">
            {children.filter((_, i) => !active || groups[i].includes(active))}
         </div>
      </>
   );
}
