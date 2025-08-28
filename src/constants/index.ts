// App Constants
export const APP_NAME = 'CoachTale';
export const APP_VERSION = '1.0.0';

// API Constants
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'https://api.coachtale.com';
export const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// AI Service Constants
export const OPENAI_API_KEY = process.env.EXPO_PUBLIC_OPENAI_API_KEY || '';
export const MISTRAL_API_KEY = process.env.EXPO_PUBLIC_MISTRAL_API_KEY || '';

// Payment Constants
export const STRIPE_PUBLISHABLE_KEY = process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY || '';

// Firebase Constants
export const FIREBASE_CONFIG = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.EXPO_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.EXPO_PUBLIC_FIREBASE_APP_ID || '',
};

// Subscription Plans
export const SUBSCRIPTION_PLANS = {
  free: {
    id: 'free',
    name: 'Ücretsiz',
    price: 0,
    features: {
      chatLimit: 10,
      studyPlanRevisions: 2,
      questionAnalysis: 5,
      testAnalysis: false,
      ocrLimit: 3,
    },
  },
  standard: {
    id: 'standard',
    name: 'Standart',
    price: 49.99,
    features: {
      chatLimit: 100,
      studyPlanRevisions: 10,
      questionAnalysis: 50,
      testAnalysis: true,
      ocrLimit: 20,
    },
  },
  premium: {
    id: 'premium',
    name: 'Premium',
    price: 99.99,
    features: {
      chatLimit: 'unlimited',
      studyPlanRevisions: 'unlimited',
      questionAnalysis: 'unlimited',
      testAnalysis: true,
      ocrLimit: 'unlimited',
    },
  },
} as const;

// Exam Types
export const EXAM_TYPES = {
  TYT: {
    name: 'TYT (Temel Yeterlilik Testi)',
    description: 'Üniversite sınavının ilk aşaması',
    subjects: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilimler'],
  },
  AYT: {
    name: 'AYT (Alan Yeterlilik Testi)',
    description: 'Üniversite sınavının ikinci aşaması',
    subjects: ['Türk Dili ve Edebiyatı', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilimler'],
  },
  YDS: {
    name: 'YDS (Yabancı Dil Sınavı)',
    description: 'Yabancı dil yeterlilik sınavı',
    subjects: ['İngilizce', 'Almanca', 'Fransızca', 'Arapça'],
  },
  LGS: {
    name: 'LGS (Liselere Giriş Sınavı)',
    description: 'Lise giriş sınavı',
    subjects: ['Türkçe', 'Matematik', 'Fen Bilimleri', 'Sosyal Bilimler', 'İngilizce'],
  },
} as const;

// Personality Types
export const PERSONALITY_TYPES = {
  analytical: {
    name: 'Analitik',
    description: 'Mantıksal düşünme ve analiz odaklı',
    studyStyle: 'Detaylı not alma ve sistematik çalışma',
    strengths: ['Mantık', 'Analiz', 'Sistem'],
    weaknesses: ['Yaratıcılık', 'Sosyal'],
  },
  creative: {
    name: 'Yaratıcı',
    description: 'Hayal gücü ve yenilikçi düşünme odaklı',
    studyStyle: 'Görsel öğrenme ve yaratıcı not alma',
    strengths: ['Hayal gücü', 'Yaratıcılık', 'Esneklik'],
    weaknesses: ['Detay', 'Sistem'],
  },
  practical: {
    name: 'Pratik',
    description: 'Uygulama ve sonuç odaklı',
    studyStyle: 'Pratik örnekler ve uygulamalar',
    strengths: ['Uygulama', 'Sonuç', 'Verimlilik'],
    weaknesses: ['Teori', 'Detay'],
  },
  social: {
    name: 'Sosyal',
    description: 'İletişim ve işbirliği odaklı',
    studyStyle: 'Grup çalışması ve tartışma',
    strengths: ['İletişim', 'İşbirliği', 'Motivasyon'],
    weaknesses: ['Bireysel çalışma', 'Odaklanma'],
  },
} as const;

// Subjects
export const SUBJECTS = {
  turkce: {
    name: 'Türkçe',
    topics: [
      'Dil Bilgisi',
      'Anlam Bilgisi',
      'Paragraf',
      'Yazım Kuralları',
      'Noktalama',
      'Edebiyat',
    ],
  },
  matematik: {
    name: 'Matematik',
    topics: [
      'Temel Matematik',
      'Cebir',
      'Geometri',
      'Trigonometri',
      'Analiz',
      'İstatistik',
    ],
  },
  fen: {
    name: 'Fen Bilimleri',
    topics: [
      'Fizik',
      'Kimya',
      'Biyoloji',
      'Astronomi',
      'Jeoloji',
      'Çevre Bilimi',
    ],
  },
  sosyal: {
    name: 'Sosyal Bilimler',
    topics: [
      'Tarih',
      'Coğrafya',
      'Felsefe',
      'Psikoloji',
      'Sosyoloji',
      'Ekonomi',
    ],
  },
  ingilizce: {
    name: 'İngilizce',
    topics: [
      'Grammar',
      'Vocabulary',
      'Reading',
      'Writing',
      'Listening',
      'Speaking',
    ],
  },
} as const;

// Colors
export const COLORS = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },
  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },
} as const;

// Spacing
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

// Border Radius
export const BORDER_RADIUS = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  xxl: 24,
  full: 9999,
} as const;

// Font Sizes
export const FONT_SIZES = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  xxxl: 32,
} as const;

// Font Weights
export const FONT_WEIGHTS = {
  normal: '400',
  medium: '500',
  semibold: '600',
  bold: '700',
} as const;

// Animation Durations
export const ANIMATION_DURATIONS = {
  fast: 150,
  normal: 300,
  slow: 500,
} as const;

// Storage Keys
export const STORAGE_KEYS = {
  USER_TOKEN: 'user_token',
  USER_DATA: 'user_data',
  THEME: 'theme',
  LANGUAGE: 'language',
  ONBOARDING_COMPLETED: 'onboarding_completed',
  SUBSCRIPTION_DATA: 'subscription_data',
} as const;

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'İnternet bağlantısı hatası',
  AUTH_ERROR: 'Kimlik doğrulama hatası',
  PERMISSION_ERROR: 'Yetki hatası',
  VALIDATION_ERROR: 'Doğrulama hatası',
  UNKNOWN_ERROR: 'Bilinmeyen hata',
} as const;

// Success Messages
export const SUCCESS_MESSAGES = {
  LOGIN_SUCCESS: 'Başarıyla giriş yapıldı',
  REGISTER_SUCCESS: 'Hesap başarıyla oluşturuldu',
  UPDATE_SUCCESS: 'Güncelleme başarılı',
  DELETE_SUCCESS: 'Silme başarılı',
} as const; 