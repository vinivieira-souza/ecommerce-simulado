import React, { useState } from "react";

interface Ripple {
  x: number;
  y: number;
  id: number;
}

interface RippleWrapperProps {
  children: React.ReactNode;
  className?: string; 
  rippleColor?: string; 
}

export function RippleWrapper({ 
  children, 
  className = "", 
  rippleColor = "bg-white/20" 
}: RippleWrapperProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setRipples([{ x, y, id: Date.now() }]);
  };

  const handleMouseLeave = () => {
    setRipples([]);
  };

  return (
    <div
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden cursor-pointer ${className}`}
    >
      <div className="relative z-10">{children}</div>

      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className={`absolute rounded-full pointer-events-none animate-ripple ${rippleColor}`}
          style={{
            left: ripple.x,
            top: ripple.y,
            width: "10px",
            height: "10px",
            marginTop: "-10px",
            marginLeft: "-10px",
          }}
        />
      ))}
    </div>
  );
}