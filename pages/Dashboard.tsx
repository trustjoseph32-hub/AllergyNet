
import React from 'react';
import { useStore } from '../services/store';
import { ViewState } from '../types';
import { ProgressBar } from '../components/ProgressBar';
import { Button } from '../components/Button';
import { Play, ArrowRight, TrendingUp, ShieldCheck, Soup, Sparkles } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer, Tooltip, Legend } from 'recharts';

export const Dashboard: React.FC = () => {
  const { user, lessons, setView, setActiveLesson, diaryEntries } = useStore();
  
  const nextLesson = lessons.find(l => !l.isCompleted && !l.isLocked) || lessons[0];
  
  // Prepare mini chart data
  const chartData = diaryEntries.slice(-7).map(e => ({ 
    date: e.date, 
    level: e.symptomLevel,
    emotion: e.emotionLevel
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header / Welcome */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">С возвращением, {user.name}</h1>
            <p className="text-gray-500 mt-1">Вы держите серию <strong>{user.streak} дней подряд</strong>! Так держать.</p>
          </div>
          <div className="bg-green-50 px-4 py-2 rounded-xl border border-green-100 flex items-center gap-2">
             <span className="text-2xl">🌱</span>
             <div>
               <div className="text-xs text-green-800 font-semibold uppercase tracking-wide">Текущий уровень</div>
               <div className="text-green-700 font-bold">Уровень {user.level}</div>
             </div>
          </div>
        </div>
        <div className="mt-6 max-w-md">
          <ProgressBar current={user.xp} max={2000} label="Прогресс XP до следующего уровня" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Next Lesson Card */}
        <div className="lg:col-span-2 bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 text-white shadow-lg relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-3 text-green-100">
              <Play className="w-5 h-5 fill-current" />
              <span className="font-medium tracking-wide text-sm">ДАЛЕЕ</span>
            </div>
            <h2 className="text-3xl font-bold mb-2">{nextLesson.title}</h2>
            <p className="text-green-100 mb-6 max-w-lg">{nextLesson.description}</p>
            <Button 
              variant="outline" 
              className="bg-white text-green-700 border-transparent hover:bg-green-50 font-bold"
              onClick={() => setActiveLesson(nextLesson.id)}
            >
              Начать урок
            </Button>
          </div>
        </div>

        {/* AI Nutrition Widget */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:rotate-12 transition-transform">
             <Soup className="w-20 h-20 text-orange-600" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-4 text-orange-600 font-bold text-xs uppercase tracking-widest">
              <Sparkles className="w-4 h-4" /> Новый инструмент
            </div>
            <h3 className="font-bold text-gray-900 text-lg mb-2">Антивоспалительный рацион</h3>
            <p className="text-sm text-gray-500 mb-6 italic">
              "Что сегодня съесть, чтобы кожа не зудела?" — Спросите своего нутрициолога.
            </p>
          </div>
          <Button 
            variant="secondary" 
            className="mt-auto w-full bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100 font-bold"
            onClick={() => setView(ViewState.NUTRITION)}
          >
            Собрать меню
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-4">
             <h3 className="font-semibold text-gray-900 flex items-center gap-2">
               <TrendingUp className="w-5 h-5 text-gray-400" /> Тренд состояния
             </h3>
             <span className="text-xs text-gray-400">Последние 7 дней</span>
          </div>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Tooltip />
                <Legend />
                <Line name="Симптомы" type="monotone" dataKey="level" stroke="#16a34a" strokeWidth={3} dot={{fill: '#16a34a'}} />
                <Line name="Эмоции" type="monotone" dataKey="emotion" stroke="#3b82f6" strokeWidth={3} dot={{fill: '#3b82f6'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
          <h3 className="font-semibold text-gray-900 mb-4">Прогресс курса</h3>
          <div className="space-y-4 flex-1">
             {lessons.slice(0, 4).map(lesson => (
               <div key={lesson.id} className="flex items-center gap-3">
                 <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${lesson.isCompleted ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                   {lesson.isCompleted ? '✓' : lesson.id}
                 </div>
                 <div className="flex-1">
                   <div className="text-sm font-medium text-gray-900">{lesson.title}</div>
                 </div>
                 <div className="text-xs text-gray-400">{lesson.durationMinutes} мин</div>
               </div>
             ))}
          </div>
          <button onClick={() => setView(ViewState.LESSONS)} className="mt-4 text-sm text-green-600 font-medium hover:underline text-left">
            Посмотреть все уроки
          </button>
        </div>
      </div>
    </div>
  );
};
