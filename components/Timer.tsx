"use client";
import { useEffect } from "react";
import { useTimer } from "@/hooks/useTimer";

interface TimerProps {
  onExpire: () => void;
  autoStart?: boolean;
}

export default function Timer({ onExpire, autoStart = false }: TimerProps) {
  const { display, isWarning, running, start } = useTimer(60 * 60, onExpire);

  useEffect(() => {
    if (autoStart) start();
  }, [autoStart, start]);

  return (
    <div className={`flex items-center gap-2 font-mono text-lg font-bold px-3 py-1 rounded-md ${
      isWarning ? "bg-red-100 text-red-700 animate-pulse" : "bg-gray-100 text-gray-800"
    }`}>
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" strokeWidth="2" />
        <path strokeWidth="2" strokeLinecap="round" d="M12 6v6l4 2" />
      </svg>
      {display}
      {!running && (
        <button
          onClick={start}
          className="ml-2 text-xs bg-blue-600 text-white px-2 py-0.5 rounded hover:bg-blue-700"
        >
          Start
        </button>
      )}
    </div>
  );
}
