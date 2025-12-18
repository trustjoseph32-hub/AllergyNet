
import React, { useState } from 'react';
import { useStore } from '../services/store';
import { Button } from '../components/Button';
import { Calendar, Plus, Activity } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';

export const Diary: React.FC = () => {
  const { diaryEntries, addDiaryEntry } = useStore();
  const [isAdding, setIsAdding] = useState(false);
  
  // Form State
  const [symptomLevel, setSymptomLevel] = useState(5);
  const [emotionLevel, setEmotionLevel] = useState(5);
  const [triggers, setTriggers] = useState('');
  const [emotions, setEmotions] = useState('');
  const [notes, setNotes] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addDiaryEntry({
      date: new Date().toISOString().split('T')[0],
      symptomLevel: symptomLevel,
      emotionLevel: emotionLevel,
      triggers,
      emotions,
      notes
    });
    setIsAdding(false);
    // Reset
    setSymptomLevel(5);
    setEmotionLevel(5);
    setTriggers('');
    setEmotions('');
    setNotes('');
  };

  // Chart Data
  const chartData = diaryEntries.slice(-14).map(e => ({
    date: e.date.slice(5), // remove year for compactness
    level: e.symptomLevel,
    emotion: e.emotionLevel
  }));

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Дневник симптомов</h1>
        <Button onClick={() => setIsAdding(!isAdding)}>
          {isAdding ? 'Отмена' : <><Plus className="w-4 h-4 mr-2" /> Новая запись</>}
        </Button>
      </div>

      {isAdding && (
        <div className="bg-white rounded-2xl p-6 shadow-md border border-green-100 mb-6">
          <h2 className="text-lg font-semibold mb-4">Записать состояние на сегодня</h2>
          <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
            
            {/* Symptom Slider */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Интенсивность симптомов (0-10)</label>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">Нет</span>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={symptomLevel} 
                  onChange={(e) => setSymptomLevel(Number(e.target.value))} 
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
                />
                <span className="text-sm text-gray-400">Макс</span>
                <span className={`w-10 text-center text-xl font-bold ${symptomLevel > 7 ? 'text-red-500' : symptomLevel > 3 ? 'text-yellow-500' : 'text-green-500'}`}>
                  {symptomLevel}
                </span>
              </div>
            </div>

            {/* Emotion Slider */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Эмоциональное напряжение (0-10)</label>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">Спокоен</span>
                <input 
                  type="range" 
                  min="0" 
                  max="10" 
                  value={emotionLevel} 
                  onChange={(e) => setEmotionLevel(Number(e.target.value))} 
                  className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <span className="text-sm text-gray-400">Стресс</span>
                <span className={`w-10 text-center text-xl font-bold ${emotionLevel > 7 ? 'text-red-500' : emotionLevel > 3 ? 'text-yellow-500' : 'text-blue-500'}`}>
                  {emotionLevel}
                </span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Триггеры</label>
                <input 
                  type="text" 
                  value={triggers}
                  onChange={(e) => setTriggers(e.target.value)}
                  placeholder="напр., Молочные продукты, Пыль, Стресс"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-green-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Эмоции (текстом)</label>
                <input 
                  type="text" 
                  value={emotions}
                  onChange={(e) => setEmotions(e.target.value)}
                  placeholder="напр., Тревога, Гнев, Спокойствие"
                  className="w-full p-2 rounded-lg border border-gray-300 focus:ring-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Заметки</label>
              <textarea 
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={3}
                placeholder="Контекст того, что произошло..."
                className="w-full p-2 rounded-lg border border-gray-300 focus:ring-green-500"
              />
            </div>

            <div className="flex justify-end">
              <Button type="submit">Сохранить запись</Button>
            </div>
          </form>
        </div>
      )}

      {/* Correlation Chart */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-80">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wide mb-4">Динамика: Симптомы vs Эмоции (14 дней)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={chartData}>
             <CartesianGrid strokeDasharray="3 3" vertical={false} />
             <XAxis dataKey="date" tick={{fontSize: 12}} />
             <YAxis domain={[0, 10]} tickCount={11} />
             <Tooltip cursor={{fill: '#f0fdf4'}} />
             <Legend />
             <Line name="Симптомы" type="monotone" dataKey="level" stroke="#16a34a" strokeWidth={3} dot={{r: 4}} />
             <Line name="Эмоции" type="monotone" dataKey="emotion" stroke="#3b82f6" strokeWidth={2} dot={{r: 3}} strokeDasharray="5 5" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* History List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-gray-500" />
          <h3 className="font-semibold text-gray-700">Недавние записи</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {[...diaryEntries].reverse().map((entry) => (
            <div key={entry.id} className="p-6 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{new Date(entry.date).toLocaleDateString('ru-RU', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                  <div className="mt-1 text-sm text-gray-600">
                    <span className="font-medium">Триггер:</span> {entry.triggers} • <span className="font-medium">Эмоция:</span> {entry.emotions}
                  </div>
                  {entry.notes && <p className="mt-2 text-sm text-gray-500 italic">"{entry.notes}"</p>}
                </div>
                <div className="flex gap-2">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-gray-400 uppercase">Симптом</span>
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-1
                      ${entry.symptomLevel < 4 ? 'bg-green-100 text-green-700' : entry.symptomLevel < 7 ? 'bg-yellow-100 text-yellow-700' : 'bg-red-100 text-red-700'}
                    `}>
                      {entry.symptomLevel}
                    </div>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] text-gray-400 uppercase">Эмоция</span>
                    <div className={`
                      w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mb-1
                      ${entry.emotionLevel < 4 ? 'bg-blue-50 text-blue-700' : entry.emotionLevel < 7 ? 'bg-blue-100 text-blue-800' : 'bg-blue-200 text-blue-900'}
                    `}>
                      {entry.emotionLevel}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};