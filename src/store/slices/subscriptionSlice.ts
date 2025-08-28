import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SubscriptionPlan } from '@/types';

interface SubscriptionState {
  currentPlan: SubscriptionPlan;
  isLoading: boolean;
  error: string | null;
}

const initialState: SubscriptionState = {
  currentPlan: {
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
  isLoading: false,
  error: null,
};

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState,
  reducers: {
    setSubscriptionPlan: (state, action: PayloadAction<SubscriptionPlan>) => {
      state.currentPlan = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { setSubscriptionPlan, setLoading, setError, clearError } = subscriptionSlice.actions;
export default subscriptionSlice.reducer; 