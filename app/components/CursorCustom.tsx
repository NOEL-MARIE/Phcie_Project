"use client";

import { useEffect, useState } from "react";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-4 h-4 bg-green-400 rounded-full pointer-events-none z-[9999] transition-transform duration-150 ease-out mix-blend-multiply"
        style={{
          transform: `translate(${position.x - 8}px, ${position.y - 8}px)`,
        }}
      />
      <div
        className="fixed top-0 left-0 w-10 h-10 bg-green-200/50 rounded-full pointer-events-none z-[9998] blur-md transition-transform duration-300 ease-out"
        style={{
          transform: `translate(${position.x - 20}px, ${position.y - 20}px)`,
        }}
      />
    </>
  );
}
