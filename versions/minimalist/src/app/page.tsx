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
    <div className={`minimal-card rounded-lg p-8 w-full max-w-md mx-auto`}>
      <div className="text-center">
        <h2 className={`text-xl md:text-2xl font-semibold mb-4 ${color}`}>
          {label}
        </h2>
        <div className={`text-3xl md:text-5xl font-mono font-bold text-gray-800 tracking-wide`}>
          {time}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-8">
      <div className="text-center mb-16">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 text-gray-900">
          TIMEKEEPER
        </h1>
        <p className="text-gray-600 text-lg md:text-xl">
          Digital Time Across Timezones
        </p>
      </div>

      <div className="flex flex-col gap-8 w-full max-w-lg">
        <TimeZoneClock
          timezone="America/New_York"
          label="EST"
          color="text-blue-600"
        />
        <TimeZoneClock
          timezone="America/Chicago"
          label="CST"
          color="text-purple-600"
        />
        <TimeZoneClock
          timezone="UTC"
          label="UTC"
          color="text-emerald-600"
        />
      </div>

      <div className="mt-16 text-center">
        <p className="text-gray-500 text-sm">
          Live updates every second
        </p>
      </div>
    </div>
  );
}
