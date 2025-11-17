"use client";
import { ReactNode, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useModal } from "@/components/ModalContext";

export default function Modal({ children }: { children: ReactNode }) {
   const { active, setActive } = useModal();
   const [mounted, setMounted] = useState(false);

   useEffect(() => {
      setMounted(true);
      return () => setMounted(false);
   }, []);

   if (!mounted || !active) return null;

   return createPortal(
      <div
         className="fixed inset-0 z-150 flex items-start justify-center bg-black/50 overflow-auto p-10"
         onClick={() => setActive(false)} // close when clicking background
      >
         <div
            className="bg-background border border-[--color-border] p-6 rounded-lg relative"
            onClick={(e) => e.stopPropagation()} // stop propagation so inner click doesn’t close
         >
            <button className="absolute top-2 right-2 text-white" onClick={() => setActive(false)}>
               ✕
            </button>
            {children}
         </div>
      </div>,
      document.body
   );
}
