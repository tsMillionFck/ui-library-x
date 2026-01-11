import { useState, useRef, useEffect } from "react";

const BentoCard = () => {
  const [opacity, setOpacity] = useState(1);
  const [volume, setVolume] = useState(50);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, []);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleVolumeChange = (e) => {
    // Simple click/drag simulation
    // Calculate volume based on click position in the container
    const rect = e.currentTarget.getBoundingClientRect();
    const y = e.clientY - rect.top;
    const height = rect.height;
    const newVolume = Math.max(0, Math.min(100, 100 - (y / height) * 100));
    setVolume(Math.round(newVolume));
    if (audioRef.current) {
      audioRef.current.volume = newVolume / 100;
    }
  };

  // For dragging, we'd ideally use mouse down/move/up events, but for simplicity
  // we'll allow clicking and dragging with the native pointer events if possible
  // or just click-to-set and "mousemove" while button down.
  const handleVolumeMove = (e) => {
    if (e.buttons === 1) {
      // Left button pressed
      handleVolumeChange(e);
    }
  };

  return (
    <div
      className="bento-wrapper transition-all duration-300"
      style={{ opacity: opacity }}
    >
      <div className="bento-item bento-large !p-0 overflow-hidden relative group">
        {/* Album Art Background */}
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center transition-transform duration-700 group-hover:scale-110"></div>
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"></div>

        <div className="relative z-10 p-6 flex flex-col h-full justify-between w-full">
          <div className="flex justify-between items-start">
            <div className="flex flex-col">
              <span className="text-xs font-bold text-white/60 uppercase tracking-widest">
                Now Playing
              </span>
              <h3 className="text-white font-bold text-lg leading-tight">
                Cyber Symphony
              </h3>
            </div>
            <div
              className={`w-8 h-8 rounded-full border-2 border-white/20 flex items-center justify-center ${
                isPlaying ? "animate-pulse" : ""
              }`}
            >
              <div className="w-4 h-4 rounded-full bg-blue-500"></div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={togglePlay}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md flex items-center justify-center transition-all active:scale-95 text-white"
            >
              {isPlaying ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-1"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              )}
            </button>
            <div className="flex-1 h-1 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 transition-all duration-300"
                style={{ width: `${(currentTime / 30) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        <audio
          ref={audioRef}
          src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
          onTimeUpdate={handleTimeUpdate}
          onEnded={() => setIsPlaying(false)}
        />
      </div>

      {/* Opacity Control */}
      <div className="bento-item flex-col justify-between align-center p-4">
        <span className="text-xs font-bold text-gray-500 uppercase">
          Opacity
        </span>
        <input
          type="range"
          min="0.2"
          max="1"
          step="0.05"
          value={opacity}
          onChange={(e) => setOpacity(e.target.value)}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
        />
        <span className="text-xs font-bold text-gray-400">
          {Math.round(opacity * 100)}%
        </span>
      </div>

      <div className="bento-item">
        <span className="text-3xl">🚀</span>
      </div>
      <div className="bento-item bento-wide !flex-row !justify-between">
        <div className="flex flex-col items-start">
          <span className="text-xs text-gray-400 font-bold uppercase">
            System
          </span>
          <span className="font-bold">Operational</span>
        </div>
        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
      </div>

      {/* iOS Volume Control */}
      <div
        className="bento-item bento-tall !p-0 overflow-hidden relative group cursor-pointer"
        onMouseDown={handleVolumeChange}
        onMouseMove={handleVolumeMove}
      >
        <div className="absolute inset-0 bg-gray-200"></div>
        {/* Fill */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-white transition-all duration-75 ease-out"
          style={{ height: `${volume}%` }}
        ></div>

        {/* Icon & Label */}
        <div className="absolute bottom-6 w-full flex flex-col items-center justify-center pointer-events-none mix-blend-exclusion text-gray-900 invert">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 mb-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
            />
          </svg>
          <span className="font-bold text-sm">{volume}%</span>
        </div>
      </div>
      <div className="bento-item bg-purple-100">
        <span className="text-2xl font-black text-purple-600">Ai</span>
      </div>
    </div>
  );
};

export default BentoCard;
