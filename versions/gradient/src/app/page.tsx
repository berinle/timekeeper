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
    <div className={`glass-card rounded-xl p-8 ${color} transition-all duration-500 hover:scale-105 w-full max-w-md mx-auto`}>
      <div className="text-center">
        <h2 className={`text-xl md:text-2xl font-bold mb-4 ${color}`}>
          {label}
        </h2>
        <div className={`text-3xl md:text-5xl font-mono font-bold ${color} tracking-wide`}>
          {time}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="text-center mb-12">
        <h1 className="gradient-text text-5xl md:text-7xl font-bold mb-4">
          TIMEKEEPER
        </h1>
        <p className="text-white/80 text-lg md:text-xl">
          Digital Time Across Timezones
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full max-w-lg">
        <TimeZoneClock
          timezone="America/New_York"
          label="EST"
          color="text-purple-300"
        />
        <TimeZoneClock
          timezone="America/Chicago"
          label="CST"
          color="text-blue-300"
        />
        <TimeZoneClock
          timezone="UTC"
          label="UTC"
          color="text-pink-300"
        />
      </div>

      <div className="mt-16 text-center">
        <p className="text-white/60 text-sm">
          Live updates every second
        </p>
      </div>
    </div>
  );
}
