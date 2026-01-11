import { useState, useRef } from "react";

const GlassCard = () => {
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Calculate rotation: center is (0,0)
    // Range: -15deg to +15deg
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 15;
    const rotateX = ((centerY - y) / centerY) * 15; // Invert Y for natural tilt

    setRotate({ x: rotateX, y: rotateY });

    // Glare position (follows mouse)
    setGlare({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 1,
    });
  };

  const handleMouseLeave = () => {
    setRotate({ x: 0, y: 0 });
    setGlare((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      className="perspective-[1000px]" // Wrap in perspective container
    >
      <div
        ref={cardRef}
        className="glass-credit-card transition-transform duration-100 ease-out will-change-transform"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${rotate.x}deg) rotateY(${rotate.y}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Glare Overlay */}
        <div
          className="absolute inset-0 pointer-events-none z-10 rounded-[20px] transition-opacity duration-300"
          style={{
            opacity: glare.opacity,
            background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 80%)`,
            mixBlendMode: "overlay",
          }}
        />

        <div className="text-xl font-bold tracking-widest italic opacity-80 z-20 transform translate-z-[20px]">
          BANK OF DESIGN
        </div>
        <div className="glass-chip z-20 shadow-sm"></div>
        <div className="mt-4 z-20">
          <div className="text-2xl tracking-widest font-mono drop-shadow-md">
            4923 1029 8847 2201
          </div>
          <div className="flex justify-between mt-4 text-xs uppercase tracking-wider opacity-80">
            <span>John Doe</span>
            <span>09/28</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GlassCard;
