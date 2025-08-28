import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, FONT_SIZES, FONT_WEIGHTS, BORDER_RADIUS, SPACING } from '@/constants';

export interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'gradient';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  icon,
  iconPosition = 'left',
}) => {
  const getButtonStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      borderRadius: BORDER_RADIUS.md,
      alignItems: 'center',
      justifyContent: 'center',
      flexDirection: 'row',
      ...(fullWidth && { width: '100%' }),
    };

    const sizeStyles: Record<string, ViewStyle> = {
      small: {
        paddingHorizontal: SPACING.md,
        paddingVertical: SPACING.sm,
        minHeight: 36,
      },
      medium: {
        paddingHorizontal: SPACING.lg,
        paddingVertical: SPACING.md,
        minHeight: 44,
      },
      large: {
        paddingHorizontal: SPACING.xl,
        paddingVertical: SPACING.lg,
        minHeight: 52,
      },
    };

    const variantStyles: Record<string, ViewStyle> = {
      primary: {
        backgroundColor: disabled ? COLORS.secondary[300] : COLORS.primary[600],
        borderWidth: 0,
      },
      secondary: {
        backgroundColor: disabled ? COLORS.secondary[200] : COLORS.secondary[100],
        borderWidth: 0,
      },
      outline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: disabled ? COLORS.secondary[300] : COLORS.primary[600],
      },
      ghost: {
        backgroundColor: 'transparent',
        borderWidth: 0,
      },
      gradient: {
        backgroundColor: 'transparent',
        borderWidth: 0,
      },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...style,
    };
  };

  const getTextStyle = (): TextStyle => {
    const baseTextStyle: TextStyle = {
      fontWeight: FONT_WEIGHTS.medium,
      textAlign: 'center',
      color: '#FFFFFF', // Default olarak beyaz yap
    };

    const sizeTextStyles: Record<string, TextStyle> = {
      small: {
        fontSize: FONT_SIZES.sm,
      },
      medium: {
        fontSize: FONT_SIZES.md,
      },
      large: {
        fontSize: FONT_SIZES.lg,
      },
    };

    const variantTextStyles: Record<string, TextStyle> = {
      primary: {
        color: '#FFFFFF',
      },
      secondary: {
        color: COLORS.secondary[800],
      },
      outline: {
        color: '#FFFFFF', // Outline butonlarda beyaz yazı
      },
      ghost: {
        color: '#06b6d4', // Ghost butonlarda mavi yazı
      },
      gradient: {
        color: '#FFFFFF', // Gradient butonlarda beyaz yazı
      },
    };

    return {
      ...baseTextStyle,
      ...sizeTextStyles[size],
      ...variantTextStyles[variant],
      ...textStyle,
    };
  };

  const renderContent = () => (
    <>
      {loading && <ActivityIndicator size="small" color="#FFFFFF" style={{ marginRight: 8 }} />}
      {icon && iconPosition === 'left' && icon}
      <Text style={getTextStyle()}>{title}</Text>
      {icon && iconPosition === 'right' && icon}
    </>
  );

  if (variant === 'gradient') {
    return (
      <LinearGradient
        colors={['#06b6d4', '#8b5cf6']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[getButtonStyle(), { overflow: 'hidden', padding: 0 }]}
      >
        <TouchableOpacity
          onPress={onPress}
          disabled={disabled || loading}
          style={[styles.touchable, { backgroundColor: 'transparent', width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center', flexDirection: 'row', paddingHorizontal: 0, paddingVertical: 0 }]}
          activeOpacity={0.85}
        >
          {renderContent()}
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      style={getButtonStyle()}
      activeOpacity={0.85}
    >
      {renderContent()}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  touchable: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
}); 