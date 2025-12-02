export enum Gender {
  Male = 'male',
  Female = 'female',
}

export enum ActivityLevel {
  Sedentary = 'sedentary', // 1.2
  Light = 'light', // 1.375
  Moderate = 'moderate', // 1.55
  Active = 'active', // 1.725
  VeryActive = 'very_active', // 1.9
}

export enum Goal {
  Cut = 'cut', // -20%
  Maintain = 'maintain', // 0%
  Bulk = 'bulk', // +15%
}

export interface UserProfile {
  name: string;
  age: number;
  weight: number; // kg
  height: number; // cm
  gender: Gender;
  activityLevel: ActivityLevel;
  goal: Goal;
  bmr: number;
  tdee: number;
  dailyCalorieTarget: number;
}

export interface MacroNutrients {
  protein: number;
  carbs: number;
  fat: number;
}

export interface FoodItem {
  name: string;
  weightGrams: number;
  calories: number;
  macros: MacroNutrients;
}

export interface MealEntry {
  id: string;
  timestamp: number;
  photoUrl?: string;
  items: FoodItem[];
  totalCalories: number;
  totalMacros: MacroNutrients;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
}

export type ViewState = 'onboarding' | 'dashboard' | 'camera' | 'analysis' | 'history';

// AI Response Schema
export interface AiFoodAnalysis {
  isFood: boolean;
  items: FoodItem[];
  reasoning?: string; // Optional explanation
}