import { useState, useRef } from "react";

const SkeuoRadio = () => {
  const [isOn, setIsOn] = useState(false);
  const [frequency, setFrequency] = useState(98.5);
  const [volume, setVolume] = useState(5);
  const [rotation, setRotation] = useState(0);
  const knobRef = useRef(null);

  const handlePowerToggle = () => {
    setIsOn(!isOn);
  };

  const handleKnobMouseDown = (e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startRotation = rotation;
    const sensitive = 0.5; // Tuning sensitivity

    const handleMouseMove = (moveEvent) => {
      const delta = startY - moveEvent.clientY;
      const newRotation = startRotation + delta * 2;
      setRotation(newRotation);

      // Update frequency based on rotation
      // Map rotation to frequency range 88.0 - 108.0
      // Let's say 360 degrees = 20 MHz spread
      const freqChange = delta * sensitive * 0.1;
      setFrequency((prev) => {
        const next = Math.min(108.0, Math.max(88.0, prev + freqChange));
        return parseFloat(next.toFixed(1));
      });
    };

    const handleMouseUp = () => {
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  const isTuned = [98.5, 104.3, 92.0].includes(frequency);

  return (
    <div className="skeuo-radio relative">
      <div
        className={`skeuo-screen transition-all duration-300 ${
          isOn
            ? "text-[#70ff70] [text-shadow:0_0_10px_#70ff70]"
            : "text-[#2a3a2a] [text-shadow:none]"
        }`}
      >
        {isOn ? (
          <div className="flex flex-col items-center">
            <span>{frequency.toFixed(1)} FM</span>
            {isTuned && (
              <span className="text-[10px] animate-pulse">STEREO</span>
            )}
          </div>
        ) : (
          <span className="opacity-10 text-gray-500">OFF</span>
        )}
      </div>

      <div className="flex justify-around items-center">
        {/* Speakers / Vents */}
        <div className="flex flex-col gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-600 shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle,_transparent_20%,_#000_120%)]"></div>
          </div>
          <div className="w-8 h-8 rounded-full bg-gray-800 border border-gray-600 shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle,_transparent_20%,_#000_120%)]"></div>
          </div>
        </div>

        {/* Control Cluster */}
        <div className="flex flex-col items-center gap-4">
          {/* Tuning Knob */}
          <div
            ref={knobRef}
            className="skeuo-knob active:cursor-grabbing hover:cursor-grab"
            onMouseDown={handleKnobMouseDown}
            style={{ transform: `rotate(${rotation}deg)` }}
            title="Drag up/down to tune"
          ></div>

          {/* Power Switch */}
          <button
            onClick={handlePowerToggle}
            className={`w-12 h-6 rounded-full border border-gray-900 shadow-inner transition-colors duration-300 flex items-center px-1 ${
              isOn ? "bg-green-900" : "bg-red-900"
            }`}
          >
            <div
              className={`w-4 h-4 rounded-full shadow-md transition-all duration-300 transform ${
                isOn
                  ? "translate-x-[22px] bg-green-500"
                  : "translate-x-0 bg-red-500"
              }`}
            ></div>
          </button>
        </div>

        {/* Volume / Sliders */}
        <div className="grid grid-cols-2 gap-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-2 w-16 bg-gray-900 rounded-full shadow-inner border-b border-gray-700 overflow-hidden relative"
            >
              <div
                className="h-full bg-green-600 opacity-60 ml-0 transition-all duration-200"
                style={{ width: `${isOn ? Math.random() * 80 + 20 : 0}%` }}
              ></div>
            </div>
          ))}
        </div>
      </div>

      {/* Power LED */}
      <div
        className={`absolute top-4 right-4 w-2 h-2 rounded-full transition-all duration-500 ${
          isOn ? "bg-red-500 shadow-[0_0_10px_#ff0000]" : "bg-red-900"
        }`}
      ></div>
    </div>
  );
};

export default SkeuoRadio;
