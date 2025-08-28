import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { User, PersonalityType } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  onboardingStep: 'exam-selection' | 'personality-assessment' | 'completed';
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  onboardingStep: 'exam-selection',
};

// Async thunks
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async (credentials: { email: string; password: string }) => {
    // TODO: Implement actual login logic with Supabase
    return new Promise<User>((resolve) => {
      setTimeout(() => {
        resolve({
          id: '1',
          email: credentials.email,
          name: 'Test User',
          examType: 'TYT',
          personalityType: 'analytical',
          subscriptionPlan: {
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
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }, 1000);
    });
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData: {
    firstName: string;
    lastName: string;
    email: string;
    password: string;
  }) => {
    // TODO: Implement actual registration logic with Supabase
    return new Promise<User>((resolve) => {
      setTimeout(() => {
        resolve({
          id: '1',
          email: userData.email,
          name: `${userData.firstName} ${userData.lastName}`,
          examType: 'TYT', // Default exam type
          personalityType: 'analytical',
          subscriptionPlan: {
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
          createdAt: new Date(),
          updatedAt: new Date(),
        });
      }, 1000);
    });
  }
);

export const updatePersonalityType = createAsyncThunk(
  'auth/updatePersonalityType',
  async (personalityType: PersonalityType) => {
    // TODO: Implement actual update logic with Supabase
    return new Promise<PersonalityType>((resolve) => {
      setTimeout(() => resolve(personalityType), 500);
    });
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setOnboardingStep: (state, action: PayloadAction<AuthState['onboardingStep']>) => {
      state.onboardingStep = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.onboardingStep = 'exam-selection';
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.onboardingStep = 'completed';
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Giriş yapılamadı';
      })
      // Register
      .addCase(registerUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.onboardingStep = 'personality-assessment';
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Kayıt oluşturulamadı';
      })
      // Update Personality Type
      .addCase(updatePersonalityType.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updatePersonalityType.fulfilled, (state, action) => {
        state.isLoading = false;
        if (state.user) {
          state.user.personalityType = action.payload;
        }
        state.onboardingStep = 'completed';
      })
      .addCase(updatePersonalityType.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Kişilik tipi güncellenemedi';
      });
  },
});

export const { setOnboardingStep, logout, clearError } = authSlice.actions;
export default authSlice.reducer; 