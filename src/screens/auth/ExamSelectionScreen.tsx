import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { AppDispatch } from '@/store';
import { setOnboardingStep } from '@/store/slices/authSlice';
import { Button, Card } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { AuthStackParamList } from '@/navigation/AuthNavigator';
import { EXAM_TYPES, SPACING, FONT_SIZES, FONT_WEIGHTS } from '@/constants';
import { ExamType } from '@/types';

type ExamSelectionScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'ExamSelection'>;

export const ExamSelectionScreen: React.FC = () => {
  const navigation = useNavigation<ExamSelectionScreenNavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const { colors } = useTheme();
  const [selectedExam, setSelectedExam] = useState<ExamType | null>(null);

  const handleExamSelection = (examType: ExamType) => {
    setSelectedExam(examType);
  };

  const handleContinue = () => {
    if (selectedExam) {
      // TODO: Update user's exam type in store
      dispatch(setOnboardingStep('personality-assessment'));
    }
  };

  const examTypes = Object.entries(EXAM_TYPES);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Hangi Sınava Hazırlanıyorsunuz?
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Size özel çalışma planı oluşturmak için sınav türünü seçin
        </Text>
      </View>

      <View style={styles.examGrid}>
        {examTypes.map(([key, exam]) => (
          <TouchableOpacity
            key={key}
            onPress={() => handleExamSelection(key as ExamType)}
            style={[
              styles.examCard,
              {
                backgroundColor: selectedExam === key ? colors.primary : colors.surface,
                borderColor: selectedExam === key ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.examName,
                {
                  color: selectedExam === key ? 'white' : colors.text,
                },
              ]}
            >
              {exam.name}
            </Text>
            <Text
              style={[
                styles.examDescription,
                {
                  color: selectedExam === key ? 'rgba(255, 255, 255, 0.8)' : colors.textSecondary,
                },
              ]}
            >
              {exam.description}
            </Text>
            <View style={styles.subjectsContainer}>
              {exam.subjects.map((subject, index) => (
                <View
                  key={index}
                  style={[
                    styles.subjectTag,
                    {
                      backgroundColor: selectedExam === key ? 'rgba(255, 255, 255, 0.2)' : colors.secondary + '20',
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.subjectText,
                      {
                        color: selectedExam === key ? 'white' : colors.textSecondary,
                      },
                    ]}
                  >
                    {subject}
                  </Text>
                </View>
              ))}
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title="Devam Et"
          onPress={handleContinue}
          disabled={!selectedExam}
          fullWidth
          size="large"
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
    padding: SPACING.lg,
  },
  header: {
    alignItems: 'center',
    marginBottom: SPACING.xl,
    marginTop: SPACING.xl,
  },
  title: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
    textAlign: 'center',
    marginBottom: SPACING.sm,
  },
  subtitle: {
    fontSize: FONT_SIZES.md,
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: SPACING.md,
  },
  examGrid: {
    flex: 1,
    gap: SPACING.md,
  },
  examCard: {
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 2,
    minHeight: 120,
  },
  examName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    marginBottom: SPACING.xs,
  },
  examDescription: {
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  subjectsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  subjectTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  subjectText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
  },
  footer: {
    marginTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
}); 