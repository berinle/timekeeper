'use client';

import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';

interface TimeZoneClockProps {
  timezone: string;
  label: string;
  color: string;
}

function TimeZoneClock({ timezone, label, color }: TimeZoneClockProps) {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const zonedTime = toZonedTime(now, timezone);
      setTime(format(zonedTime, 'HH:mm:ss'));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [timezone]);

  return (
    <div className={`neon-border rounded-lg p-6 bg-black/20 backdrop-blur-sm ${color} transition-all duration-300 hover:scale-105 w-full max-w-md mx-auto`}>
      <div className="text-center">
        <h2 className={`neon-glow text-xl md:text-2xl font-bold mb-3 ${color}`}>
          {label}
        </h2>
        <div className={`neon-glow text-2xl md:text-4xl font-mono font-bold ${color} tracking-wide break-all`}>
          {time}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="neon-glow text-white text-5xl md:text-7xl font-bold mb-4 font-mono">
          TIMEKEEPER
        </h1>
        <p className="text-gray-400 text-lg md:text-xl">
          Digital Time Across Timezones
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full max-w-lg">
        <TimeZoneClock
          timezone="America/New_York"
          label="EST"
          color="text-[#00ffff]"
        />
        <TimeZoneClock
          timezone="America/Chicago"
          label="CST"
          color="text-[#39ff14]"
        />
        <TimeZoneClock
          timezone="UTC"
          label="UTC"
          color="text-[#ff00ff]"
        />
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-500 text-sm font-mono">
          Live updates every second
        </p>
      </div>
    </div>
  );
}
