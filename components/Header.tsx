"use client";
import Link from "next/link";
import { useState, useEffect, useLayoutEffect } from "react";
import { FiMoon, FiSun, FiMenu, FiX } from "react-icons/fi";
import type { Lang } from "@/lib/portfolio";

export default function Header({
   lang,
   labels,
   links,
   locales,
   themeLabel,
}: {
   lang: Lang;
   labels: string[];
   links: string[];
   locales: string[];
   themeLabel: string;
}) {
   const [open, setOpen] = useState(false);
   useLayoutEffect(() => {
      try {
         document.documentElement.dataset.theme =
            localStorage.getItem("theme") === "light" ? "light" : "dark";
      } catch {}
   }, []);
   useEffect(() => {
      function escape(e: KeyboardEvent) {
         if (e.key === "Escape") setOpen(false);
      }
      window.addEventListener("keydown", escape);
      return () => window.removeEventListener("keydown", escape);
   }, []);
   function toggle(e: React.MouseEvent<HTMLButtonElement>) {
      const root = document.documentElement;
      if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
         applyTheme();
         return;
      }
      const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
      root.style.setProperty("--origin", left + width / 2 + "px " + (top + height / 2) + "px");
      root.classList.add("changing");
      const transition = document.startViewTransition(applyTheme);
      transition.finished.finally(() => root.classList.remove("changing"));
   }
   function applyTheme() {
      const root = document.documentElement;
      root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
      try {
         localStorage.setItem("theme", root.dataset.theme);
      } catch {}
   }
   return (
      <header>
         <div className="wrap bar">
            <Link
               href={links[0]}
               className="brand"
               aria-label="Begzod Jumaniyozov"
               onClick={() => setOpen(false)}
            >
               B<span>egzod </span>J<span>umaniyozov</span>
               <b>.</b>
            </Link>
            <nav id="nav" className={open ? "open" : ""}>
               {links.slice(1).map((href, i) => (
                  <Link
                     key={href}
                     onClick={() => setOpen(false)}
                     className={i === 2 ? "btn outline" : ""}
                     href={href}
                  >
                     {labels[i]}
                  </Link>
               ))}
            </nav>
            <div className="tools">
               <select
                  aria-label={labels[3]}
                  value={lang}
                  onChange={(e) => {
                     window.location.assign(locales[e.currentTarget.selectedIndex]);
                  }}
               >
                  {["en", "ru", "uz"].map((l) => (
                     <option key={l} value={l}>
                        {l.toUpperCase()}
                     </option>
                  ))}
               </select>
               <button className="icon" aria-label={themeLabel} title={themeLabel} onClick={toggle}>
                  <FiSun className="sun" />
                  <FiMoon className="moon" />
               </button>
               <button
                  className="icon menu"
                  aria-controls="nav"
                  aria-expanded={open}
                  aria-label={labels[4]}
                  onClick={() => setOpen(!open)}
               >
                  {open ? <FiX /> : <FiMenu />}
               </button>
            </div>
         </div>
      </header>
   );
}
