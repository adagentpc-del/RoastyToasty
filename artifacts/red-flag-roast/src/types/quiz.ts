export type CategoryKey =
  | 'consistency'
  | 'accountability'
  | 'emotionalChaos'
  | 'moneyResource'
  | 'boundary'
  | 'socialReputation'
  | 'miamiPerformance'
  | 'cryptoDelusion'
  | 'hotGirlBurnout'
  | 'condoCasanovaRisk'
  | 'yachtAccessRisk';

export const CATEGORY_LABELS: Record<CategoryKey, string> = {
  consistency: 'Follow-Through Fugitive Score',
  accountability: 'Accountability Allergy Score',
  emotionalChaos: 'Nervous System Tax',
  moneyResource: 'Wallet Warning Level',
  boundary: 'Boundary Bandit Score',
  socialReputation: 'Public Liability Index',
  miamiPerformance: 'Miami Smoke Machine Score',
  cryptoDelusion: 'Crypto Fog Index',
  hotGirlBurnout: 'Hot Girl Burnout Meter',
  condoCasanovaRisk: 'Amenity Romance Risk',
  yachtAccessRisk: 'Yacht Access Warning',
};

export type RiskLevel = 'low' | 'mild' | 'moderate' | 'high' | 'extreme';

export interface AnswerOption {
  text: string;
  points: number;
  categories: CategoryKey[];
  isHardFlag?: boolean;
}

export interface Question {
  id: string;
  text: string;
  options: AnswerOption[];
}

export interface Archetype {
  id: string;
  name: string;
  minScore: number;
  maxScore: number;
  emoji: string;
  diagnosis: string;
  roastLines: string[];
  whatThisMeans: string;
  yourMove: string;
  shareableVerdict: string;
}

export interface QuizMode {
  id: string;
  name: string;
  emoji: string;
  tagline: string;
  description: string;
  questions: Question[];
  archetypes: Archetype[];
  premiumCTA: string;
  primaryCategories: CategoryKey[];
}

export interface ScoreResult {
  modeId: string;
  modeName: string;
  totalScore: number;
  riskLevel: RiskLevel;
  archetype: Archetype;
  categoryScores: Partial<Record<CategoryKey, number>>;
  topCategories: { key: CategoryKey; label: string; score: number }[];
  hardFlagsTriggered: number;
}