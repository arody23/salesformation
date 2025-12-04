import { useEffect, useState } from "react";

const STORAGE_KEY = "ads_paid_count";

const readStoredCount = (): number => {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    if (!v) return 247; // base visible count
    const n = parseInt(v, 10);
    return Number.isNaN(n) ? 247 : n;
  } catch {
    return 247;
  }
};

export const ParticipantCounter = () => {
  const target = readStoredCount();
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;
    const duration = 900; // ms
    const stepTime = 30; // ms
    const steps = Math.max(1, Math.floor(duration / stepTime));
    const delta = Math.ceil((target - current) / steps);

    const id = setInterval(() => {
      current = Math.min(target, current + delta);
      setCount(current);
      if (current >= target) clearInterval(id);
    }, stepTime);

    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="flex items-center justify-center gap-4">
      <div className="text-center">
        <div className="text-4xl md:text-5xl font-extrabold text-primary">{count.toLocaleString()}</div>
        <div className="text-sm text-muted-foreground">personnes ont déjà rejoint</div>
      </div>
    </div>
  );
};

export const incrementParticipantCount = (by = 1) => {
  try {
    const prev = parseInt(localStorage.getItem(STORAGE_KEY) || "247", 10) || 247;
    const next = prev + by;
    localStorage.setItem(STORAGE_KEY, String(next));
  } catch {
    // ignore
  }
};

export default ParticipantCounter;
