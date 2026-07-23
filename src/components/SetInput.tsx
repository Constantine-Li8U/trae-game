import { useState } from 'react';
import { Plus } from 'lucide-react';

interface SetInputProps {
  disabled: boolean;
  onAdd: (weight: number, reps: number) => void;
}

export default function SetInput({ disabled, onAdd }: SetInputProps) {
  const [weight, setWeight] = useState<string>('');
  const [reps, setReps] = useState<string>('');

  const handleAdd = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps, 10);
    if (!isNaN(w) && !isNaN(r) && w >= 0 && r > 0) {
      onAdd(w, r);
      setReps('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="fb-card p-4">
      <p className="text-xs font-medium text-slate-500 mb-3 tracking-wide uppercase">添加一组</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1">
          <label className="text-[10px] text-slate-600 mb-1.5 block tracking-widest uppercase">重量 kg</label>
          <input
            type="number"
            min="0"
            step="2.5"
            placeholder="60"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="w-full px-3 py-2.5 rounded-lg bg-[#18191b] border border-slate-800 text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2c662d]/50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
          />
        </div>
        <div className="flex-1">
          <label className="text-[10px] text-slate-600 mb-1.5 block tracking-widest uppercase">次数 reps</label>
          <input
            type="number"
            min="1"
            placeholder="10"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            className="w-full px-3 py-2.5 rounded-lg bg-[#18191b] border border-slate-800 text-slate-100 placeholder-slate-700 focus:outline-none focus:border-[#2c662d]/50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed text-sm font-medium"
          />
        </div>
        <div className="sm:w-auto sm:flex sm:items-end">
          <button
            onClick={handleAdd}
            disabled={disabled}
            className="w-full sm:w-auto px-5 py-2.5 rounded-lg bg-[#225425] text-white font-medium flex items-center justify-center gap-2 hover:bg-[#2c662d] active:scale-[0.97] transition-all duration-150 disabled:opacity-40 disabled:cursor-not-allowed tracking-wide"
          >
            <Plus size={16} strokeWidth={2.5} />
            添加
          </button>
        </div>
      </div>
    </div>
  );
}
