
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
  const [activeTab, setActiveTab] = useState<'users' | 'content' | 'analytics' | 'crm' | 'orders'>('users');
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
      </div>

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
