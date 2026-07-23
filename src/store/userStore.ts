import { create } from 'zustand';
import type { UserProfile, FitnessLevel, Gender } from '@/types';

interface UserStore {
  profile: UserProfile;
  isLoggedIn: boolean;
  setProfile: (profile: Partial<UserProfile>) => void;
  setGender: (gender: Gender) => void;
  setHeight: (height: number) => void;
  setWeight: (weight: number) => void;
  setTrainingYears: (years: number) => void;
  getFitnessLevel: () => { level: FitnessLevel; label: string };
  login: () => void;
  logout: () => void;
}

const defaultProfile: UserProfile = {
  gender: 'male',
  height: 175,
  weight: 70,
  trainingYears: 1,
};

function calculateFitnessLevel(years: number): { level: FitnessLevel; label: string } {
  if (years < 1) return { level: 'beginner', label: '健身小白' };
  if (years < 3) return { level: 'intermediate', label: '健身入门者' };
  return { level: 'advanced', label: '健身老炮' };
}

export const useUserStore = create<UserStore>((set, get) => ({
  profile: defaultProfile,
  isLoggedIn: false,

  setProfile: (profile) =>
    set((state) => ({
      profile: { ...state.profile, ...profile },
    })),

  setGender: (gender) =>
    set((state) => ({
      profile: { ...state.profile, gender },
    })),

  setHeight: (height) =>
    set((state) => ({
      profile: { ...state.profile, height },
    })),

  setWeight: (weight) =>
    set((state) => ({
      profile: { ...state.profile, weight },
    })),

  setTrainingYears: (trainingYears) =>
    set((state) => ({
      profile: { ...state.profile, trainingYears },
    })),

  getFitnessLevel: () => {
    const { trainingYears } = get().profile;
    return calculateFitnessLevel(trainingYears);
  },

  login: () => set({ isLoggedIn: true }),
  logout: () => set({ isLoggedIn: false }),
}));
