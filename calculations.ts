import { ActivityLevel, Gender, Goal, UserProfile } from '../types';

export const calculateBMR = (
  weight: number,
  height: number,
  age: number,
  gender: Gender
): number => {
  // Mifflin-St Jeor Equation
  const s = gender === Gender.Male ? 5 : -161;
  return 10 * weight + 6.25 * height - 5 * age + s;
};

export const getActivityMultiplier = (level: ActivityLevel): number => {
  switch (level) {
    case ActivityLevel.Sedentary: return 1.2;
    case ActivityLevel.Light: return 1.375;
    case ActivityLevel.Moderate: return 1.55;
    case ActivityLevel.Active: return 1.725;
    case ActivityLevel.VeryActive: return 1.9;
    default: return 1.2;
  }
};

export const getGoalMultiplier = (goal: Goal): number => {
  switch (goal) {
    case Goal.Cut: return 0.8; // -20%
    case Goal.Maintain: return 1.0;
    case Goal.Bulk: return 1.15; // +15%
    default: return 1.0;
  }
};

export const calculateTargets = (
  baseProfile: Omit<UserProfile, 'bmr' | 'tdee' | 'dailyCalorieTarget'>
): UserProfile => {
  const bmr = calculateBMR(baseProfile.weight, baseProfile.height, baseProfile.age, baseProfile.gender);
  const tdee = bmr * getActivityMultiplier(baseProfile.activityLevel);
  const dailyCalorieTarget = Math.round(tdee * getGoalMultiplier(baseProfile.goal));

  return {
    ...baseProfile,
    bmr: Math.round(bmr),
    tdee: Math.round(tdee),
    dailyCalorieTarget,
  };
};