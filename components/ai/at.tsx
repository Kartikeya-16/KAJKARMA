"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [isFlickering, setIsFlickering] = useState(true)

  useEffect(() => {
    // Flicker for 3 seconds, then stay on
    const timer = setTimeout(() => {
      setIsFlickering(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #1F0A3B 17.42%, #601A91 75.2%, #9220E1 113.76%)",
        }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        {/* Outer glow layer - creates the bloom effect */}
        <div
          className="absolute w-1/2 h-32"
          style={{
            background: "radial-gradient(ellipse 100% 50% at center, rgba(100, 200, 255, 0.4), transparent)",
            filter: "blur(60px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "glow 3s ease-in-out infinite",
          }}
        />

        {/* Middle glow layer - more intense */}
        <div
          className="absolute w-1/3 h-20"
          style={{
            background: "radial-gradient(ellipse 100% 50% at center, rgba(150, 200, 255, 0.6), transparent)",
            filter: "blur(40px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "glow 3s ease-in-out infinite",
            animationDelay: "0.1s",
          }}
        />

        {/* Main tube light - the actual glowing tube */}
        <div
          className="relative w-1/2 h-1 rounded-full"
          style={{
            background: "linear-gradient(90deg, transparent, #FFFFFF 10%, #64C8FF 50%, #FFFFFF 90%, transparent)",
            boxShadow: `
              0 0 20px 3px rgba(100, 200, 255, 0.8),
              0 0 40px 8px rgba(100, 200, 255, 0.4),
              0 0 60px 12px rgba(150, 200, 255, 0.2),
              inset 0 0 10px rgba(255, 255, 255, 0.5)
            `,
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "tubePulse 3s ease-in-out infinite",
          }}
        />

        {/* Top glow rays */}
        <div
          className="absolute w-1/2 top-1/2 translate-y-[-100px]"
          style={{
            height: "150px",
            background: "radial-gradient(ellipse 100% 100% at center 0%, rgba(100, 200, 255, 0.3), transparent)",
            filter: "blur(50px)",
            pointerEvents: "none",
          }}
        />

        {/* Bottom glow rays */}
        <div
          className="absolute w-1/2 top-1/2 translate-y-[100px]"
          style={{
            height: "150px",
            background: "radial-gradient(ellipse 100% 100% at center 100%, rgba(100, 200, 255, 0.3), transparent)",
            filter: "blur(50px)",
            pointerEvents: "none",
          }}
        />
      </div>

      <style jsx>{`
        @keyframes glow {
          0%, 100% {
            opacity: 0.6;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes tubePulse {
          0%, 100% {
            opacity: 0.8;
            filter: brightness(1);
          }
          50% {
            opacity: 1;
            filter: brightness(1.2);
          }
        }

        /* added flicker animation that mimics real tube light startup */
        @keyframes flicker {
          0% {
            opacity: 1;
            brightness: 1;
          }
          14% {
            opacity: 0;
            brightness: 0.2;
          }
          28% {
            opacity: 1;
            brightness: 1.1;
          }
          42% {
            opacity: 0.3;
            brightness: 0.4;
          }
          56% {
            opacity: 1;
            brightness: 1;
          }
          70% {
            opacity: 0.7;
            brightness: 0.8;
          }
          85% {
            opacity: 1;
            brightness: 1.15;
          }
          100% {
            opacity: 1;
            brightness: 1;
          }
        }
      `}</style>
    </div>
  )
}
