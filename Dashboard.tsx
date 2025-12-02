import React from 'react';
import { UserProfile, MealEntry } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface Props {
  user: UserProfile;
  todayLogs: MealEntry[];
  onAddClick: () => void;
  showInstall: boolean;
  onInstall: () => void;
}

export const Dashboard: React.FC<Props> = ({ user, todayLogs, onAddClick, showInstall, onInstall }) => {
  const eatenCalories = todayLogs.reduce((sum, log) => sum + log.totalCalories, 0);
  const remaining = Math.max(0, user.dailyCalorieTarget - eatenCalories);
  const progress = Math.min(100, (eatenCalories / user.dailyCalorieTarget) * 100);

  const data = [
    { name: 'Eaten', value: eatenCalories },
    { name: 'Remaining', value: remaining },
  ];
  
  // Neon Green & Dark Gray
  const COLORS = ['#a3e635', '#27272a']; 

  const getRecommendation = () => {
    if (remaining > 600) return "Отлично! Можно плотно пообедать.";
    if (remaining > 300) return "Осталось место для легкого ужина.";
    if (remaining > 100) return "Небольшой перекус не повредит.";
    if (remaining === 0) return "Цель выполнена! Вы молодец.";
    return "Лимит превышен. Завтра вернемся в строй!";
  };

  const getGreetingTime = () => {
    const hours = new Date().getHours();
    if (hours < 12) return 'Доброе утро';
    if (hours < 18) return 'Добрый день';
    return 'Добрый вечер';
  };

  return (
    <div className="flex flex-col h-full bg-bg-main overflow-y-auto no-scrollbar relative">
      
      {/* Top Section */}
      <div className="pt-8 pb-4 px-6 bg-gradient-to-b from-zinc-900 to-bg-main z-10 sticky top-0">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-zinc-400 text-sm font-medium">{getGreetingTime()},</p>
            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
          </div>
          <div className="flex items-center gap-3">
            {showInstall && (
              <button 
                onClick={onInstall}
                className="w-10 h-10 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-brand-400 shadow-lg hover:bg-zinc-700 transition"
                title="Установить приложение"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              </button>
            )}
            <div className="w-10 h-10 bg-zinc-800 border border-zinc-700 rounded-full flex items-center justify-center text-brand-400 font-bold shadow-lg">
              {user.name[0]}
            </div>
          </div>
        </div>

        {/* Stats Card */}
        <div className="bg-bg-card rounded-3xl p-5 border border-zinc-800 shadow-xl relative overflow-hidden">
          {/* Background Glow */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 blur-3xl rounded-full -mr-10 -mt-10 pointer-events-none"></div>

          <div className="flex items-center justify-between relative z-10">
             <div className="relative w-32 h-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data}
                      innerRadius={48}
                      outerRadius={60}
                      startAngle={90}
                      endAngle={-270}
                      dataKey="value"
                      stroke="none"
                      cornerRadius={10}
                      paddingAngle={5}
                    >
                      {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-xs text-zinc-400 uppercase tracking-wide">Осталось</span>
                  <span className="text-2xl font-bold text-white tracking-tighter">{Math.round(remaining)}</span>
                </div>
             </div>

             <div className="flex-1 ml-6 space-y-4">
               <div>
                 <div className="flex justify-between text-xs text-zinc-400 mb-1">
                    <span>Съедено</span>
                    <span className="text-white font-semibold">{Math.round(eatenCalories)} / {user.dailyCalorieTarget}</span>
                 </div>
                 <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                   <div className="h-full bg-brand-400 rounded-full shadow-[0_0_10px_rgba(163,230,53,0.5)]" style={{ width: `${progress}%` }}></div>
                 </div>
               </div>
               <p className="text-xs text-brand-200 font-medium bg-brand-900/30 p-2.5 rounded-lg border border-brand-900/50">
                 {getRecommendation()}
               </p>
             </div>
          </div>
        </div>
      </div>

      {/* Meals List */}
      <div className="flex-1 px-6 pb-28 pt-2">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          Сегодня <span className="text-zinc-600 text-sm font-normal px-2 py-0.5 bg-zinc-900 rounded-md">{todayLogs.length}</span>
        </h3>
        
        {todayLogs.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-zinc-500 border-2 border-dashed border-zinc-800 rounded-3xl">
            <svg className="w-12 h-12 mb-3 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            <p>Дневник пуст</p>
            <p className="text-sm opacity-60">Сфотографируйте еду</p>
          </div>
        ) : (
          <div className="space-y-3">
            {todayLogs.slice().reverse().map(log => (
              <div key={log.id} className="bg-bg-card p-3 rounded-2xl border border-zinc-800/50 flex gap-4 items-center animate-fade-in hover:bg-zinc-800 transition">
                {log.photoUrl ? (
                  <img src={log.photoUrl} alt="Meal" className="w-16 h-16 rounded-xl object-cover bg-zinc-800" />
                ) : (
                  <div className="w-16 h-16 rounded-xl bg-zinc-800 flex items-center justify-center text-zinc-600">
                    <span className="text-xs">No img</span>
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-semibold text-zinc-100 capitalize truncate">{log.items.length > 0 ? log.items[0].name : 'Еда'}</h4>
                    <span className="font-bold text-brand-400 whitespace-nowrap ml-2">{Math.round(log.totalCalories)}</span>
                  </div>
                  
                  <div className="flex gap-3 text-xs text-zinc-400">
                     <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>{Math.round(log.totalMacros.protein)}г</span>
                     <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-orange-500"></div>{Math.round(log.totalMacros.fat)}г</span>
                     <span className="flex items-center gap-1"><div className="w-1.5 h-1.5 rounded-full bg-yellow-500"></div>{Math.round(log.totalMacros.carbs)}г</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button (Glassmorphism) */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 md:absolute md:bottom-8 z-50">
        <button 
          onClick={onAddClick}
          className="group relative flex items-center justify-center w-16 h-16 bg-brand-400 rounded-full shadow-[0_0_20px_rgba(163,230,53,0.4)] text-bg-main transition-transform hover:scale-105 active:scale-95"
        >
          <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 rounded-full transition"></div>
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>
      
      {/* Background Gradient overlay at bottom for fade effect */}
      <div className="fixed md:absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-bg-main to-transparent pointer-events-none z-20"></div>
    </div>
  );
};