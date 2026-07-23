import { useState } from 'react';
import { ChevronLeft, ChevronRight, Dumbbell } from 'lucide-react';

interface WorkoutCalendarProps {
  workoutDates: string[];
  onSelectDate: (date: string) => void;
  selectedDate: string | null;
}

const weekDays = ['日', '一', '二', '三', '四', '五', '六'];

export default function WorkoutCalendar({ workoutDates, onSelectDate, selectedDate }: WorkoutCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const startPadding = firstDayOfMonth.getDay();
  const daysInMonth = lastDayOfMonth.getDate();

  const workoutDateSet = new Set(workoutDates);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const formatDate = (day: number) => {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="fb-card p-4">
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={handlePrevMonth}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all"
        >
          <ChevronLeft size={16} strokeWidth={2} />
        </button>
        <h3 className="text-sm font-medium text-slate-100 tracking-wide">
          {year}年 {month + 1}月
        </h3>
        <button
          onClick={handleNextMonth}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-all"
        >
          <ChevronRight size={16} strokeWidth={2} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="text-center text-[10px] text-slate-500 tracking-widest py-1">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startPadding }).map((_, idx) => (
          <div key={`pad-${idx}`} className="aspect-square" />
        ))}

        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = idx + 1;
          const dateStr = formatDate(day);
          const hasWorkout = workoutDateSet.has(dateStr);
          const isSelected = selectedDate === dateStr;
          const isToday = dateStr === today;

          return (
            <button
              key={day}
              onClick={() => hasWorkout && onSelectDate(dateStr)}
              disabled={!hasWorkout}
              className={`
                aspect-square rounded-lg text-xs font-medium flex flex-col items-center justify-center gap-0.5
                transition-all duration-150 relative
                ${isSelected
                  ? 'bg-[#225425]/30 border border-[#2c662d]/60 text-[#4ade80]'
                  : hasWorkout
                    ? 'bg-[#18191b] text-slate-200 hover:bg-slate-800 cursor-pointer'
                    : 'text-slate-600 cursor-default'
                }
                ${isToday && !isSelected ? 'border border-slate-700' : ''}
              `}
            >
              <span>{day}</span>
              {hasWorkout && (
                <Dumbbell size={10} strokeWidth={2} className={isSelected ? 'text-[#4ade80]' : 'text-[#225425]'} />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between text-[10px] text-slate-500">
        <span>本月训练 {workoutDates.filter((d) => d.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length} 天</span>
        <span className="flex items-center gap-1">
          <Dumbbell size={10} strokeWidth={2} className="text-[#225425]" />
          有训练记录
        </span>
      </div>
    </div>
  );
}
