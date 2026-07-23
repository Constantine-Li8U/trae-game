import type { MuscleDistribution } from '@/types';

interface MuscleChartProps {
  data: MuscleDistribution[];
}

export default function MuscleChart({ data }: MuscleChartProps) {
  const total = data.reduce((sum, d) => sum + d.percentage, 0);
  let cumulative = 0;
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const gap = 2;

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative w-40 h-40 flex-shrink-0">
        <svg viewBox="0 0 200 200" className="w-full h-full -rotate-90">
          <circle
            cx="100"
            cy="100"
            r={radius}
            fill="none"
            stroke="#1c1d21"
            strokeWidth="14"
          />
          {data.map((item) => {
            cumulative += item.percentage;
            return null;
          })}
          {data.map((item, idx) => {
            const segmentLength = (item.percentage / 100) * circumference - gap;
            const offset = (cumulativeBefore(idx, data) / 100) * circumference + gap / 2;
            return (
              <circle
                key={idx}
                cx="100"
                cy="100"
                r={radius}
                fill="none"
                stroke={getColor(item.color)}
                strokeWidth="14"
                strokeLinecap="round"
                className="transition-all duration-1000 ease-out"
                style={{
                  strokeDasharray: `${Math.max(0, segmentLength)} ${circumference}`,
                  strokeDashoffset: `${-offset}`,
                  animation: `drawRing 1s ease-out ${idx * 0.15}s both`,
                }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-2xl font-semibold text-slate-100 tracking-tight">{total}%</p>
          <p className="text-[10px] text-slate-500 mt-0.5 tracking-widest uppercase">肌群覆盖</p>
        </div>
      </div>

      <div className="flex-1 w-full space-y-2">
        {data.map((item, idx) => (
          <div key={item.muscle} className="space-y-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium tracking-wide">{item.muscle}</span>
              <span className="text-slate-500">
                {item.percentage}% · {item.volume.toLocaleString()}kg
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-[#1c1d21] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: getColor(item.color),
                  animation: `growBar 1s ease-out ${idx * 0.15 + 0.3}s both`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function cumulativeBefore(idx: number, data: MuscleDistribution[]): number {
  let sum = 0;
  for (let i = 0; i < idx; i++) {
    sum += data[i].percentage;
  }
  return sum;
}

function getColor(colorClass: string): string {
  const map: Record<string, string> = {
    'from-rose-400 to-pink-400': '#f87171',
    'from-emerald-400 to-teal-400': '#4ade80',
    'from-amber-400 to-orange-400': '#fbbf24',
    'from-cyan-400 to-blue-400': '#38bdf8',
    'from-violet-400 to-purple-400': '#a78bfa',
    'from-yellow-400 to-amber-400': '#facc15',
  };
  return map[colorClass] || '#225425';
}
