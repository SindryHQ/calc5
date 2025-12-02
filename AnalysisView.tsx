import React, { useState } from 'react';
import { AiFoodAnalysis, MealEntry } from '../types';

interface Props {
  analysis: AiFoodAnalysis;
  imagePreview: string;
  onSave: (entry: MealEntry) => Promise<void>;
  onCancel: () => void;
}

export const AnalysisView: React.FC<Props> = ({ analysis, imagePreview, onSave, onCancel }) => {
  const [items, setItems] = useState(analysis.items);
  const [mealType, setMealType] = useState<MealEntry['mealType']>('lunch');
  const [isSaving, setIsSaving] = useState(false);

  const totalCalories = items.reduce((sum, item) => sum + item.calories, 0);
  const totalProtein = items.reduce((sum, item) => sum + item.macros.protein, 0);
  const totalCarbs = items.reduce((sum, item) => sum + item.macros.carbs, 0);
  const totalFat = items.reduce((sum, item) => sum + item.macros.fat, 0);

  const handleSave = async () => {
    setIsSaving(true);
    const entry: MealEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      photoUrl: imagePreview,
      items: items,
      totalCalories,
      totalMacros: {
        protein: totalProtein,
        carbs: totalCarbs,
        fat: totalFat
      },
      mealType
    };
    await onSave(entry);
    setIsSaving(false);
  };

  return (
    <div className="flex flex-col h-full bg-bg-main relative animate-fade-in">
      {/* Image Header */}
      <div className="h-72 w-full relative shrink-0">
        <img src={imagePreview} alt="Food" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg-main via-transparent to-black/40"></div>
        <button 
          onClick={onCancel}
          className="absolute top-4 left-4 bg-black/30 backdrop-blur-md text-white p-2.5 rounded-full hover:bg-black/50 transition border border-white/10"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
      </div>

      {/* Content Sheet */}
      <div className="flex-1 flex flex-col overflow-hidden -mt-10 rounded-t-[2rem] bg-bg-main z-10 border-t border-zinc-800 shadow-[0_-10px_40px_-10px_rgba(0,0,0,0.5)]">
        <div className="flex-1 overflow-y-auto no-scrollbar p-6 pb-28">
          
          <div className="flex justify-between items-end mb-8">
            <div className="flex-1 pr-4">
              <h2 className="text-2xl font-bold text-white mb-2">Результат</h2>
              <p className="text-zinc-400 text-sm leading-relaxed">{analysis.reasoning || "Анализ завершен"}</p>
            </div>
            <div className="text-right shrink-0">
               <span className="text-4xl font-bold text-brand-400 tracking-tighter">{Math.round(totalCalories)}</span>
               <span className="text-zinc-500 text-xs uppercase font-bold block mt-1">ккал</span>
            </div>
          </div>

          {/* Meal Type Pills */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2 no-scrollbar">
            {(['breakfast', 'lunch', 'dinner', 'snack'] as const).map(type => (
              <button
                key={type}
                onClick={() => setMealType(type)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition border ${
                  mealType === type 
                    ? 'bg-brand-400 text-black border-brand-400 shadow-[0_0_15px_rgba(163,230,53,0.3)]' 
                    : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:bg-zinc-800'
                }`}
              >
                {type === 'breakfast' ? 'Завтрак' : type === 'lunch' ? 'Обед' : type === 'dinner' ? 'Ужин' : 'Перекус'}
              </button>
            ))}
          </div>

          {/* Macros Grid */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-zinc-900/50 border border-zinc-800 p-3 rounded-2xl text-center">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Белки</p>
              <p className="font-bold text-blue-400 text-xl">{Math.round(totalProtein)}<span className="text-sm text-zinc-600">г</span></p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 p-3 rounded-2xl text-center">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Жиры</p>
              <p className="font-bold text-orange-400 text-xl">{Math.round(totalFat)}<span className="text-sm text-zinc-600">г</span></p>
            </div>
            <div className="bg-zinc-900/50 border border-zinc-800 p-3 rounded-2xl text-center">
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider mb-1">Углеводы</p>
              <p className="font-bold text-yellow-400 text-xl">{Math.round(totalCarbs)}<span className="text-sm text-zinc-600">г</span></p>
            </div>
          </div>

          {/* Items List */}
          <div className="space-y-4">
            <h3 className="font-semibold text-zinc-300 text-sm uppercase tracking-wide">Состав блюда</h3>
            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center bg-zinc-900 p-4 rounded-xl border border-zinc-800">
                <div>
                  <p className="font-medium text-white">{item.name}</p>
                  <p className="text-xs text-zinc-500 mt-0.5">{item.weightGrams}г</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-brand-200">{item.calories} ккал</p>
                  <div className="flex gap-1 justify-end mt-1">
                     <div className="w-1.5 h-1.5 rounded-full bg-blue-500/50"></div>
                     <div className="w-1.5 h-1.5 rounded-full bg-orange-500/50"></div>
                     <div className="w-1.5 h-1.5 rounded-full bg-yellow-500/50"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Action Bar */}
        <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-bg-main via-bg-main to-transparent">
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition flex justify-center items-center ${
              isSaving 
                ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                : 'bg-brand-400 text-black hover:bg-brand-300 active:scale-[0.98] shadow-[0_0_20px_rgba(163,230,53,0.2)]'
            }`}
          >
            {isSaving ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-zinc-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Сохранение...
              </>
            ) : (
              'Сохранить'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};