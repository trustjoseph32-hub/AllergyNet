
import React, { useState } from 'react';
import { useStore } from '../services/store';
import { ViewState } from '../types';
import { Menu, Home, BookOpen, Activity, MessageCircle, Award, AlertTriangle, X, LogOut, Stethoscope, Settings, Soup } from 'lucide-react';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, view, setView, triggerEmergency, logout } = useStore();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const NavItem = ({ target, icon: Icon, label }: { target: ViewState, icon: any, label: string }) => (
    <button 
      onClick={() => {
        setView(target);
        setIsMobileMenuOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-medium
        ${view === target 
          ? 'bg-green-50 text-green-700 shadow-sm' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
      `}
    >
      <Icon className={`w-5 h-5 ${view === target ? 'text-green-600' : 'text-gray-400'}`} />
      {label}
    </button>
  );

  const getHeaderTitle = () => {
    switch (view) {
      case ViewState.DASHBOARD: return 'Кабинет';
      case ViewState.LESSONS: return 'Программа';
      case ViewState.DIARY: return 'Дневник симптомов';
      case ViewState.AI_CHAT: return 'ИИ Ассистент';
      case ViewState.PROFILE: return 'Профиль';
      case ViewState.DIAGNOSTICS: return 'Диагностика';
      case ViewState.ADMIN: return 'Панель Администратора';
      case ViewState.SERVICES: return 'Магазин услуг';
      case ViewState.NUTRITION: return 'ИИ Нутрициолог';
      default: return 'AllergyNet';
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 md:hidden" onClick={() => setIsMobileMenuOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-50 h-screen w-72 bg-white border-r border-gray-200 flex flex-col transition-transform duration-300 ease-in-out
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center text-white font-bold text-xl">A</div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">AllergyNet</span>
          </div>
          <button onClick={() => setIsMobileMenuOpen(false)} className="md:hidden text-gray-500">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="px-4 py-2 flex-1 space-y-1 overflow-y-auto">
          <NavItem target={ViewState.DASHBOARD} icon={Home} label="Кабинет" />
          <NavItem target={ViewState.LESSONS} icon={BookOpen} label="Уроки" />
          <NavItem target={ViewState.DIAGNOSTICS} icon={Stethoscope} label="Диагностика" />
          <NavItem target={ViewState.NUTRITION} icon={Soup} label="Питание" />
          <NavItem target={ViewState.DIARY} icon={Activity} label="Дневник" />
          <NavItem target={ViewState.AI_CHAT} icon={MessageCircle} label="ИИ Куратор" />
          <NavItem target={ViewState.PROFILE} icon={Award} label="Достижения" />
          
          {/* Admin Link Only */}
          {user.role === 'admin' && (
             <div className="pt-4 mt-4 border-t border-gray-100">
                <div className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">Управление</div>
                <NavItem target={ViewState.ADMIN} icon={Settings} label="Админка" />
             </div>
          )}
        </div>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-4 px-2">
            <img src={user.avatarUrl} alt="User" className="w-10 h-10 rounded-full border border-gray-200" />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-gray-900 truncate">{user.name}</div>
              <div className="text-xs text-gray-500 truncate">{user.role === 'admin' ? 'Администратор' : user.email}</div>
            </div>
          </div>
          <button 
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 p-2 text-sm text-gray-500 hover:bg-gray-50 rounded-lg transition-colors"
          >
            <LogOut className="w-4 h-4" /> Выйти
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="bg-white border-b border-gray-200 py-3 px-4 md:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="md:hidden text-gray-500 p-1 rounded-md hover:bg-gray-100">
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-700 hidden md:block">
              {getHeaderTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex flex-col items-end mr-4">
               <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">{user.xp} XP</span>
            </div>
            <button 
              onClick={triggerEmergency}
              className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 transition-all shadow-sm hover:shadow"
            >
              <AlertTriangle className="w-4 h-4" />
              <span className="hidden md:inline">ПОМОЩЬ ПРИ РЕЦИДИВЕ</span>
              <span className="md:hidden">SOS</span>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 md:p-8">
          <div className="max-w-5xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};
