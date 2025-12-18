
import { ThemeConfig, ThemeType } from './types';

export const THEMES: Record<ThemeType, ThemeConfig> = {
  [ThemeType.SPACE]: {
    id: ThemeType.SPACE,
    name: 'Cosmic Quest',
    bgGradient: 'from-slate-900 via-purple-900 to-indigo-900',
    accentColor: 'bg-yellow-400',
    secondaryColor: 'bg-indigo-500',
    icon: 'fa-rocket',
    character: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?auto=format&fit=crop&w=200&h=200&q=80'
  },
  [ThemeType.JUNGLE]: {
    id: ThemeType.JUNGLE,
    name: 'Jungle Explorer',
    bgGradient: 'from-green-800 via-emerald-700 to-teal-800',
    accentColor: 'bg-orange-400',
    secondaryColor: 'bg-green-500',
    icon: 'fa-leaf',
    character: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=200&h=200&q=80'
  },
  [ThemeType.OCEAN]: {
    id: ThemeType.OCEAN,
    name: 'Deep Sea Discovery',
    bgGradient: 'from-cyan-900 via-blue-800 to-blue-900',
    accentColor: 'bg-pink-400',
    secondaryColor: 'bg-cyan-500',
    icon: 'fa-fish',
    character: 'https://images.unsplash.com/photo-1582967788606-a171c1080cb0?auto=format&fit=crop&w=200&h=200&q=80'
  }
};
