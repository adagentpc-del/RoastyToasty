import { QuizMode, ScoreResult, CategoryKey, RiskLevel, CATEGORY_LABELS } from '../types/quiz';
import { quizModes } from './content';

export function calculateScore(modeId: string, answers: Record<string, number>): ScoreResult {
  const mode = quizModes.find(m => m.id === modeId)!;
  const categoryRaw: Partial<Record<CategoryKey, number>> = {};
  let rawTotal = 0;
  let hardFlagsTriggered = 0;
  let maxPossible = 0;

  for (const question of mode.questions) {
    const answerIndex = answers[question.id];
    if (answerIndex === undefined) continue;
    const option = question.options[answerIndex];
    rawTotal += option.points;
    if (option.isHardFlag) hardFlagsTriggered++;
    for (const cat of option.categories) {
      categoryRaw[cat] = (categoryRaw[cat] ?? 0) + option.points;
    }
    maxPossible += Math.max(...question.options.map(o => o.points));
  }

  let normalizedScore = maxPossible > 0 ? Math.round((rawTotal / maxPossible) * 100) : 0;

  // Hard flag bumps
  if (hardFlagsTriggered >= 1 && normalizedScore < 65) normalizedScore = 65;
  if (hardFlagsTriggered >= 2 && normalizedScore < 80) normalizedScore = 80;
  normalizedScore = Math.min(100, Math.max(0, normalizedScore));

  let riskLevel: RiskLevel = 'low';
  if (normalizedScore >= 81) riskLevel = 'extreme';
  else if (normalizedScore >= 61) riskLevel = 'high';
  else if (normalizedScore >= 41) riskLevel = 'moderate';
  else if (normalizedScore >= 21) riskLevel = 'mild';

  const archetype = mode.archetypes.find(
    a => normalizedScore >= a.minScore && normalizedScore <= a.maxScore
  ) ?? mode.archetypes[mode.archetypes.length - 1];

  const topCategories = Object.entries(categoryRaw)
    .map(([key, score]) => ({
      key: key as CategoryKey,
      label: CATEGORY_LABELS[key as CategoryKey],
      score: Math.min(100, Math.round(((score ?? 0) / maxPossible) * 100 * (mode.questions.length / Math.max(Object.keys(categoryRaw).length, 1)))),
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  return {
    modeId,
    modeName: mode.name,
    totalScore: normalizedScore,
    riskLevel,
    archetype,
    categoryScores: categoryRaw,
    topCategories,
    hardFlagsTriggered,
  };
}

export function getRiskLabel(level: RiskLevel): string {
  const labels: Record<RiskLevel, string> = {
    low: 'Low Risk',
    mild: 'Mild Risk',
    moderate: 'Moderate Risk',
    high: 'High Risk',
    extreme: 'Extreme Risk',
  };
  return labels[level];
}

export function getRiskColor(level: RiskLevel): string {
  const colors: Record<RiskLevel, string> = {
    low: '#22c55e',
    mild: '#eab308',
    moderate: '#f97316',
    high: '#ef4444',
    extreme: '#c8f557',
  };
  return colors[level];
}