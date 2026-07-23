import { useState, useRef, useEffect } from 'react';
import { User, LogOut, ChevronRight, Award, Ruler, Scale, Dumbbell } from 'lucide-react';
import { useUserStore } from '@/store/userStore';
import type { Gender } from '@/types';

export default function UserMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const { profile, isLoggedIn, getFitnessLevel, setGender, setHeight, setWeight, setTrainingYears, login, logout } = useUserStore();
  const fitness = getFitnessLevel();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const levelColors: Record<string, { bg: string; text: string; border: string }> = {
    beginner: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
    intermediate: { bg: 'bg-[#225425]/20', text: 'text-[#4ade80]', border: 'border-[#2c662d]/40' },
    advanced: { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/30' },
  };

  const levelColor = levelColors[fitness.level];

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`
          flex items-center gap-2.5 pl-2.5 pr-3 py-2 rounded-xl transition-all duration-200
          ${isOpen ? 'bg-[#1c1d21] border border-slate-700' : 'bg-[#1c1d21]/60 border border-transparent hover:border-slate-800'}
        `}
      >
        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isLoggedIn ? 'bg-[#225425]/20 text-[#4ade80]' : 'bg-[#18191b] text-slate-400'}`}>
          <User size={15} strokeWidth={2} />
        </div>
        <div className="text-left">
          {isLoggedIn ? (
            <>
              <p className="text-xs font-medium text-slate-200 leading-tight">健身达人</p>
              <p className={`text-[10px] ${levelColor.text} leading-tight`}>{fitness.label}</p>
            </>
          ) : (
            <>
              <p className="text-xs font-medium text-slate-400 leading-tight">未登录</p>
              <p className="text-[10px] text-slate-600 leading-tight">点击登录</p>
            </>
          )}
        </div>
        <ChevronRight size={14} strokeWidth={2} className={`text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-2 w-72 fb-card overflow-hidden z-50 animate-fade-in">
          {!isLoggedIn ? (
            <div className="p-4 space-y-3">
              <div className="text-center pb-3 border-b border-slate-800">
                <div className="w-12 h-12 rounded-xl bg-[#18191b] border border-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-2">
                  <User size={22} strokeWidth={2} />
                </div>
                <h4 className="text-sm font-medium text-slate-100">欢迎使用 FitTrack</h4>
                <p className="text-xs text-slate-500 mt-1">登录后同步你的训练和饮食数据</p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={login}
                  className="w-full py-2.5 rounded-lg btn-primary text-sm font-medium"
                >
                  登录 / 注册
                </button>
                <p className="text-[10px] text-slate-600 text-center">
                  本地演示模式 · 数据保存在浏览器
                </p>
              </div>
            </div>
          ) : (
            <div className="divide-y divide-slate-800">
              <div className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-[#225425]/20 border border-[#2c662d]/40 text-[#4ade80] flex items-center justify-center">
                    <User size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-100">健身达人</h4>
                    <div className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[10px] font-medium ${levelColor.bg} ${levelColor.text} ${levelColor.border} border mt-0.5`}>
                      <Award size={10} strokeWidth={2} />
                      {fitness.label}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <p className="text-[10px] font-medium text-slate-500 tracking-widest uppercase">个人资料</p>

                <div>
                  <label className="text-[11px] text-slate-400 mb-1.5 block">性别</label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(['male', 'female'] as Gender[]).map((g) => (
                      <button
                        key={g}
                        onClick={() => setGender(g)}
                        className={`
                          py-2 rounded-lg text-xs font-medium transition-all duration-200 border
                          ${profile.gender === g
                            ? 'bg-[#225425]/20 border-[#2c662d]/50 text-[#4ade80]'
                            : 'bg-[#18191b] border-slate-800 text-slate-400 hover:border-slate-700'
                          }
                        `}
                      >
                        {g === 'male' ? '男' : '女'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
                      <Ruler size={11} strokeWidth={2} />
                      身高
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={profile.height}
                        onChange={(e) => setHeight(Number(e.target.value))}
                        className="w-full py-2 px-3 rounded-lg bg-[#18191b] border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-[#2c662d]/50 transition-colors"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500">cm</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
                      <Scale size={11} strokeWidth={2} />
                      体重
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        value={profile.weight}
                        onChange={(e) => setWeight(Number(e.target.value))}
                        className="w-full py-2 px-3 rounded-lg bg-[#18191b] border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-[#2c662d]/50 transition-colors"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-slate-500">kg</span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] text-slate-400 mb-1.5 flex items-center gap-1">
                    <Dumbbell size={11} strokeWidth={2} />
                    训练年限 · <span className={levelColor.text}>{fitness.label}</span>
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    step="0.5"
                    value={profile.trainingYears}
                    onChange={(e) => setTrainingYears(Number(e.target.value))}
                    className="w-full h-1.5 rounded-full bg-slate-800 appearance-none cursor-pointer accent-[#225425]"
                  />
                  <div className="flex justify-between text-[10px] text-slate-600 mt-1">
                    <span>0年</span>
                    <span>1年</span>
                    <span>3年+</span>
                    <span>10年</span>
                  </div>
                </div>
              </div>

              <div className="p-3">
                <button
                  onClick={logout}
                  className="w-full py-2 rounded-lg text-xs text-slate-400 hover:text-red-400 hover:bg-red-500/5 flex items-center justify-center gap-1.5 transition-all"
                >
                  <LogOut size={12} strokeWidth={2} />
                  退出登录
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
