import { useState, useEffect } from "react";

const TIPS = [
  { text: "Try dragging the Thermostat dial 🌡️", style: "Neomorphism" },
  { text: "Click the Swiss Poster to cycle themes 🎨", style: "Swiss Style" },
  { text: "Message the Clay User to see animations 💬", style: "Claymorphism" },
  { text: "Add a task to the Paper Stack 📝", style: "Paper-Morphism" },
  { text: "Toggle Dark Mode in the sidebar 🌙", style: "General" },
];

const InteractiveToast = ({ currentStyle }) => {
  const [tip, setTip] = useState(TIPS[0]);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    // Fade out
    setVisible(false);

    const timeout = setTimeout(() => {
      // Find matching tip or default
      const matchingTip = TIPS.find((t) => t.style === currentStyle) || {
        text: `Explore the ${currentStyle} design aesthetics ✨`,
        style: "Generic",
      };
      setTip(matchingTip);
      // Fade in
      setVisible(true);
    }, 500);

    return () => clearTimeout(timeout);
  }, [currentStyle]);

  // Determine styles based on current design
  const getStyles = (style) => {
    switch (style) {
      case "Swiss Style":
        return {
          container:
            "bg-white border-4 border-black shadow-[8px_8px_0px_#000] rounded-none",
          tail: "bg-white border-l-4 border-b-4 border-black",
          icon: "bg-[#ff3b30] text-white rounded-none shadow-none",
          label: "text-black font-black uppercase tracking-widest",
          text: "text-black font-bold font-sans",
        };
      case "Neomorphism":
        return {
          container:
            "bg-[#e0e0e0] border-none shadow-[8px_8px_16px_#bebebe,-8px_-8px_16px_#ffffff] rounded-2xl",
          tail: "bg-[#e0e0e0] border-none shadow-[2px_2px_4px_#bebebe]", // Tail is tricky in neo, simple matches bg
          icon: "bg-[#e0e0e0] text-[#ff7e5f] shadow-[inset_3px_3px_6px_#bebebe,inset_-3px_-3px_6px_#ffffff]",
          label: "text-gray-500 font-bold",
          text: "text-gray-700 font-semibold",
        };
      case "Claymorphism":
        return {
          container:
            "bg-white border-none shadow-[8px_8px_16px_#d1d9e6,-8px_-8px_16px_#ffffff] rounded-3xl p-6",
          tail: "bg-white",
          icon: "bg-[#06d6a0] text-white shadow-[inset_-2px_-2px_6px_rgba(0,0,0,0.1),inset_2px_2px_6px_rgba(255,255,255,0.4)]",
          label: "text-slate-400 font-bold",
          text: "text-slate-700 font-black text-lg",
        };
      case "Brutalism":
        return {
          container:
            "bg-[#ff00ff] border-4 border-black shadow-[8px_8px_0px_#000] rounded-none",
          tail: "bg-[#ff00ff] border-l-4 border-b-4 border-black",
          icon: "bg-[#ffff00] text-black border-2 border-black rounded-none shadow-none",
          label: "text-black font-black uppercase bg-white px-1",
          text: "text-black font-bold font-mono",
        };
      case "Glassmorphism":
      case "Aurora Morphism":
        return {
          container:
            "bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl rounded-2xl",
          tail: "bg-white/10 border-l border-b border-white/20 backdrop-blur-xl",
          icon: "bg-white/20 text-white backdrop-blur-md shadow-none",
          label: "text-white/60 font-medium",
          text: "text-white font-semibold antialiased",
        };
      case "Paper-Morphism":
        return {
          container:
            "bg-[#fffdf0] border border-gray-300 shadow-md rounded-sm rotate-1",
          tail: "bg-[#fffdf0] border-l border-b border-gray-300",
          icon: "bg-transparent text-gray-800 border-2 border-gray-800 rounded-full",
          label: "text-gray-500 font-mono text-xs",
          text: "text-gray-800 font-mono tracking-tight",
        };
      case "Skeuomorphism":
        return {
          container:
            "bg-[#2a2a2a] border border-[#111] shadow-2xl rounded-lg bg-[url('https://www.transparenttextures.com/patterns/black-leather.png')]",
          tail: "bg-[#2a2a2a] border-l border-b border-[#111]",
          icon: "bg-gradient-to-b from-[#444] to-[#222] text-[#70ff70] border border-black shadow-[0_2px_4px_rgba(0,0,0,0.5)]",
          label: "text-[#70ff70] font-mono",
          text: "text-[#eee] font-sans text-shadow-sm",
        };
      default: // Minimalism & others
        return {
          container: "bg-white border border-gray-200 shadow-xl rounded-2xl",
          tail: "bg-white border-l border-b border-gray-200",
          icon: "bg-gradient-to-tr from-blue-500 to-purple-500 text-white shadow-lg",
          label: "text-blue-500 font-bold",
          text: "text-gray-800 font-bold",
        };
    }
  };

  const styles = getStyles(currentStyle);

  return (
    <div
      className={`fixed top-8 left-80 z-50 transition-all duration-500 ease-in-out transform origin-top-left ${
        visible
          ? "scale-100 opacity-100 translate-y-0"
          : "scale-0 opacity-0 translate-y-4"
      }`}
    >
      {/* Chat Bubble Tail */}
      <div
        className={`absolute top-6 -left-2 w-4 h-4 transform rotate-45 z-0 ${styles.tail}`}
      ></div>

      <div
        className={`relative z-10 flex items-center gap-4 max-w-sm transition-all duration-300 overflow-hidden min-w-[300px] p-4 ${styles.container}`}
      >
        <div
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 ${styles.icon}`}
        >
          ✨
        </div>
        <div className="flex flex-col">
          <span
            className={`text-[10px] uppercase tracking-wider mb-0.5 transition-colors duration-300 ${styles.label}`}
          >
            Suggested Action
          </span>
          <span
            className={`text-sm leading-tight transition-colors duration-300 ${styles.text}`}
          >
            {tip.text}
          </span>
        </div>
      </div>
    </div>
  );
};

export default InteractiveToast;
