import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store';
import { updatePersonalityType, setOnboardingStep } from '@/store/slices/authSlice';
import { Button, Card } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { PERSONALITY_TYPES, SPACING, FONT_SIZES, FONT_WEIGHTS } from '@/constants';
import { PersonalityType } from '@/types';

export const PersonalityAssessmentScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { colors } = useTheme();
  const [selectedPersonality, setSelectedPersonality] = useState<PersonalityType | null>(null);

  const handlePersonalitySelection = (personalityType: PersonalityType) => {
    setSelectedPersonality(personalityType);
  };

  const handleComplete = async () => {
    if (selectedPersonality) {
      try {
        await dispatch(updatePersonalityType(selectedPersonality)).unwrap();
        dispatch(setOnboardingStep('completed'));
      } catch (error) {
        // Error is handled by the slice
      }
    }
  };

  const personalityTypes = Object.entries(PERSONALITY_TYPES);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Kişilik Tipinizi Keşfedin
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Size en uygun çalışma yöntemini belirlemek için kişilik tipinizi seçin
        </Text>
      </View>

      <View style={styles.personalityGrid}>
        {personalityTypes.map(([key, personality]) => (
          <TouchableOpacity
            key={key}
            onPress={() => handlePersonalitySelection(key as PersonalityType)}
            style={[
              styles.personalityCard,
              {
                backgroundColor: selectedPersonality === key ? colors.primary : colors.surface,
                borderColor: selectedPersonality === key ? colors.primary : colors.border,
              },
            ]}
          >
            <Text
              style={[
                styles.personalityName,
                {
                  color: selectedPersonality === key ? 'white' : colors.text,
                },
              ]}
            >
              {personality.name}
            </Text>
            <Text
              style={[
                styles.personalityDescription,
                {
                  color: selectedPersonality === key ? 'rgba(255, 255, 255, 0.8)' : colors.textSecondary,
                },
              ]}
            >
              {personality.description}
            </Text>
            
            <View style={styles.section}>
              <Text
                style={[
                  styles.sectionTitle,
                  {
                    color: selectedPersonality === key ? 'rgba(255, 255, 255, 0.9)' : colors.textSecondary,
                  },
                ]}
              >
                Çalışma Stili:
              </Text>
              <Text
                style={[
                  styles.sectionText,
                  {
                    color: selectedPersonality === key ? 'rgba(255, 255, 255, 0.8)' : colors.textSecondary,
                  },
                ]}
              >
                {personality.studyStyle}
              </Text>
            </View>

            <View style={styles.traitsContainer}>
              <View style={styles.traitSection}>
                <Text
                  style={[
                    styles.traitTitle,
                    {
                      color: selectedPersonality === key ? 'rgba(255, 255, 255, 0.9)' : colors.textSecondary,
                    },
                  ]}
                >
                  Güçlü Yönler:
                </Text>
                <View style={styles.traitTags}>
                  {personality.strengths.map((strength, index) => (
                    <View
                      key={index}
                      style={[
                        styles.traitTag,
                        {
                          backgroundColor: selectedPersonality === key ? 'rgba(255, 255, 255, 0.2)' : colors.success + '20',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.traitText,
                          {
                            color: selectedPersonality === key ? 'white' : colors.success,
                          },
                        ]}
                      >
                        {strength}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>

              <View style={styles.traitSection}>
                <Text
                  style={[
                    styles.traitTitle,
                    {
                      color: selectedPersonality === key ? 'rgba(255, 255, 255, 0.9)' : colors.textSecondary,
                    },
                  ]}
                >
                  Gelişim Alanları:
                </Text>
                <View style={styles.traitTags}>
                  {personality.weaknesses.map((weakness, index) => (
                    <View
                      key={index}
                      style={[
                        styles.traitTag,
                        {
                          backgroundColor: selectedPersonality === key ? 'rgba(255, 255, 255, 0.2)' : colors.warning + '20',
                        },
                      ]}
                    >
                      <Text
                        style={[
                          styles.traitText,
                          {
                            color: selectedPersonality === key ? 'white' : colors.warning,
                          },
                        ]}
                      >
                        {weakness}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.footer}>
        <Button
          title="Kişilik Tipimi Belirle"
          onPress={handleComplete}
          disabled={!selectedPersonality}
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
  personalityGrid: {
    flex: 1,
    gap: SPACING.md,
  },
  personalityCard: {
    padding: SPACING.lg,
    borderRadius: 16,
    borderWidth: 2,
    minHeight: 200,
  },
  personalityName: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    marginBottom: SPACING.xs,
  },
  personalityDescription: {
    fontSize: FONT_SIZES.sm,
    marginBottom: SPACING.md,
    lineHeight: 20,
  },
  section: {
    marginBottom: SPACING.md,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    marginBottom: SPACING.xs,
  },
  sectionText: {
    fontSize: FONT_SIZES.sm,
    lineHeight: 18,
  },
  traitsContainer: {
    gap: SPACING.md,
  },
  traitSection: {
    gap: SPACING.xs,
  },
  traitTitle: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
  },
  traitTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.xs,
  },
  traitTag: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: SPACING.xs,
    borderRadius: 12,
  },
  traitText: {
    fontSize: FONT_SIZES.xs,
    fontWeight: FONT_WEIGHTS.medium,
  },
  footer: {
    marginTop: SPACING.xl,
    paddingBottom: SPACING.lg,
  },
}); 