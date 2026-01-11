import React from "react";

const NeoPlayer = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 bg-neo min-h-[500px]">
      <div className="w-[300px] bg-neo rounded-[40px] shadow-neo-flat p-[30px] flex flex-col items-center">
        {/* Disk */}
        <div className="w-[180px] h-[180px] rounded-full bg-neo shadow-neo-pressed flex items-center justify-center border-4 border-neo mb-[30px]">
          <div className="w-16 h-16 rounded-full bg-gray-200 shadow-inner"></div>
        </div>

        {/* Info */}
        <div className="w-full mb-6 text-center">
          <div className="font-bold text-gray-600 text-lg">Soft Shadows</div>
          <div className="text-gray-400 text-sm">Neomorphism</div>
          <div className="w-full h-2 bg-gray-300 rounded-full mt-4 shadow-inner overflow-hidden">
            <div className="w-2/3 h-full bg-blue-300 rounded-full"></div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex gap-6">
          <button className="w-[50px] h-[50px] rounded-full bg-neo shadow-neo-btn flex items-center justify-center text-[#666] active:shadow-neo-pressed transition-all">
            <span className="text-xl">⏮</span>
          </button>
          <button className="w-[64px] h-[64px] rounded-full bg-neo shadow-neo-btn flex items-center justify-center text-blue-500 active:shadow-neo-pressed transition-all">
            <span className="text-2xl">▶</span>
          </button>
          <button className="w-[50px] h-[50px] rounded-full bg-neo shadow-neo-btn flex items-center justify-center text-[#666] active:shadow-neo-pressed transition-all">
            <span className="text-xl">⏭</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default NeoPlayer;
