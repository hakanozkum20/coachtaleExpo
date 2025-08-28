import React from 'react';
import {
  View,
  StyleSheet,
  ViewStyle,
  TouchableOpacity,
} from 'react-native';
import { COLORS, BORDER_RADIUS, SPACING } from '@/constants';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'elevated' | 'outlined' | 'filled';
  padding?: 'none' | 'small' | 'medium' | 'large';
  margin?: 'none' | 'small' | 'medium' | 'large';
  borderRadius?: 'small' | 'medium' | 'large' | 'full';
  onPress?: () => void;
  disabled?: boolean;
  style?: ViewStyle;
  testID?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'elevated',
  padding = 'medium',
  margin = 'none',
  borderRadius = 'medium',
  onPress,
  disabled = false,
  style,
  testID,
}) => {
  const getCardStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      backgroundColor: COLORS.secondary[50],
    };

    const variantStyles: Record<string, ViewStyle> = {
      elevated: {
        backgroundColor: 'white',
        shadowColor: COLORS.secondary[900],
        shadowOffset: {
          width: 0,
          height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      },
      outlined: {
        backgroundColor: 'white',
        borderWidth: 1,
        borderColor: COLORS.secondary[200],
      },
      filled: {
        backgroundColor: COLORS.secondary[50],
      },
    };

    const paddingStyles: Record<string, ViewStyle> = {
      none: {},
      small: { padding: SPACING.sm },
      medium: { padding: SPACING.md },
      large: { padding: SPACING.lg },
    };

    const marginStyles: Record<string, ViewStyle> = {
      none: {},
      small: { margin: SPACING.sm },
      medium: { margin: SPACING.md },
      large: { margin: SPACING.lg },
    };

    const borderRadiusStyles: Record<string, ViewStyle> = {
      small: { borderRadius: BORDER_RADIUS.sm },
      medium: { borderRadius: BORDER_RADIUS.md },
      large: { borderRadius: BORDER_RADIUS.lg },
      full: { borderRadius: BORDER_RADIUS.full },
    };

    return {
      ...baseStyle,
      ...variantStyles[variant],
      ...paddingStyles[padding],
      ...marginStyles[margin],
      ...borderRadiusStyles[borderRadius],
      ...style,
    };
  };

  if (onPress) {
    return (
      <TouchableOpacity
        style={getCardStyle()}
        onPress={onPress}
        disabled={disabled}
        activeOpacity={0.8}
        testID={testID}
      >
        {children}
      </TouchableOpacity>
    );
  }

  return (
    <View style={getCardStyle()} testID={testID}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    // Base styles are applied inline for better theme support
  },
}); 