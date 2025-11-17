"use client"

import React, { useEffect, useRef } from "react"
import * as THREE from "three"
import NET from "vanta/dist/vanta.net.min.js"
import HALO from "vanta/dist/vanta.halo.min.js"

const VantaBackground: React.FC = () => {
   const vantaRef = useRef<HTMLDivElement | null>(null)
   const vantaEffect = useRef<any>(null)

   useEffect(() => {
      if (!vantaEffect.current && vantaRef.current) {
         vantaEffect.current =
            HALO({
               el: vantaRef.current,
               THREE,
               mouseControls: true,
               touchControls: true,
               gyroControls: false,
               minHeight: 200.0,
               minWidth: 200.0,
               baseColor: 0x0099ff, // фон
               backgroundColor: 0x000014, // цвет фона
               amplitudeFactor: 2.5, // сила волнения
               size: 1.1, // масштаб частиц
               yOffset: 0.05,
            })
         // NET({
         //     el: vantaRef.current,
         //     THREE,
         //     mouseControls: true,
         //     touchControls: true,
         //     minHeight: 200.0,
         //     minWidth: 200.0,
         //     scale: 1.0,
         //     scaleMobile: 1.0,
         //     color: 0x00ffff,
         //     backgroundColor: 0x000000,
         //     points: 12.0,
         //     maxDistance: 25.0,
         //     spacing: 18.0
         // })
      }

      return () => {
         if (vantaEffect.current) vantaEffect.current.destroy()
      }
   }, [])

   return (
      <div className="backdrop-blur-xs w-full h-screen fixed inset-0 -z-10">
         <div
            ref={vantaRef}
            className="w-full h-full"
         />
      </div>
   )
}

export default VantaBackground
