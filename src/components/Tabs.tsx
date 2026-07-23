import type { TabKey } from '@/types';
import { Dumbbell, Utensils } from 'lucide-react';

interface TabsProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

const tabs = [
  { key: 'workout' as const, label: '训练记录', sub: 'Workout', icon: Dumbbell },
  { key: 'diet' as const, label: '饮食记录', sub: 'Diet', icon: Utensils },
];

export default function Tabs({ activeTab, onTabChange }: TabsProps) {
  return (
    <div className="flex items-center gap-1 p-1 rounded-xl bg-[#1c1d21] border border-slate-800">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        const Icon = tab.icon;
        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`
              flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 tracking-wide-fitbod
              ${isActive
                ? 'bg-[#225425] text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
              }
            `}
          >
            <Icon size={17} strokeWidth={2} />
            <span className="hidden sm:inline">{tab.label}</span>
            <span className="sm:hidden text-xs">{tab.sub}</span>
          </button>
        );
      })}
    </div>
  );
}
