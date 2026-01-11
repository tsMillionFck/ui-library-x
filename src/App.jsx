import React, { useState } from "react";
import MinimalismCard from "./components/MinimalismCard";
import SwissCard from "./components/SwissCard";
import BentoCard from "./components/BentoCard";
import GlassCard from "./components/GlassCard";
import NeoThermostat from "./components/NeoThermostat";
import ClayProfile from "./components/ClayProfile";
import AuroraWidget from "./components/AuroraWidget";
import PaperStack from "./components/PaperStack";
import BrutalBox from "./components/BrutalBox";
import MaximalismPoster from "./components/MaximalismPoster";
import SkeuoRadio from "./components/SkeuoRadio";
import InteractiveToast from "./components/InteractiveToast";
import WelcomeCard from "./components/WelcomeCard";

const App = () => {
  const [currentStyle, setCurrentStyle] = useState("Minimalism");
  const [darkMode, setDarkMode] = useState(false);
  const [showWelcome, setShowWelcome] = useState(true);

  const catalogs = {
    "The Structuralists": ["Minimalism", "Swiss Style", "Bento Grid"],
    "The Morphisms": [
      "Glassmorphism",
      "Neomorphism",
      "Claymorphism",
      "Aurora Morphism",
      "Paper-Morphism",
    ],
    "The Extremists": ["Brutalism", "Maximalism", "Skeuomorphism"],
  };

  const renderContent = () => {
    switch (currentStyle) {
      case "Minimalism":
        return <MinimalismCard />;
      case "Swiss Style":
        return <SwissCard />;
      case "Bento Grid":
        return <BentoCard />;
      case "Glassmorphism":
        return <GlassCard />;
      case "Neomorphism":
        return <NeoThermostat />;
      case "Claymorphism":
        return <ClayProfile />;
      case "Aurora Morphism":
        return <AuroraWidget />;
      case "Paper-Morphism":
        return <PaperStack />;
      case "Brutalism":
        return <BrutalBox />;
      case "Maximalism":
        return <MaximalismPoster />;
      case "Skeuomorphism":
        return <SkeuoRadio />;
      default:
        return <MinimalismCard />;
    }
  };

  const getBgColor = () => {
    if (darkMode) return "bg-gray-900 text-white";
    if (currentStyle === "Brutalism") return "bg-yellow-50";
    if (currentStyle === "Maximalism") return "bg-purple-900";
    if (currentStyle === "Swiss Style") return "bg-[#E6E6E6]";
    if (currentStyle === "Aurora Morphism" || currentStyle === "Glassmorphism")
      return "bg-gray-900";
    return "bg-gray-100";
  };

  return (
    <div
      className={`flex min-h-screen ${getBgColor()} transition-colors duration-500 font-sans`}
    >
      {/* Sidebar */}
      <aside
        className={`w-72 p-8 flex flex-col gap-8 h-screen sticky top-0 overflow-y-auto z-50 ${
          darkMode ||
          currentStyle === "Maximalism" ||
          currentStyle === "Glassmorphism" ||
          currentStyle === "Aurora Morphism"
            ? "text-white border-white/10"
            : "text-gray-900 border-gray-300"
        } border-r transition-colors`}
      >
        <h1 className="text-xl font-bold tracking-tighter">DESIGN CATALOG</h1>
        {Object.entries(catalogs).map(([name, styles]) => (
          <div key={name}>
            <h3 className="text-xs font-bold opacity-50 uppercase tracking-widest mb-2">
              {name}
            </h3>
            <ul className="space-y-1">
              {styles.map((style) => (
                <li
                  key={style}
                  onClick={() => setCurrentStyle(style)}
                  className={`cursor-pointer px-2 py-1 rounded text-sm transition-all ${
                    currentStyle === style
                      ? "bg-blue-600 text-white font-bold"
                      : "hover:bg-white/10 hover:translate-x-1"
                  }`}
                >
                  {style}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="mt-auto border border-current px-4 py-2 rounded text-xs uppercase font-bold hover:opacity-50"
        >
          Toggle Theme
        </button>
      </aside>

      {/* Main Stage */}
      <main className="flex-1 p-0 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Background FX for Morphisms */}
        {(currentStyle === "Glassmorphism" ||
          currentStyle === "Aurora Morphism") && (
          <>
            <div className="absolute top-[20%] right-[20%] w-[500px] h-[500px] bg-purple-600 rounded-full blur-[120px] opacity-40 animate-pulse"></div>
            <div
              className="absolute bottom-[20%] left-[20%] w-[400px] h-[400px] bg-blue-500 rounded-full blur-[100px] opacity-40 animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
          </>
        )}

        <div className="z-10 animate-[fadeIn_0.5s_ease-out]">
          {renderContent()}
        </div>
      </main>

      <InteractiveToast currentStyle={currentStyle} />
      {showWelcome && <WelcomeCard onDismiss={() => setShowWelcome(false)} />}
    </div>
  );
};

export default App;
