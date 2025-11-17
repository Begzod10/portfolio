"use client";
import { ReactNode } from "react";
import { useHorizontalScroll } from "@/hooks/useHorizontalScroll";

export default function HorizontalScroll({
   children,
   className,
}: {
   children: ReactNode;
   className?: string;
}) {
   const scrollRef = useHorizontalScroll<HTMLDivElement>();

   return (
      <div className={className} ref={scrollRef}>
         {children}
      </div>
   );
}
