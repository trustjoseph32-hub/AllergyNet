import React from 'react';
import { useStore } from '../services/store';
import { ProgressBar } from '../components/ProgressBar';
import { Badge } from '../types';

export const Profile: React.FC = () => {
  const { user, badges } = useStore();

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center text-center">
        <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-green-400 to-blue-500 mb-4">
           <img src={user.avatarUrl} alt={user.name} className="w-full h-full rounded-full border-4 border-white object-cover" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
        <p className="text-gray-500 mb-6">Уровень {user.level}</p>
        
        <div className="w-full max-w-md space-y-2">
          <ProgressBar current={user.xp} max={2000} />
          <div className="flex justify-between text-xs text-gray-400">
            <span>Текущий: {user.xp} XP</span>
            <span>Следующий уровень: 2000 XP</span>
          </div>
        </div>
      </div>

      {/* Badges Grid */}
      <div>
        <h2 className="text-xl font-bold text-gray-900 mb-4">Достижения и значки</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {badges.map((badge: Badge) => (
            <div 
              key={badge.id} 
              className={`
                p-4 rounded-xl border flex flex-col items-center text-center transition-all
                ${badge.unlocked 
                  ? 'bg-white border-green-100 shadow-sm' 
                  : 'bg-gray-50 border-gray-200 opacity-60 grayscale'}
              `}
            >
              <div className="text-4xl mb-3">{badge.icon}</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">{badge.name}</h3>
              <p className="text-xs text-gray-500">{badge.description}</p>
              {badge.unlocked && (
                <span className="mt-2 text-[10px] uppercase font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Разблокировано</span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Certifications Placeholder */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-2xl p-6 text-white flex items-center justify-between">
        <div>
           <h3 className="font-bold text-lg mb-1">Сертификат о прохождении</h3>
           <p className="text-gray-400 text-sm">Пройдите все 12 уроков, чтобы получить сертификат.</p>
        </div>
        <div className="opacity-50">
          <AwardIcon />
        </div>
      </div>
    </div>
  );
};

const AwardIcon = () => (
  <svg className="w-16 h-16 text-yellow-500" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
  </svg>
);