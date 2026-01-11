import { useState } from "react";

const SwissCard = () => {
  const [themeIndex, setThemeIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const themes = ["", "swiss-theme-dark", "swiss-theme-blue"];

  const handleCycle = () => {
    setThemeIndex((prev) => (prev + 1) % themes.length);
  };

  return (
    <div
      className={`swiss-poster ${themes[themeIndex]} relative group`}
      onClick={handleCycle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      title="Click to cycle themes"
    >
      {/* Interaction Hint Badge */}
      <div
        className={`absolute top-4 right-4 bg-black text-white px-3 py-1 text-xs font-bold uppercase tracking-widest z-10 transition-all duration-300 pointer-events-none ${
          isHovered ? "bg-white text-black border-2 border-black" : ""
        }`}
      >
        {isHovered ? "Click to Cycle 🎨" : "Hover Me 🖱️"}
      </div>

      <div className="swiss-title">
        INTER
        <br />
        NATIONAL
        <br />
        STYLE
      </div>

      <div className="swiss-block">
        <span className="opacity-50 text-xs uppercase tracking-widest">
          Year
        </span>
        <span className="text-3xl">1957</span>
      </div>

      <div className="swiss-block swiss-meta">
        <span className="opacity-50 text-xs uppercase tracking-widest">
          Origin
        </span>
        <span className="text-xl">Zürich, Switzerland</span>
      </div>

      <div className="swiss-rotator">Helvetica</div>

      <div className="swiss-block" style={{ gridRow: "span 1" }}>
        <span className="opacity-50 text-xs uppercase tracking-widest">
          Font
        </span>
        <span className="text-xl">Grotesk</span>
      </div>

      <div className="swiss-desc">
        Objective. Legible. Structured. The grid is the organizing principle of
        design. Form follows function.
      </div>
    </div>
  );
};

export default SwissCard;
