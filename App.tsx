import React, { useState, useEffect, useRef } from 'react';
import { UserProfile, ViewState, MealEntry, AiFoodAnalysis } from './types';
import { Onboarding } from './components/Onboarding';
import { Dashboard } from './components/Dashboard';
import { AnalysisView } from './components/AnalysisView';
import { analyzeFoodImage } from './services/geminiService';
import { resizeImage } from './utils/image';

export default function App() {
  const [view, setView] = useState<ViewState>('onboarding');
  const [user, setUser] = useState<UserProfile | null>(null);
  const [logs, setLogs] = useState<MealEntry[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AiFoodAnalysis | null>(null);
  const [currentImage, setCurrentImage] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // PWA Install Prompt Listener
  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setInstallPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    installPrompt.userChoice.then((choiceResult: any) => {
      if (choiceResult.outcome === 'accepted') {
        setInstallPrompt(null);
      }
    });
  };

  // Persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('aiCalorie_user');
    const savedLogs = localStorage.getItem('aiCalorie_logs');
    
    if (savedUser) {
      setUser(JSON.parse(savedUser));
      setView('dashboard');
    }
    
    if (savedLogs) {
      try {
        const parsedLogs: MealEntry[] = JSON.parse(savedLogs);
        setLogs(parsedLogs);
      } catch (e) {
        console.error("Failed to parse logs", e);
      }
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem('aiCalorie_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem('aiCalorie_logs', JSON.stringify(logs));
    } catch (e) {
      console.error("Storage full or error saving logs", e);
    }
  }, [logs]);

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUser(profile);
    setView('dashboard');
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      setCurrentImage(base64);
      setIsAnalyzing(true);
      setView('analysis');
      
      try {
        const result = await analyzeFoodImage(base64);
        if (result.isFood) {
          setAnalysisResult(result);
        } else {
           alert("ИИ не распознал еду на фото. Попробуйте еще раз.");
           setView('dashboard');
        }
      } catch (error) {
        console.error(error);
        alert("Ошибка анализа. Попробуйте еще раз.");
        setView('dashboard');
      } finally {
        setIsAnalyzing(false);
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveMeal = async (entry: MealEntry) => {
    let optimizedEntry = { ...entry };
    if (entry.photoUrl) {
       try {
         const smallImage = await resizeImage(entry.photoUrl, 400); // Slightly better quality for dark mode
         optimizedEntry.photoUrl = smallImage;
       } catch (e) {
         console.error("Image resize failed", e);
         optimizedEntry.photoUrl = undefined; 
       }
    }

    setLogs(prev => {
      const newLogs = [...prev, optimizedEntry];
      return newLogs;
    });
    
    setView('dashboard');
    setAnalysisResult(null);
    setCurrentImage(null);
  };

  const triggerCamera = () => {
    fileInputRef.current?.click();
  };

  const getTodayLogs = () => {
    const today = new Date().setHours(0,0,0,0);
    return logs.filter(l => new Date(l.timestamp).setHours(0,0,0,0) === today);
  };

  return (
    <div className="min-h-screen w-full bg-zinc-950 text-white flex justify-center items-start md:items-center">
      {/* Mobile container: Full width/height on mobile, restricted on desktop */}
      <div className="w-full h-[100dvh] md:max-w-[400px] md:h-[850px] bg-bg-main md:bg-black md:rounded-[2.5rem] md:border-[8px] md:border-zinc-800 shadow-2xl overflow-hidden relative flex flex-col">
        
        {/* Dynamic Notch for Desktop View */}
        <div className="hidden md:block absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-7 bg-zinc-800 rounded-b-xl z-50"></div>

        <input 
          type="file" 
          accept="image/*" 
          capture="environment" 
          ref={fileInputRef} 
          className="hidden" 
          onChange={handleImageUpload}
        />

        {view === 'onboarding' && (
          <Onboarding onComplete={handleOnboardingComplete} />
        )}

        {view === 'dashboard' && user && (
          <Dashboard 
            user={user} 
            todayLogs={getTodayLogs()} 
            onAddClick={triggerCamera} 
            showInstall={!!installPrompt}
            onInstall={handleInstallClick}
          />
        )}

        {view === 'analysis' && (
          isAnalyzing ? (
            <div className="flex flex-col items-center justify-center h-full space-y-6 animate-fade-in bg-bg-main p-8 text-center">
              <div className="relative">
                <div className="w-20 h-20 border-4 border-zinc-800 border-t-brand-400 rounded-full animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-2xl">⚡</span>
                </div>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Анализируем блюдо</h3>
                <p className="text-zinc-400 text-sm">ИИ определяет состав и калорийность...</p>
              </div>
              {currentImage && (
                <div className="relative mt-8 rounded-2xl overflow-hidden shadow-2xl border border-zinc-800">
                    <div className="absolute inset-0 bg-brand-400/10 z-10 animate-pulse"></div>
                    <img src={currentImage} className="w-48 h-48 object-cover opacity-60 blur-[2px]" />
                </div>
              )}
            </div>
          ) : (
            analysisResult && currentImage && (
              <AnalysisView 
                analysis={analysisResult} 
                imagePreview={currentImage} 
                onSave={handleSaveMeal}
                onCancel={() => setView('dashboard')}
              />
            )
          )
        )}
      </div>
    </div>
  );
}