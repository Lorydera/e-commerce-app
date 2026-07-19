import { useEffect, useState } from "react";

// Counts down to a fixed target so sections that display it read as a
// live countdown rather than static numbers. Reused with two visual
// treatments (text labels for Flash Sales, filled circles for the
// music promo banner) so the timing logic only lives here once.
function getTimeLeft(target) {
  const diff = Math.max(0, target.getTime() - Date.now());
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds };
}

export default function CountdownTimer({ variant = "text" }) {
  const [target] = useState(() => new Date(Date.now() + 3 * 24 * 60 * 60 * 1000 + 23 * 60 * 60 * 1000));
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(interval);
  }, [target]);

  const units = [
    { label: "Days", value: time.days },
    { label: "Hours", value: time.hours },
    { label: "Minutes", value: time.minutes },
    { label: "Seconds", value: time.seconds },
  ];

  if (variant === "circles") {
    return (
      <div className="flex items-center gap-3">
        {units.map((u) => (
          <div key={u.label} className="w-12 h-12 rounded-full bg-white text-ink flex items-center justify-center text-sm font-semibold">
            {String(u.value).padStart(2, "0")}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4">
      {units.map((u, i) => (
        <div key={u.label} className="flex items-center gap-4">
          <div className="text-center">
            <p className="text-[10px] text-ink/70">{u.label}</p>
            <p className="text-lg font-semibold leading-none">{String(u.value).padStart(2, "0")}</p>
          </div>
          {i < units.length - 1 && <span className="text-brand text-lg font-semibold">:</span>}
        </div>
      ))}
    </div>
  );
}
