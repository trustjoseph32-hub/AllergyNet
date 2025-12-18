
import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, Lesson, DiaryEntry, ChatMessage, Badge, ViewState, 
  DiagnosticsState, CRMStage, Product, Order, UserAccess, OrderStatus 
} from '../types';
import { PRODUCTS, ANAMNESIS_QUESTIONS, MOCK_USERS_LIST, LESSONS, MOCK_DIARY_ENTRIES, BADGES } from '../constants';

interface StoreContextType {
  user: User | null;
  usersList: User[];
  view: ViewState;
  activeLessonId: number | null;
  lessons: Lesson[];
  diaryEntries: DiaryEntry[];
  chatMessages: ChatMessage[];
  badges: Badge[];
  isAuthenticated: boolean;
  diagnostics: DiagnosticsState;
  isLoading: boolean;
  
  products: Product[];
  activeProductId: string | null;
  orders: Order[];
  userAccess: UserAccess[];
  
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  setView: (view: ViewState) => void;
  setActiveLesson: (id: number) => void;
  markBlockComplete: (lessonId: number, blockId: string) => void;
  addDiaryEntry: (entry: Omit<DiaryEntry, 'id'>) => void;
  sendChatMessage: (text: string) => void;
  triggerEmergency: () => void;
  
  viewProductDetail: (productId: string) => void;
  purchaseProduct: (productId: string) => Promise<void>;
  isLessonLocked: (lesson: Lesson) => { locked: boolean; reason: 'purchase' | 'drip' | 'none'; unlockDate?: string };
  
  updateLesson: (id: number, data: Partial<Lesson>) => void;
  toggleUserStatus: (userId: string) => void;
  viewUserDiagnostics: (userId: string) => void;
  moveUserToStage: (userId: string, stage: CRMStage) => void;
  activateUserAccess: (userId: string) => void;

