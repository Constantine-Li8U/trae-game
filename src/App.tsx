import { useState } from 'react';
import Tabs from '@/components/Tabs';
import WorkoutTab from '@/components/WorkoutTab';
import DietTab from '@/components/DietTab';
import UserMenu from '@/components/UserMenu';
import type { TabKey } from '@/types';
import { Activity } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('workout');

  return (
    <div className="min-h-screen bg-[#121314]">
      <div className="max-w-5xl mx-auto px-4 py-6 sm:py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2.5 rounded-xl bg-[#1c1d21] border border-slate-800 text-[#4ade80]">
                <Activity size={22} strokeWidth={2} />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-slate-100 tracking-wide-fitbod">
                  FitTrack
                </h1>
                <p className="text-xs text-slate-500 tracking-wide">
                  记录每一次训练与饮食
                </p>
              </div>
            </div>
            <UserMenu />
          </div>
        </header>

        <div className="mb-6">
          <Tabs activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        <main key={activeTab} className="animate-fade-in">
          {activeTab === 'workout' ? <WorkoutTab /> : <DietTab />}
        </main>

        <footer className="mt-10 text-center text-xs text-slate-600 tracking-wide">
          Stay consistent. Stay strong.
        </footer>
      </div>
    </div>
  );
}
