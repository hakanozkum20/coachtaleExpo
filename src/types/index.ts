// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  examType: ExamType;
  personalityType: PersonalityType;
  subscriptionPlan: SubscriptionPlan;
  createdAt: Date;
  updatedAt: Date;
}

export type ExamType = 'TYT' | 'AYT' | 'YDS' | 'LGS';

export type PersonalityType = 'analytical' | 'creative' | 'practical' | 'social';

// Subscription Types
export interface SubscriptionPlan {
  id: 'free' | 'standard' | 'premium';
  name: string;
  price: number;
  features: {
    chatLimit: number | 'unlimited';
    studyPlanRevisions: number | 'unlimited';
    questionAnalysis: number | 'unlimited';
    testAnalysis: boolean;
    ocrLimit: number | 'unlimited';
  };
}

// Study Plan Types
export interface StudyPlan {
  id: string;
  userId: string;
  weekNumber: number;
  subjects: Subject[];
  goals: Goal[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Subject {
  id: string;
  name: string;
  topics: Topic[];
  progress: number; // 0-100
}

export interface Topic {
  id: string;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  progress: number; // 0-100
  questionsCount: number;
}

export interface Goal {
  id: string;
  description: string;
  targetDate: Date;
  completed: boolean;
}

// Question Analysis Types
export interface QuestionAnalysis {
  id: string;
  userId: string;
  questionText: string;
  subject: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
  userAnswer?: string;
  correctAnswer: string;
  explanation: string;
  aiInsights: AIInsight[];
  createdAt: Date;
}

export interface AIInsight {
  type: 'concept' | 'strategy' | 'mistake' | 'improvement';
  content: string;
  confidence: number; // 0-1
}

// Chat Types
export interface ChatMessage {
  id: string;
  userId: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  context?: {
    subject?: string;
    topic?: string;
    questionId?: string;
  };
}

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  Main: undefined;
  QuestionAnalysis: { questionId?: string };
  TestAnalysis: { testId?: string };
  ExamAnalysis: { examId?: string };
  Profile: { userId: string };
  Settings: undefined;
  Subscription: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Study: undefined;
  Analysis: undefined;
  Chat: undefined;
  Profile: undefined;
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Theme Types
export type Theme = 'light' | 'dark' | 'system';

export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  textSecondary: string;
  border: string;
  success: string;
  warning: string;
  error: string;
}

// OCR Types
export interface OCRResult {
  id: string;
  userId: string;
  imageUrl: string;
  extractedText: string;
  confidence: number;
  processingTime: number;
  createdAt: Date;
}

// Pomodoro Types
export interface PomodoroSession {
  id: string;
  userId: string;
  duration: number; // minutes
  breakDuration: number; // minutes
  subject?: string;
  topic?: string;
  completed: boolean;
  startTime: Date;
  endTime?: Date;
}

// Badge Types
export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  criteria: BadgeCriteria;
  unlocked: boolean;
  unlockedAt?: Date;
}

export interface BadgeCriteria {
  type: 'questions' | 'studyTime' | 'streak' | 'accuracy';
  value: number;
  subject?: string;
}

// Competition Types
export interface Competition {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  participants: CompetitionParticipant[];
  leaderboard: LeaderboardEntry[];
}

export interface CompetitionParticipant {
  userId: string;
  score: number;
  rank: number;
  joinedAt: Date;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  name: string;
  score: number;
  avatar?: string;
} 