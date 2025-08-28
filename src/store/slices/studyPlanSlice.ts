import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { StudyPlan, Subject, Topic } from '@/types';

interface StudyPlanState {
  currentPlan: StudyPlan | null;
  subjects: Subject[];
  isLoading: boolean;
  error: string | null;
}

const initialState: StudyPlanState = {
  currentPlan: null,
  subjects: [],
  isLoading: false,
  error: null,
};

const studyPlanSlice = createSlice({
  name: 'studyPlan',
  initialState,
  reducers: {
    setStudyPlan: (state, action: PayloadAction<StudyPlan>) => {
      state.currentPlan = action.payload;
    },
    setSubjects: (state, action: PayloadAction<Subject[]>) => {
      state.subjects = action.payload;
    },
    updateSubjectProgress: (state, action: PayloadAction<{ subjectId: string; progress: number }>) => {
      const subject = state.subjects.find(s => s.id === action.payload.subjectId);
      if (subject) {
        subject.progress = action.payload.progress;
      }
    },
    updateTopicProgress: (state, action: PayloadAction<{ subjectId: string; topicId: string; progress: number }>) => {
      const subject = state.subjects.find(s => s.id === action.payload.subjectId);
      if (subject) {
        const topic = subject.topics.find(t => t.id === action.payload.topicId);
        if (topic) {
          topic.progress = action.payload.progress;
        }
      }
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

export const {
  setStudyPlan,
  setSubjects,
  updateSubjectProgress,
  updateTopicProgress,
  setLoading,
  setError,
  clearError,
} = studyPlanSlice.actions;

export default studyPlanSlice.reducer; 