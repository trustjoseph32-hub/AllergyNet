
import React, { useState } from 'react';
import { useStore } from '../services/store';
import { Button } from '../components/Button';
import { 
  Users, FileText, Lock, Unlock, Search, Trash2, Video, 
  Server, Code, Terminal, Database, Github, RefreshCw, 
  ChevronRight, Copy, Check, Filter, ShoppingCart, Stethoscope 
} from 'lucide-react';
import { LessonBlock, BlockType, CRMStage } from '../types';

export const Admin: React.FC = () => {
  const { usersList, lessons, updateLesson, toggleUserStatus, viewUserDiagnostics, moveUserToStage } = useStore();
  const [activeTab, setActiveTab] = useState<'users' | 'content' | 'analytics' | 'crm' | 'orders' | 'deployment'>('users');
  const [userSearch, setUserSearch] = useState('');
  const [copied, setCopied] = useState<string | null>(null);

  // --- Handlers ---
  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const filteredUsers = usersList.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) || 
    u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const stages: {id: CRMStage, label: string, color: string}[] = [
    { id: 'lead', label: 'Лиды (Бот)', color: 'bg-gray-100 border-gray-200' },
    { id: 'diagnostics', label: 'Диагностика', color: 'bg-blue-50 border-blue-200' },
    { id: 'pre_sale', label: 'Пре-сейл', color: 'bg-yellow-50 border-yellow-200' },
    { id: 'student', label: 'Студенты (Купили)', color: 'bg-green-50 border-green-200' }
  ];

  return (
    <div className="animate-fade-in space-y-6 pb-20">
      {/* Tab Navigation */}
      <div className="bg-white p-1 rounded-xl inline-flex shadow-sm border border-gray-200 overflow-x-auto w-full md:w-auto no-scrollbar">
        <button onClick={() => setActiveTab('users')} className={`px-4 md:px-6 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'users' ? 'bg-green-600 text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Users className="w-4 h-4 inline mr-2" /> Пользователи
        </button>
        <button onClick={() => setActiveTab('crm')} className={`px-4 md:px-6 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'crm' ? 'bg-green-600 text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Filter className="w-4 h-4 inline mr-2" /> CRM
        </button>
        <button onClick={() => setActiveTab('deployment')} className={`px-4 md:px-6 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap ${activeTab === 'deployment' ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-gray-50'}`}>
          <Server className="w-4 h-4 inline mr-2" /> Деплой & Git
        </button>
      </div>

      {/* --- DEPLOYMENT & GIT TAB --- */}
      {activeTab === 'deployment' && (
        <div className="space-y-6 animate-fade-in">
          {/* Header */}
          <div className="bg-indigo-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <Github className="w-8 h-8 text-indigo-300" />
                <h2 className="text-2xl font-bold">Синхронизация с GitHub</h2>
              </div>
              <p className="text-indigo-200 max-w-2xl mb-6">Следуйте этим шагам, чтобы перенести код из репозитория на ваш сервер и запустить платформу.</p>
              <div className="flex gap-3">
                <div className="bg-indigo-800/50 px-4 py-2 rounded-lg border border-indigo-700 flex items-center gap-2">
                   <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                   <span className="text-xs font-mono">Status: Ready for Sync</span>
                </div>
              </div>
            </div>
            <Code className="absolute top-4 right-4 w-32 h-32 text-white/5" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Step 1: Git Push */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Шаг 1: На GitHub</span>
                <Github className="w-4 h-4 text-gray-400" />
              </div>
              <div className="p-6 flex-1 space-y-4">
                <p className="text-sm text-gray-600">Загрузите ваш локальный код в репозиторий:</p>
                <div className="bg-gray-900 rounded-xl p-4 font-mono text-[11px] text-indigo-300 space-y-2 relative group">
                  <button 
                    onClick={() => copyToClipboard('git remote add origin https://github.com/USER/REPO.git\ngit push -u origin main', 'git-push')}
                    className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors"
                  >
                    {copied === 'git-push' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <div className="text-indigo-500"># Добавить удаленный репозиторий</div>
                  <div>git remote add origin ...</div>
                  <div className="text-indigo-500"># Отправить код</div>
                  <div>git push -u origin main</div>
                </div>
              </div>
            </div>

            {/* Step 2: VPS Clone */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Шаг 2: На Сервере</span>
                <Terminal className="w-4 h-4 text-gray-400" />
              </div>
              <div className="p-6 flex-1 space-y-4">
                <p className="text-sm text-gray-600">Подключитесь по SSH и склонируйте код:</p>
                <div className="bg-gray-900 rounded-xl p-4 font-mono text-[11px] text-indigo-300 space-y-2 relative group">
                  <button 
                    onClick={() => copyToClipboard('ssh root@YOUR_IP\ngit clone https://github.com/USER/REPO.git\ncd REPO', 'vps-clone')}
                    className="absolute top-2 right-2 text-gray-500 hover:text-white transition-colors"
                  >
                    {copied === 'vps-clone' ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                  <div className="text-indigo-500"># Зайти на сервер</div>
                  <div>ssh root@123.45.67.89</div>
                  <div className="text-indigo-500"># Скачать платформу</div>
                  <div>git clone ...</div>
                </div>
              </div>
            </div>

            {/* Step 3: Run Gemini CLI */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col">
              <div className="p-4 bg-gray-50 border-b border-gray-100 flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Шаг 3: Автоматизация</span>
                <RefreshCw className="w-4 h-4 text-gray-400" />
              </div>
              <div className="p-6 flex-1 space-y-4">
                <p className="text-sm text-gray-600">Запустите магию через Gemini CLI:</p>
                <div className="bg-indigo-600 rounded-xl p-4 text-white text-xs space-y-2 relative group italic">
                   "Эй Gemini, я скачал код из гита. Настрой Docker, пропиши конфиги Nginx и запусти проект в продакшн."
                </div>
                <Button className="w-full bg-indigo-700 hover:bg-indigo-800" onClick={() => window.open('https://github.com/settings/tokens')}>
                  Настроить GitHub Webhook
                </Button>
              </div>
            </div>
          </div>

          {/* Infrastructure Specs */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-500" /> Параметры окружения (.env)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               {['DATABASE_URL', 'JWT_SECRET', 'PRODAMUS_KEY', 'PORT'].map(env => (
                 <div key={env} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                    <div className="text-[10px] text-gray-400 uppercase font-bold mb-1">{env}</div>
                    <div className="text-xs font-mono text-gray-600">********</div>
                 </div>
               ))}
            </div>
          </div>
        </div>
      )}

      {/* --- USERS TAB --- */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-fade-in">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center">
             <h2 className="text-lg font-bold text-gray-900">Управление учениками ({filteredUsers.length})</h2>
             <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Поиск по имени или email..."
                  value={userSearch}
                  onChange={(e) => setUserSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:ring-green-500 focus:border-green-500"
                />
             </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 font-medium">
                <tr>
                  <th className="px-6 py-3">Пользователь</th>
                  <th className="px-6 py-3">Роль</th>
                  <th className="px-6 py-3">Диагностика</th>
                  <th className="px-6 py-3">Статус</th>
                  <th className="px-6 py-3">Действия</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredUsers.map(u => (
                  <tr key={u.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 flex items-center gap-3">
                      <img src={u.avatarUrl} className="w-8 h-8 rounded-full" alt="" />
                      <div>
                        <div className="font-medium text-gray-900">{u.name}</div>
                        <div className="text-gray-500 text-xs">{u.email}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${u.role === 'admin' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {u.diagnosticsStatus === 'completed' ? (
                        <button className="text-blue-600 hover:text-blue-800 font-medium text-xs">Открыть</button>
                      ) : <span className="text-gray-400 text-xs">-</span>}
                    </td>
                    <td className="px-6 py-4">
                      {u.status === 'active' 
                        ? <span className="text-green-600 flex items-center gap-1 text-xs">Активен</span>
                        : <span className="text-red-600 flex items-center gap-1 text-xs">Заблокирован</span>
                      }
                    </td>
                    <td className="px-6 py-4">
                      <button onClick={() => toggleUserStatus(u.id)} className="p-2 hover:bg-gray-100 rounded-lg">
                        {u.status === 'active' ? <Lock className="w-4 h-4 text-red-500" /> : <Unlock className="w-4 h-4 text-green-500" />}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* CRM Tab (Simplified) */}
      {activeTab === 'crm' && (
         <div className="grid grid-cols-1 md:grid-cols-4 gap-4 animate-fade-in">
            {stages.map(stage => (
              <div key={stage.id} className={`rounded-xl border ${stage.color} p-4 h-[500px] flex flex-col`}>
                <h3 className="font-bold text-gray-800 text-xs uppercase mb-4">{stage.label}</h3>
                <div className="flex-1 overflow-y-auto space-y-2">
                  {usersList.filter(u => u.crmStage === stage.id).map(u => (
                    <div key={u.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 text-xs">
                       <div className="font-bold">{u.name}</div>
                       <div className="text-gray-400">{u.source}</div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
         </div>
      )}
    </div>
  );
};
