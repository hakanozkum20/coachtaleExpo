import React, { useState } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  ViewStyle,
  TextStyle,
  TextInputProps,
} from 'react-native';
import { COLORS, FONT_SIZES, FONT_WEIGHTS, BORDER_RADIUS, SPACING } from '@/constants';

export interface InputProps extends Omit<TextInputProps, 'style'> {
  label?: string;
  placeholder?: string;
  value: string;
  onChangeText: (text: string) => void;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  variant?: 'outlined' | 'filled';
  size?: 'small' | 'medium' | 'large';
  fullWidth?: boolean;
  containerStyle?: ViewStyle;
  inputStyle?: ViewStyle;
  labelStyle?: TextStyle;
  errorStyle?: TextStyle;
  helperStyle?: TextStyle;
}

export const Input: React.FC<InputProps> = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  helperText,
  required = false,
  disabled = false,
  leftIcon,
  rightIcon,
  variant = 'outlined',
  size = 'medium',
  fullWidth = false,
  containerStyle,
  inputStyle,
  labelStyle,
  errorStyle,
  helperStyle,
  ...textInputProps
}) => {
  const [isFocused, setIsFocused] = useState(false);

  const getContainerStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      ...(fullWidth && { width: '100%' }),
    };

    return {
      ...baseStyle,
      ...containerStyle,
    };
  };

  const getInputContainerStyle = (): ViewStyle => {
    const baseStyle: ViewStyle = {
      flexDirection: 'row',
      alignItems: 'center',
      borderRadius: BORDER_RADIUS.md,
      borderWidth: 1,
      backgroundColor: 'transparent',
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
      outlined: {
        borderColor: error
          ? COLORS.error[500]
          : isFocused
          ? COLORS.primary[600]
          : COLORS.secondary[300],
        backgroundColor: 'transparent',
      },
      filled: {
        borderColor: 'transparent',
        backgroundColor: error
          ? COLORS.error[50]
          : isFocused
          ? COLORS.primary[50]
          : COLORS.secondary[100],
      },
    };

    const stateStyles: ViewStyle = {
      borderColor: error
        ? COLORS.error[500]
        : isFocused
        ? COLORS.primary[600]
        : COLORS.secondary[300],
      ...(disabled && {
        backgroundColor: COLORS.secondary[100],
        borderColor: COLORS.secondary[300],
      }),
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
      ...variantStyles[variant],
      ...stateStyles,
      ...inputStyle,
    };
  };

  const getInputStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      flex: 1,
      fontSize: FONT_SIZES.md,
      fontWeight: FONT_WEIGHTS.normal,
      color: disabled ? COLORS.secondary[500] : COLORS.secondary[900],
      paddingHorizontal: 0, // Remove default padding
    };

    const sizeStyles: Record<string, TextStyle> = {
      small: { fontSize: FONT_SIZES.sm },
      medium: { fontSize: FONT_SIZES.md },
      large: { fontSize: FONT_SIZES.lg },
    };

    return {
      ...baseStyle,
      ...sizeStyles[size],
    };
  };

  const getLabelStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: FONT_SIZES.sm,
      fontWeight: FONT_WEIGHTS.medium,
      color: error ? COLORS.error[600] : COLORS.secondary[700],
      marginBottom: SPACING.xs,
    };

    return {
      ...baseStyle,
      ...labelStyle,
    };
  };

  const getErrorStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: FONT_SIZES.xs,
      color: COLORS.error[600],
      marginTop: SPACING.xs,
    };

    return {
      ...baseStyle,
      ...errorStyle,
    };
  };

  const getHelperStyle = (): TextStyle => {
    const baseStyle: TextStyle = {
      fontSize: FONT_SIZES.xs,
      color: COLORS.secondary[600],
      marginTop: SPACING.xs,
    };

    return {
      ...baseStyle,
      ...helperStyle,
    };
  };

  const handleFocus = () => {
    setIsFocused(true);
    textInputProps.onFocus?.(undefined as any);
  };

  const handleBlur = () => {
    setIsFocused(false);
    textInputProps.onBlur?.(undefined as any);
  };

  return (
    <View style={getContainerStyle()}>
      {label && (
        <Text style={getLabelStyle()}>
          {label}
          {required && <Text style={{ color: COLORS.error[500] }}> *</Text>}
        </Text>
      )}
      
      <View style={getInputContainerStyle()}>
        {leftIcon && (
          <View style={{ marginRight: SPACING.sm }}>
            {leftIcon}
          </View>
        )}
        
        <TextInput
          style={getInputStyle()}
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.secondary[400]}
          editable={!disabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...textInputProps}
        />
        
        {rightIcon && (
          <View style={{ marginLeft: SPACING.sm }}>
            {rightIcon}
          </View>
        )}
      </View>
      
      {error && (
        <Text style={getErrorStyle()}>{error}</Text>
      )}
      
      {helperText && !error && (
        <Text style={getHelperStyle()}>{helperText}</Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // Base styles are applied inline for better theme support
  },
}); 