  startDiagnostics: (type: string) => void;
  saveAnamnesisAnswer: (text: string, type: 'text' | 'audio') => void;
  nextAnamnesisStep: () => void;
  prevAnamnesisStep: () => void;
  submitTestAnswer: (questionIndex: number, score: number) => void;
  finishDiagnostics: () => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

const API_BASE = '/api'; 

export const AppProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [usersList, setUsersList] = useState<User[]>(MOCK_USERS_LIST);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [view, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [lessons, setLessons] = useState<Lesson[]>(LESSONS);
  const [activeLessonId, setActiveLessonId] = useState<number | null>(null);
  const [diaryEntries, setDiaryEntries] = useState<DiaryEntry[]>(MOCK_DIARY_ENTRIES);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [badges, setBadges] = useState<Badge[]>(BADGES);
  const [products] = useState<Product[]>(PRODUCTS);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [userAccess, setUserAccess] = useState<UserAccess[]>([]);

  const [diagnostics, setDiagnostics] = useState<DiagnosticsState>({
    stage: 'SELECTION',
    testType: null,
    currentAnamnesisIndex: 0,
    anamnesisAnswers: {},
    currentQuestionIndex: 0,
    answers: {},
    isComplete: false
  });

  useEffect(() => {
    const initApp = async () => {
      const storedUser = localStorage.getItem('at_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
        setIsAuthenticated(true);
      }
      setIsLoading(false);
    };
    initApp();
  }, []);

  const login = async (email: string, password: string) => {
    setIsLoading(true);
    
    // Эмуляция задержки сети
    await new Promise(resolve => setTimeout(resolve, 800));

    // Поиск в мок-данных для демо-режима
    const foundUser = MOCK_USERS_LIST.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (foundUser) {
      // В демо-режиме пускаем с любым паролем, если email совпал
      setUser(foundUser);
      setIsAuthenticated(true);
      localStorage.setItem('at_user', JSON.stringify(foundUser));
      setIsLoading(false);
      return;
    }

    // Если мок не найден, пытаемся дернуть реальный API (для продакшн среды)
    try {
      const data = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      }).then(res => res.json());

      if (data.token) {
        localStorage.setItem('at_token', data.token);
        localStorage.setItem('at_user', JSON.stringify(data.user));
        setUser(data.user);
        setIsAuthenticated(true);
      } else {
        throw new Error(data.error || 'Пользователь не найден');
      }
    } catch (e) {
      throw new Error('Неверный логин или пароль');
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));

    const newUser: User = {
      id: `u-${Date.now()}`,
      name,
      email,
      role: 'student',
      xp: 0,
      level: 1,
      streak: 0,
      avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      status: 'active',
      joinedAt: new Date().toISOString(),
      diagnosticsStatus: 'none',
      crmStage: 'lead',
      source: 'direct',
      paymentStatus: 'unpaid'
    };

    setUser(newUser);
    setIsAuthenticated(true);
    localStorage.setItem('at_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    localStorage.removeItem('at_token');
    localStorage.removeItem('at_user');
    setUser(null);
    setIsAuthenticated(false);
    setView(ViewState.DASHBOARD);
  };

  const setActiveLesson = (id: number) => {
    const lesson = lessons.find(l => l.id === id);
    if (!lesson) return;
    const lockStatus = isLessonLocked(lesson);
    if (lockStatus.locked) {
        if (lockStatus.reason === 'purchase') setView(ViewState.SERVICES);
        return;
    }
    setActiveLessonId(id);
    setView(ViewState.LESSON_DETAIL);
  };

  const markBlockComplete = (lessonId: number, blockId: string) => {
    setLessons(prev => prev.map(l => {
      if (l.id === lessonId && !l.completedBlockIds.includes(blockId)) {
        return { ...l, completedBlockIds: [...l.completedBlockIds, blockId] };
      }
      return l;
    }));
  };

  const addDiaryEntry = (entry: Omit<DiaryEntry, 'id'>) => {
    const newEntry = { ...entry, id: Date.now().toString() };
    setDiaryEntries(prev => [...prev, newEntry]);
  };

  const sendChatMessage = (text: string) => {
    const newMsg: ChatMessage = { id: Date.now().toString(), sender: 'user', text, timestamp: Date.now() };
    setChatMessages(prev => [...prev, newMsg]);
    
    // Эмуляция ответа ИИ
    setTimeout(() => {
      const aiMsg: ChatMessage = { 
        id: (Date.now() + 1).toString(), 
        sender: 'ai', 
        text: `Я проанализировал ваше сообщение: "${text}". Как ваш куратор, я рекомендую обратить внимание на уровень стресса и выполнить дыхательную практику из Урока 1.`, 
        timestamp: Date.now() 
      };
      setChatMessages(prev => [...prev, aiMsg]);
    }, 1500);
  };

  const triggerEmergency = () => {
    alert("SOS сигнал отправлен. Инструкция в чате.");
    setView(ViewState.AI_CHAT);
  };

  const viewProductDetail = (productId: string) => {
      setActiveProductId(productId);
      setView(ViewState.PRODUCT_DETAIL);
  };

  const purchaseProduct = async (productId: string) => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const product = products.find(p => p.id === productId);
    if (product) {
      const newAccess: UserAccess = {
        id: `acc-${Date.now()}`,
        userId: user?.id || 'guest',
        productId: product.id,
        productType: product.type,
        startDate: new Date().toISOString(),
        status: 'active'
      };
      setUserAccess(prev => [...prev, newAccess]);
      alert(`Доступ к "${product.title}" успешно активирован!`);
    }
    setIsLoading(false);
  };

  const isLessonLocked = (lesson: Lesson) => {
      if (lesson.blockId === 0) return { locked: false, reason: 'none' };
      if (!user) return { locked: true, reason: 'purchase' };
      // В админ-режиме все открыто
      if (user.role === 'admin') return { locked: false, reason: 'none' };
      
      const hasAccess = userAccess.some(a => a.productId === lesson.requiredProductId || a.productType === 'therapy_block');
      if (!hasAccess) return { locked: true, reason: 'purchase' };
      return { locked: false, reason: 'none' };
  };

  const updateLesson = (id: number, data: Partial<Lesson>) => {
    setLessons(prev => prev.map(l => l.id === id ? { ...l, ...data } : l));
  };

  const toggleUserStatus = (userId: string) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, status: u.status === 'active' ? 'banned' : 'active' } : u));
  };

  const moveUserToStage = (userId: string, stage: CRMStage) => {
    setUsersList(prev => prev.map(u => u.id === userId ? { ...u, crmStage: stage } : u));
  };

  const activateUserAccess = (userId: string) => {
    // Logic for admin to manually activate
  };

  const startDiagnostics = (type: string) => setDiagnostics({ ...diagnostics, stage: 'ANAMNESIS', testType: type });
  const saveAnamnesisAnswer = (text: string, type: 'text' | 'audio') => {
      setDiagnostics(prev => ({
          ...prev,
          anamnesisAnswers: { ...prev.anamnesisAnswers, [prev.currentAnamnesisIndex]: { text, type } }
      }));
  };
  const nextAnamnesisStep = () => {
      setDiagnostics(prev => {
          const nextIdx = prev.currentAnamnesisIndex + 1;
          if (nextIdx >= ANAMNESIS_QUESTIONS.length) return { ...prev, stage: 'TEST' };
          return { ...prev, currentAnamnesisIndex: nextIdx };
      });
  };
  const prevAnamnesisStep = () => setDiagnostics(prev => ({ ...prev, currentAnamnesisIndex: Math.max(0, prev.currentAnamnesisIndex - 1) }));
  const submitTestAnswer = (questionIndex: number, score: number) => {
      setDiagnostics(prev => ({ ...prev, answers: { ...prev.answers, [questionIndex]: score }, currentQuestionIndex: questionIndex + 1 }));
  };
  const finishDiagnostics = () => {
      setIsLoading(true);
      setTimeout(() => {
        setDiagnostics(prev => ({ ...prev, stage: 'RESULTS', isComplete: true }));
        setIsLoading(false);
      }, 2000);
  };

  return (
    <StoreContext.Provider value={{
        user, usersList, view, activeLessonId, lessons, diaryEntries, chatMessages, badges, isAuthenticated, diagnostics, isLoading,
        products, activeProductId, orders, userAccess,
        login, register, logout, setView, setActiveLesson, markBlockComplete, addDiaryEntry, sendChatMessage, triggerEmergency,
        purchaseProduct, viewProductDetail, isLessonLocked,
        updateLesson, toggleUserStatus, viewUserDiagnostics: () => {}, moveUserToStage, activateUserAccess,
        startDiagnostics, saveAnamnesisAnswer, nextAnamnesisStep, prevAnamnesisStep, submitTestAnswer, finishDiagnostics
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
    const context = useContext(StoreContext);
    if (!context) throw new Error("useStore must be used within AppProvider");
    return context;
};
