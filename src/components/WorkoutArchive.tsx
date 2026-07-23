import { useState } from 'react';
import { Calendar } from 'lucide-react';
import WorkoutCalendar from './WorkoutCalendar';
import WorkoutHistoryModal from './WorkoutHistoryModal';
import type { WorkoutHistoryEntry } from '@/types';

interface WorkoutArchiveProps {
  history: WorkoutHistoryEntry[];
}

export default function WorkoutArchive({ history }: WorkoutArchiveProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="lg:grid lg:grid-cols-2 lg:gap-5 space-y-5 lg:space-y-0">
        <WorkoutCalendar
          workoutDates={history.map((h) => h.date)}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        <div className="fb-card p-4 space-y-3">
          <div className="flex items-center gap-2">
            <Calendar size={16} strokeWidth={2} className="text-[#4ade80]" />
            <h3 className="text-sm font-medium text-slate-100 tracking-wide">训练历史</h3>
          </div>
          <div className="space-y-2 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
            {history.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-6">暂无历史训练记录</p>
            ) : (
              history
                .slice()
                .sort((a, b) => b.date.localeCompare(a.date))
                .map((entry) => (
                  <button
                    key={entry.date}
                    onClick={() => setSelectedDate(entry.date)}
                    className="w-full text-left p-3 rounded-lg bg-[#18191b] border border-slate-800 hover:border-[#2c662d]/50 hover:bg-slate-800/40 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-200">{entry.date}</span>
                      <span className="text-[10px] text-slate-500">{(entry.totalVolume / 1000).toFixed(1)}k kg</span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {entry.muscleGroups.map((muscle, idx) => (
                        <span
                          key={idx}
                          className="px-1.5 py-0.5 rounded-full bg-[#225425]/20 text-[#4ade80] text-[9px]"
                        >
                          {muscle}
                        </span>
                      ))}
                    </div>
                  </button>
                ))
            )}
          </div>
        </div>
      </div>

      {selectedDate && (
        <WorkoutHistoryModal
          entry={history.find((h) => h.date === selectedDate)!}
          onClose={() => setSelectedDate(null)}
        />
      )}
    </div>
  );
}
