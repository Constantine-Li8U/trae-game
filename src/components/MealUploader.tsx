import { Upload, Image as ImageIcon, Coffee, Sun, Moon, Plus } from 'lucide-react';
import { useRef, useState, useCallback } from 'react';

export type MealType = '早餐' | '午餐' | '晚餐' | '加餐';

interface MealUploaderProps {
  onImageSelected: (imageUrl: string, mealType: MealType) => void;
  isScanning: boolean;
  defaultMealType?: MealType;
}

const mealTypes: { type: MealType; icon: typeof Coffee; label: string }[] = [
  { type: '早餐', icon: Coffee, label: '早餐' },
  { type: '午餐', icon: Sun, label: '午餐' },
  { type: '晚餐', icon: Moon, label: '晚餐' },
  { type: '加餐', icon: Plus, label: '加餐' },
];

export default function MealUploader({ onImageSelected, isScanning, defaultMealType = '午餐' }: MealUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedMealType, setSelectedMealType] = useState<MealType>(defaultMealType);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      const file = files[0];
      if (!file.type.startsWith('image/')) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const url = e.target?.result as string;
        if (url) onImageSelected(url, selectedMealType);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelected, selectedMealType],
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!isScanning) setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (isScanning) return;
    handleFiles(e.dataTransfer.files);
  };

  const handleClick = () => {
    if (isScanning) return;
    inputRef.current?.click();
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="text-[10px] font-medium text-slate-500 tracking-widest uppercase">餐次</span>
        <div className="flex-1 grid grid-cols-4 gap-1.5">
          {mealTypes.map((m) => {
            const Icon = m.icon;
            const isActive = selectedMealType === m.type;
            return (
              <button
                key={m.type}
                onClick={() => !isScanning && setSelectedMealType(m.type)}
                className={`
                  flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium
                  transition-all duration-200 border
                  ${isActive
                    ? 'bg-[#225425]/20 border-[#2c662d]/50 text-[#4ade80]'
                    : 'bg-[#18191b] border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300'
                  }
                  ${isScanning ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                `}
              >
                <Icon size={13} strokeWidth={2} />
                <span>{m.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          fb-card p-6 cursor-pointer transition-all duration-200 text-center
          ${isDragging ? 'border-[#2c662d]/60 bg-[#225425]/5' : 'hover:border-slate-700'}
          ${isScanning ? 'cursor-wait' : ''}
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
          disabled={isScanning}
        />
        <div className="flex flex-col items-center gap-3">
          <div
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200 ${
              isDragging
                ? 'bg-[#225425]/20 text-[#4ade80] scale-110'
                : 'bg-[#18191b] border border-slate-800 text-slate-500'
            }`}
          >
            {isDragging ? <ImageIcon size={22} strokeWidth={2} /> : <Upload size={22} strokeWidth={2} />}
          </div>
          <div>
            <p className="font-medium text-slate-200 text-sm tracking-wide">
              {isDragging ? '松开上传图片' : `上传${selectedMealType}图片`}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              点击选择或拖拽图片 · AI 自动识别营养素
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
