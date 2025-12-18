import React from 'react';
import { useStore } from '../services/store';
import { ViewState } from '../types';
import { Button } from '../components/Button';
import { LessonCard } from '../components/LessonCard';
import { ArrowLeft, CheckCircle, Play, FileText, Stethoscope } from 'lucide-react';
import { MarkdownContent } from '../components/MarkdownContent'; // Assuming this exists or using simple render

export const LessonView: React.FC = () => {
  const { view, lessons, activeLessonId, setView, setActiveLesson, markBlockComplete, user } = useStore();

  // If in list mode
  if (view === ViewState.LESSONS) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
           <h1 className="text-2xl font-bold text-gray-900">Программа курса</h1>
           <span className="text-sm text-gray-500">{lessons.filter(l => l.isCompleted).length} / {lessons.length} завершено</span>
        </div>
        
        <div className="grid gap-4">
          {lessons.map(lesson => (
            <LessonCard 
              key={lesson.id} 
              lesson={lesson} 
              onClick={() => setActiveLesson(lesson.id)} 
            />
          ))}
        </div>
      </div>
    );
  }

  // If in detail mode
  const lesson = lessons.find(l => l.id === activeLessonId);
  if (!lesson) return <div>Урок не найден</div>;

  const handleMarkComplete = (blockId: string) => {
    markBlockComplete(lesson.id, blockId);
  };

  // Helper for Markdown (simplified if component missing in context)
  const renderMarkdown = (text: string) => {
      return text.split('\n').map((line, i) => (
          <React.Fragment key={i}>
              {line}<br/>
          </React.Fragment>
      ));
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in pb-20">
      <button 
        onClick={() => setView(ViewState.LESSONS)}
        className="mb-4 flex items-center gap-2 text-sm text-gray-500 hover:text-green-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Назад к списку
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">{lesson.title}</h1>
        <p className="text-gray-600">{lesson.description}</p>
      </div>

      <div className="space-y-8">
        {lesson.blocks.map((block, index) => {
          const isCompleted = lesson.completedBlockIds.includes(block.id);
          // Check specifically for the Diagnostic Profile block
          const isDiagnosticsBlock = block.id === 'l0-b3' || block.title.includes('Диагностический Профиль');

          return (
            <div key={block.id} className={`bg-white rounded-2xl shadow-sm border ${isCompleted ? 'border-green-200' : 'border-gray-200'} overflow-hidden transition-all duration-500`}>
              {/* Block Header */}
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'}`}>
                    {index + 1}
                  </div>
                  <span className="font-semibold text-gray-700">{block.title}</span>
                </div>
                {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
              </div>

              {/* Block Content */}
              <div className="p-6">
                {block.type === 'video' && block.mediaUrl && (
                  <div className="mb-6 rounded-xl overflow-hidden bg-black aspect-video relative group">
                     <img src={block.coverUrl} className="w-full h-full object-cover opacity-80" alt="Video cover" />
                     <div className="absolute inset-0 flex items-center justify-center">
                       <button className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                         <Play className="w-6 h-6 text-white fill-current ml-1" />
                       </button>
                     </div>
                  </div>
                )}
                
                <div className="prose prose-green max-w-none text-gray-700 mb-6 whitespace-pre-wrap">
                  {block.content}
                </div>

                {/* Assignment / Interaction Area (Standard) - HIDDEN for Diagnostics Block */}
                {block.hasAssignment && !isDiagnosticsBlock && (
                  <div className="bg-green-50 rounded-xl p-5 border border-green-100 mb-4">
                    <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
                      <FileText className="w-4 h-4" /> Задание
                    </h4>
                    <p className="text-sm text-green-700 mb-3 whitespace-pre-wrap">{block.assignmentDescription}</p>
                    <textarea 
                      className="w-full p-3 rounded-lg border border-green-200 focus:ring-2 focus:ring-green-500 outline-none text-sm"
                      rows={3}
                      placeholder="Ваш ответ..."
                      defaultValue={block.userAnswer}
                    />
                  </div>
                )}

                {/* Special Diagnostics Render - Always show button */}
                {isDiagnosticsBlock && (
                  <div className="mt-6 flex justify-center">
                    <Button 
                      onClick={() => {
                        setView(ViewState.DIAGNOSTICS);
                        // Only mark as complete in context of this block view, real completion is tracked in diagnostics
                        if (!isCompleted) handleMarkComplete(block.id); 
                      }}
                      className="bg-green-600 hover:bg-green-700 w-full md:w-auto shadow-lg shadow-green-500/30 transition-transform hover:-translate-y-0.5 py-3 px-8 text-lg"
                    >
                      Заполнить профиль
                    </Button>
                  </div>
                )}

                {/* Completion Button (Hidden for Diagnostics as button handles it) */}
                {!isCompleted && !isDiagnosticsBlock && (
                  <Button 
                    variant="outline" 
                    className="w-full mt-2"
                    onClick={() => handleMarkComplete(block.id)}
                  >
                    Отметить как пройденное
                  </Button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};