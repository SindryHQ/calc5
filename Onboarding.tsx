import React, { useState } from 'react';
import { ActivityLevel, Gender, Goal, UserProfile } from '../types';
import { calculateTargets } from '../utils/calculations';

interface Props {
  onComplete: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    age: 25,
    weight: 70,
    height: 170,
    gender: Gender.Male,
    activityLevel: ActivityLevel.Moderate,
    goal: Goal.Maintain,
  });

  const handleChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFinish = () => {
    const profile = calculateTargets(formData);
    onComplete(profile);
  };

  return (
    <div className="flex flex-col h-full p-8 bg-bg-main text-white">
      <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full">
        {step === 1 && (
          <div className="space-y-6 animate-fade-in">
            <h2 className="text-3xl font-bold mb-2">Знакомство</h2>
            <p className="text-zinc-400 -mt-4 mb-6">Расскажите немного о себе</p>

            <div>
              <label className="block text-sm font-medium text-zinc-400 mb-2">Имя</label>
              <input 
                type="text" 
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                className="w-full rounded-2xl border border-zinc-800 p-4 bg-bg-input text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                placeholder="Ваше имя"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Возраст</label>
                <input 
                  type="number" 
                  value={formData.age}
                  onChange={(e) => handleChange('age', Number(e.target.value))}
                  className="w-full rounded-2xl border border-zinc-800 p-4 bg-bg-input text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Пол</label>
                <div className="relative">
                  <select 
                    value={formData.gender}
                    onChange={(e) => handleChange('gender', e.target.value as Gender)}
                    className="w-full appearance-none rounded-2xl border border-zinc-800 p-4 bg-bg-input text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                  >
                    <option value={Gender.Male}>Мужской</option>
                    <option value={Gender.Female}>Женский</option>
                  </select>
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-500">▼</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-fade-in">
             <h2 className="text-3xl font-bold mb-6">Параметры</h2>
             <div className="grid grid-cols-2 gap-4">
               <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Вес (кг)</label>
                <input 
                  type="number" 
                  value={formData.weight}
                  onChange={(e) => handleChange('weight', Number(e.target.value))}
                  className="w-full rounded-2xl border border-zinc-800 p-4 bg-bg-input text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-2">Рост (см)</label>
                <input 
                  type="number" 
                  value={formData.height}
                  onChange={(e) => handleChange('height', Number(e.target.value))}
                  className="w-full rounded-2xl border border-zinc-800 p-4 bg-bg-input text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                />
              </div>
            </div>
            <div>
               <label className="block text-sm font-medium text-zinc-400 mb-2">Активность</label>
               <div className="relative">
                 <select 
                    value={formData.activityLevel}
                    onChange={(e) => handleChange('activityLevel', e.target.value as ActivityLevel)}
                    className="w-full appearance-none rounded-2xl border border-zinc-800 p-4 bg-bg-input text-white focus:border-brand-500 focus:ring-1 focus:ring-brand-500 outline-none transition"
                  >
                    <option value={ActivityLevel.Sedentary}>Сидячий образ</option>
                    <option value={ActivityLevel.Light}>Легкая (1-3 р/нед)</option>
                    <option value={ActivityLevel.Moderate}>Средняя (3-5 р/нед)</option>
                    <option value={ActivityLevel.Active}>Высокая (6-7 р/нед)</option>
                    <option value={ActivityLevel.VeryActive}>Экстремальная</option>
                  </select>
                   <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-zinc-500">▼</div>
               </div>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 animate-fade-in">
            <h2 className="text-3xl font-bold mb-6">Ваша цель</h2>
            
            <div 
              onClick={() => handleChange('goal', Goal.Cut)}
              className={`p-5 border rounded-2xl cursor-pointer transition flex items-center gap-4 ${formData.goal === Goal.Cut ? 'border-brand-400 bg-brand-400/10' : 'border-zinc-800 bg-bg-card hover:bg-zinc-800'}`}
            >
              <div className="text-2xl">🔥</div>
              <div>
                <h3 className={`font-bold ${formData.goal === Goal.Cut ? 'text-brand-400' : 'text-white'}`}>Похудение</h3>
                <p className="text-sm text-zinc-400">Дефицит калорий</p>
              </div>
            </div>

            <div 
              onClick={() => handleChange('goal', Goal.Maintain)}
              className={`p-5 border rounded-2xl cursor-pointer transition flex items-center gap-4 ${formData.goal === Goal.Maintain ? 'border-brand-400 bg-brand-400/10' : 'border-zinc-800 bg-bg-card hover:bg-zinc-800'}`}
            >
              <div className="text-2xl">⚖️</div>
              <div>
                <h3 className={`font-bold ${formData.goal === Goal.Maintain ? 'text-brand-400' : 'text-white'}`}>Поддержание</h3>
                <p className="text-sm text-zinc-400">Баланс веса</p>
              </div>
            </div>

            <div 
              onClick={() => handleChange('goal', Goal.Bulk)}
              className={`p-5 border rounded-2xl cursor-pointer transition flex items-center gap-4 ${formData.goal === Goal.Bulk ? 'border-brand-400 bg-brand-400/10' : 'border-zinc-800 bg-bg-card hover:bg-zinc-800'}`}
            >
              <div className="text-2xl">💪</div>
              <div>
                <h3 className={`font-bold ${formData.goal === Goal.Bulk ? 'text-brand-400' : 'text-white'}`}>Набор массы</h3>
                <p className="text-sm text-zinc-400">Профицит калорий</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8">
        {step < 3 ? (
          <button 
            onClick={() => setStep(s => s + 1)}
            className="w-full bg-brand-400 text-black py-4 rounded-2xl font-bold text-lg hover:bg-brand-300 transition shadow-[0_0_20px_rgba(163,230,53,0.2)]"
          >
            Далее
          </button>
        ) : (
          <button 
            onClick={handleFinish}
            className="w-full bg-brand-400 text-black py-4 rounded-2xl font-bold text-lg hover:bg-brand-300 transition shadow-[0_0_20px_rgba(163,230,53,0.3)]"
          >
            Начать
          </button>
        )}
        {step > 1 && (
          <button 
            onClick={() => setStep(s => s - 1)}
            className="w-full mt-4 text-zinc-500 font-medium hover:text-white transition"
          >
            Назад
          </button>
        )}
      </div>
    </div>
  );
};