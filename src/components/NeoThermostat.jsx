import React, { useState, useRef, useEffect } from "react";

const NeoThermostat = () => {
  const [temp, setTemp] = useState(72);
  const [mode, setMode] = useState("Cool");
  const [isDragging, setIsDragging] = useState(false);
  const [logs, setLogs] = useState([
    { id: 1, text: "System initialized", time: "Now" },
  ]);
  const dialRef = useRef(null);
  const prevDragging = useRef(false);

  // Constants
  const MIN_TEMP = 60;
  const MAX_TEMP = 90;
  // Angle range: -135 to 135 degrees (0 is top)
  const MIN_ANGLE = -135;
  const MAX_ANGLE = 135;

  // Calculate rotation based on temperature
  const tempRange = MAX_TEMP - MIN_TEMP;
  const angleRange = MAX_ANGLE - MIN_ANGLE;
  const rotation = ((temp - MIN_TEMP) / tempRange) * angleRange + MIN_ANGLE;

  const addLog = (text) => {
    const now = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    setLogs((prev) =>
      [{ id: Date.now(), text, time: now }, ...prev].slice(0, 5)
    );
  };

  const handleModeClick = (newMode) => {
    if (mode !== newMode) {
      setMode(newMode);
      addLog(`Mode switched to ${newMode}`);
    }
  };

  const handleMouseDown = (e) => {
    e.preventDefault(); // Prevent text selection
    setIsDragging(true);
  };

  // Determine status text
  const getStatusText = () => {
    if (mode === "Fan") return "FAN ON";
    if (mode === "Heat") return "HEATING";
    return "COOLING";
  };

  // Log temperature when dragging stops
  useEffect(() => {
    if (prevDragging.current && !isDragging) {
      addLog(`Temperature set to ${temp}°`);
    }
    prevDragging.current = isDragging;
  }, [isDragging, temp]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isDragging || !dialRef.current) return;

      const rect = dialRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      // Calculate angle from center to mouse
      const x = e.clientX - centerX;
      const y = e.clientY - centerY;

      let angleDeg = (Math.atan2(x, -y) * 180) / Math.PI;

      // Clamp
      if (angleDeg < MIN_ANGLE) angleDeg = MIN_ANGLE;
      if (angleDeg > MAX_ANGLE) angleDeg = MAX_ANGLE;

      // Map to temp
      const newTemp = Math.round(
        MIN_TEMP + ((angleDeg - MIN_ANGLE) / angleRange) * tempRange
      );

      setTemp(newTemp);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      // Add touch support
      window.addEventListener("touchmove", handleTouchMove, { passive: false });
      window.addEventListener("touchend", handleMouseUp);
    }

    // Wrapper for touch to reuse mouse logic
    function handleTouchMove(e) {
      e.preventDefault(); // prevent scrolling
      const touch = e.touches[0];
      handleMouseMove({
        clientX: touch.clientX,
        clientY: touch.clientY,
      });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isDragging]);

  return (
    <div className="neo-thermostat">
      <div className="text-gray-400 font-bold uppercase tracking-widest text-xs mb-4">
        Living Room
      </div>

      <div
        className="neo-dial-container"
        ref={dialRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleMouseDown}
        style={{ cursor: isDragging ? "grabbing" : "grab" }}
      >
        <div
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          <div
            className="neo-dot"
            style={{ left: "50%", transform: "translateX(-50%)" }}
          ></div>
        </div>
        <div className="neo-dial-inner pointer-events-none">
          <span className="text-4xl font-black text-gray-700 select-none">
            {temp}°
          </span>
          <span className="text-xs text-gray-500 font-bold mt-1 uppercase select-none">
            {getStatusText()}
          </span>
        </div>
      </div>

      <div className="neo-controls">
        {["Cool", "Heat", "Fan"].map((m) => (
          <div
            key={m}
            onClick={() => handleModeClick(m)}
            className={`neo-btn-rect ${mode === m ? "active" : ""}`}
          >
            {m}
          </div>
        ))}
      </div>

      {/* Data Panel */}
      <div className="neo-data-panel">
        <div className="neo-stat-row">
          <span>Humidity</span>
          <span>45%</span>
        </div>
        <div
          className="neo-stat-row"
          style={{ border: "none", paddingBottom: 0 }}
        >
          <span>Energy Usage</span>
          <span>1.2 kW</span>
        </div>

        <div className="w-full h-px bg-gray-300 my-1"></div>

        <div className="neo-log-list">
          {logs.map((log) => (
            <div key={log.id} className="neo-log-item">
              <span className="font-mono text-[10px] opacity-70">
                {log.time}
              </span>
              <span>{log.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NeoThermostat;
