import React, { useState, useEffect } from "react";

const WelcomeCard = ({ onDismiss }) => {
  const [visible, setVisible] = useState(true);

  const handleDismiss = () => {
    setVisible(false);
    setTimeout(onDismiss, 500); // Wait for animation
  };

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        className={`bg-white rounded-3xl p-8 max-w-md w-full mx-4 shadow-2xl transform transition-all duration-500 ${
          visible ? "scale-100 translate-y-0" : "scale-95 translate-y-4"
        }`}
      >
        <div className="flex flex-col items-center text-center gap-6">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl shadow-lg animate-bounce-subtle">
            👋
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-gray-900">
              Welcome to Neo-Design
            </h2>
            <p className="text-gray-600 leading-relaxed">
              Explore a curated collection of modern UI aesthetics. Everything
              here is{" "}
              <span className="font-bold text-blue-600">interactive</span>!
            </p>
          </div>

          <div className="bg-gray-50 rounded-xl p-4 w-full text-left text-sm text-gray-500 border border-gray-100">
            <p className="font-bold text-gray-700 mb-2 uppercase tracking-wide text-xs">
              Try these:
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2">
                <span>📻</span> Tune the{" "}
                <span className="font-semibold text-gray-800">Skeuo Radio</span>
              </li>
              <li className="flex items-center gap-2">
                <span>🌡️</span> Drag the{" "}
                <span className="font-semibold text-gray-800">Thermostat</span>{" "}
                dial
              </li>
              <li className="flex items-center gap-2">
                <span>🎨</span> Click the{" "}
                <span className="font-semibold text-gray-800">
                  Swiss Poster
                </span>
              </li>
            </ul>
          </div>

          <button
            onClick={handleDismiss}
            className="w-full py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-gray-800 active:scale-95 transition-all shadow-lg hover:shadow-xl"
          >
            Start Exploring
          </button>
        </div>
      </div>
    </div>
  );
};

export default WelcomeCard;
