"use client"

import { useEffect, useState } from "react"

export default function Home() {
  const [isFlickering, setIsFlickering] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsFlickering(false)
    }, 3000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background - deep purple/blue gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(180deg, #1a1a4e 0%, #2d2d7a 30%, #3d3d9a 50%, #1a1a3a 70%, #0a0a1a 100%)",
        }}
      />

      {/* Light container - positioned in upper-middle area */}
      <div className="absolute inset-0 flex items-center justify-center" style={{ marginTop: "-10%" }}>
        
        {/* Upward light cone - purple/blue glow going up */}
        <div
          className="absolute"
          style={{
            width: "60%",
            height: "350px",
            bottom: "50%",
            background: "conic-gradient(from 270deg at 50% 100%, transparent 30%, rgba(100, 80, 200, 0.4) 45%, rgba(130, 100, 255, 0.6) 50%, rgba(100, 80, 200, 0.4) 55%, transparent 70%)",
            filter: "blur(30px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "glow 4s ease-in-out infinite",
          }}
        />

        {/* Secondary upward glow - more intense purple */}
        <div
          className="absolute"
          style={{
            width: "40%",
            height: "250px",
            bottom: "50%",
            background: "conic-gradient(from 270deg at 50% 100%, transparent 35%, rgba(120, 90, 220, 0.5) 47%, rgba(150, 120, 255, 0.7) 50%, rgba(120, 90, 220, 0.5) 53%, transparent 65%)",
            filter: "blur(20px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "glow 4s ease-in-out infinite",
          }}
        />

        {/* Core light glow - warm white/yellow center */}
        <div
          className="absolute"
          style={{
            width: "50%",
            height: "60px",
            background: "radial-gradient(ellipse 100% 100% at center, rgba(255, 250, 240, 0.9) 0%, rgba(255, 220, 180, 0.7) 30%, rgba(180, 140, 255, 0.4) 60%, transparent 100%)",
            filter: "blur(15px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "tubePulse 4s ease-in-out infinite",
          }}
        />

        {/* Main tube light bar - warm white center */}
        <div
          className="relative rounded-full"
          style={{
            width: "45%",
            height: "4px",
            background: "linear-gradient(90deg, transparent 0%, rgba(180, 140, 255, 0.8) 10%, rgba(255, 250, 240, 1) 30%, rgba(255, 255, 255, 1) 50%, rgba(255, 250, 240, 1) 70%, rgba(180, 140, 255, 0.8) 90%, transparent 100%)",
            boxShadow: `
              0 0 30px 10px rgba(255, 250, 240, 0.8),
              0 0 60px 20px rgba(200, 180, 255, 0.5),
              0 0 100px 40px rgba(150, 120, 255, 0.3)
            `,
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "tubePulse 4s ease-in-out infinite",
          }}
        />

        {/* Side glow left */}
        <div
          className="absolute"
          style={{
            width: "100px",
            height: "30px",
            left: "20%",
            background: "radial-gradient(ellipse at center, rgba(100, 80, 200, 0.6), transparent)",
            filter: "blur(20px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "glow 4s ease-in-out infinite",
          }}
        />

        {/* Side glow right */}
        <div
          className="absolute"
          style={{
            width: "100px",
            height: "30px",
            right: "20%",
            background: "radial-gradient(ellipse at center, rgba(100, 80, 200, 0.6), transparent)",
            filter: "blur(20px)",
            animation: isFlickering ? "flicker 0.15s ease-in-out infinite" : "glow 4s ease-in-out infinite",
          }}
        />
      </div>

      {/* Dark shadow below the light - starts from light and gets darker toward bottom */}
      <div
        className="absolute left-0 right-0 bottom-0"
        style={{
          top: "45%",
          background: "linear-gradient(180deg, transparent 0%, rgba(5, 5, 20, 0.3) 20%, rgba(5, 5, 15, 0.7) 50%, rgba(2, 2, 10, 0.95) 80%, #020208 100%)",
        }}
      />

      {/* Additional dark vignette at bottom corners */}
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(0, 0, 0, 0.8) 0%, transparent 70%)",
        }}
      />

      <style jsx>{`
        @keyframes glow {
          0%, 100% {
            opacity: 0.7;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes tubePulse {
          0%, 100% {
            opacity: 0.85;
            filter: brightness(1);
          }
          50% {
            opacity: 1;
            filter: brightness(1.15);
          }
        }

        @keyframes flicker {
          0% {
            opacity: 1;
          }
          14% {
            opacity: 0;
          }
          28% {
            opacity: 1;
          }
          42% {
            opacity: 0.3;
          }
          56% {
            opacity: 1;
          }
          70% {
            opacity: 0.7;
          }
          85% {
            opacity: 1;
          }
          100% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
