import React from "react";

const GlowingDots = () => {
  return (
    <div className="absolute inset-0 pointer-events-none hidden md:block">
      {Array.from({ length: 8 }).map((_, i) => (
        <span key={i} className={`dot dot-${i + 1}`}></span>
      ))}
    </div>
  );
};

export default GlowingDots;
