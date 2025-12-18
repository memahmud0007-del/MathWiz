
export enum Difficulty {
  EASY = 'easy',
  MEDIUM = 'medium',
  HARD = 'hard'
}

export enum ThemeType {
  SPACE = 'space',
  JUNGLE = 'jungle',
  OCEAN = 'ocean'
}

export type Language = 'en' | 'bn';

export interface MathProblem {
  question: string;
  answer: number;
  options: number[];
  explanation: string;
  hint: string;
}

export interface UserStats {
  score: number;
  streak: number;
  level: number;
  totalCorrect: number;
}

export interface ThemeConfig {
  id: ThemeType;
  name: string;
  bgGradient: string;
  accentColor: string;
  secondaryColor: string;
  icon: string;
  character: string;
}
