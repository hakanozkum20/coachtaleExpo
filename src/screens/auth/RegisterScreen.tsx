import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Alert,
  StatusBar,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootState, AppDispatch } from '@/store';
import { registerUser, clearError } from '@/store/slices/authSlice';

import { useTheme } from '@/hooks/useTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, Brain, Target, Trophy, Rocket, Mail, Lock, Eye, EyeOff, User } from 'lucide-react-native';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type RegisterScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC = () => {
  const navigation = useNavigation<RegisterScreenNavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);
  const { isDark, toggleTheme } = useTheme();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (error) {
      Alert.alert('Hata', error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const handleRegister = async () => {
    if (!formData.firstName.trim() || !formData.lastName.trim()) {
      Alert.alert('Hata', 'Ad ve soyad alanları zorunludur.');
      return;
    }

    if (!formData.email.trim()) {
      Alert.alert('Hata', 'E-posta adresi zorunludur.');
      return;
    }

    if (formData.password.length < 6) {
      Alert.alert('Hata', 'Şifre en az 6 karakter olmalıdır.');
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      Alert.alert('Hata', 'Şifreler eşleşmiyor.');
      return;
    }

    try {
      await dispatch(registerUser({
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        password: formData.password
      })).unwrap();
      Alert.alert('Başarılı', 'Hesabınız başarıyla oluşturuldu!');
    } catch (err) {
      // Error handled by useEffect
    }
  };

  const handleGoogleRegister = async () => {
    // Google register logic here
    Alert.alert('Bilgi', 'Google ile kayıt özelliği yakında eklenecek.');
  };

  const stats = [
    { icon: '👥', value: '50K+', label: 'Aktif Öğrenci' },
    { icon: '🏆', value: '1M+', label: 'Çözülen Soru' },
    { icon: '⏰', value: '24/7', label: 'AI Destek' },
  ];

  const features = [
    {
      icon: Brain,
      title: 'AI Mentor',
      desc: 'Yapay zeka destekli öğrenme sistemi',
      iconBg: isDark ? '#1e40af' : '#3b82f6',
    },
    {
      icon: Target,
      title: 'Akıllı Analiz',
      desc: 'Detaylı soru ve test çözümleri',
      iconBg: isDark ? '#0891b2' : '#06b6d4',
    },
    {
      icon: Trophy,
      title: 'Başarı Takibi',
      desc: 'İlerleme ve performans analizi',
      iconBg: isDark ? '#1e40af' : '#3b82f6',
    },
    {
      icon: Rocket,
      title: 'Kişisel Plan',
      desc: 'Özelleştirilmiş çalışma programı',
      iconBg: isDark ? '#0891b2' : '#06b6d4',
    },
  ];

  return (
    <LinearGradient
      colors={isDark
        ? ['#000000', '#0a0f1c', '#1a202c', '#2d3748', '#4a5568'] // Siyahtan koyu maviye daha belirgin gradient
        : ['rgba(248, 250, 252, 0.8)', 'rgba(241, 245, 249, 0.6)']
      }
      locations={isDark ? [0, 0.2, 0.4, 0.7, 1] : undefined}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      className="min-h-screen relative overflow-hidden transition-all duration-700 flex-1"
      style={{
        borderWidth: 1,
        borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(226, 232, 240, 0.1)',
        shadowColor: isDark ? '#000' : '#3b82f6',
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: isDark ? 0.5 : 0.1,
        shadowRadius: 32,
        elevation: 16,
      }}
    >
      {/* Inner highlight border */}
      <View
        className="absolute inset-0 pointer-events-none"
        style={{
          borderWidth: 1,
          borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(255, 255, 255, 0.5)',
        }}
      />
      <StatusBar
        barStyle={isDark ? 'light-content' : 'dark-content'}
        backgroundColor="transparent"
        translucent
      />

      {/* Background Effects */}
      <View className="absolute inset-0">
        <View
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl transition-all duration-700"
          style={{
            backgroundColor: isDark ? 'rgba(30, 58, 138, 0.1)' : 'rgba(59, 130, 246, 0.2)'
          }}
        />
        <View
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl transition-all duration-700"
          style={{
            backgroundColor: isDark ? 'rgba(6, 182, 212, 0.1)' : 'rgba(99, 102, 241, 0.2)'
          }}
        />
      </View>

      {/* Theme Toggle Button */}
      <View className="absolute top-6 right-6 z-20">
        <TouchableOpacity
          onPress={toggleTheme}
          className={`w-12 h-12 rounded-full border backdrop-blur-xl shadow-lg transition-all duration-500 group ${isDark
            ? 'border-gray-700/50 bg-gray-900/90'
            : 'border-gray-200/50 bg-white/90'
            } justify-center items-center`}
        >
          <Text className={`text-xl transition-all duration-500 ${isDark ? 'text-yellow-500' : 'text-indigo-600'
            }`}>
            {isDark ? '☀️' : '🌙'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        className="flex-1 relative z-10"
        contentContainerStyle={{ paddingHorizontal: 20, paddingVertical: 32 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-sm mx-auto space-y-6">
          {/* Header */}
          <View className="text-center space-y-6">
            <View className="flex justify-center relative">
              <View
                className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-2xl relative overflow-hidden border transition-all duration-700"
                style={{
                  backgroundColor: isDark ? '#1e3a8a' : '#3b82f6',
                  borderColor: isDark ? 'rgba(59, 130, 246, 0.3)' : 'rgba(59, 130, 246, 0.5)',
                  shadowColor: isDark ? '#000' : '#3b82f6'
                }}
              >
                <View
                  className="absolute inset-0 rounded-2xl"
                  style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)'
                  }}
                />
                <Text className="text-5xl relative z-10">🎓</Text>
              </View>
            </View>

            <View className="space-y-4">
              <Text
                className="text-4xl font-bold transition-all duration-700"
                style={{
                  color: isDark ? '#67e8f9' : '#1e40af'
                }}
              >
                CoachTale
              </Text>

              <View className="space-y-2">
                <Text className={`text-lg font-medium transition-all duration-700 ${isDark ? 'text-slate-300' : 'text-slate-700'
                  }`}>
                  Profesyonel Öğrenme Platformu
                </Text>

                <View className="flex-row items-center justify-center gap-2">
                  <View className={`w-2 h-2 rounded-full transition-all duration-700 ${isDark ? 'bg-slate-500' : 'bg-slate-400'
                    }`} />
                  <Text className={`text-sm transition-all duration-700 ${isDark ? 'text-slate-400' : 'text-slate-600'
                    }`}>
                    Yapay Zeka Destekli Eğitim Sistemi
                  </Text>
                  <View className={`w-2 h-2 rounded-full transition-all duration-700 ${isDark ? 'bg-slate-500' : 'bg-slate-400'
                    }`} />
                </View>
              </View>

              <View className="flex-row justify-center gap-8 pt-4">
                {stats.map((stat, index) => (
                  <View key={index} className="text-center group">
                    <View className={`flex items-center justify-center w-12 h-12 backdrop-blur-sm rounded-xl mb-2 shadow-lg border group-hover:scale-105 transition-all duration-300 ${isDark
                      ? 'bg-gray-900/80 border-gray-700/50'
                      : 'bg-white/80 border-gray-200/50'
                      }`}>
                      <Text className={`text-lg transition-all duration-700 ${isDark ? 'text-cyan-400' : 'text-indigo-600'
                        }`}>
                        {stat.icon}
                      </Text>
                    </View>
                    <Text className={`text-lg font-bold transition-all duration-700 ${isDark ? 'text-white' : 'text-gray-800'
                      }`}>
                      {stat.value}
                    </Text>
                    <Text className={`text-xs transition-all duration-700 ${isDark ? 'text-slate-400' : 'text-slate-600'
                      }`}>
                      {stat.label}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>

          {/* Register Card */}
          <View
            className="backdrop-blur-2xl rounded-3xl overflow-hidden transition-all duration-700"
            style={{
              borderWidth: 1,
              borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(226, 232, 240, 0.3)',
              shadowColor: isDark ? '#000' : '#3b82f6',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: isDark ? 0.5 : 0.3,
              shadowRadius: 32,
              elevation: 16,
            }}
          >
            <LinearGradient
              colors={isDark
                ? ['rgba(15, 23, 42, 0.8)', 'rgba(30, 41, 59, 0.6)']
                : ['rgba(255, 255, 255, 0.95)', 'rgba(248, 250, 252, 0.9)']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="flex-1"
            >
              {/* Inner highlight border */}
              <View
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  borderWidth: 1,
                  borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(255, 255, 255, 0.5)',
                }}
              />
              {/* Card Header */}
              <View className="text-center relative p-6 pb-4">
                <View className="flex-row items-center justify-center gap-3">
                  <View
                    className="w-8 h-8 rounded-xl flex items-center justify-center transition-all duration-700"
                    style={{
                      backgroundColor: isDark ? '#1e40af' : '#3b82f6'
                    }}
                  >
                    <Text className="text-white text-base">🛡️</Text>
                  </View>
                  <Text className={`text-xl font-semibold transition-all duration-700 ${isDark ? 'text-white' : 'text-gray-800'
                    }`}>
                    Hesap Oluştur
                  </Text>
                </View>
              </View>

              {/* Form Content */}
              <View className="px-6 pb-6 space-y-5">
                {/* Name Fields */}
                <View className="flex-row gap-3">
                  {/* First Name */}
                  <View className="flex-1 space-y-3">
                    <View className="flex-row items-center gap-2">
                      <User size={18} color={isDark ? '#67e8f9' : '#3b82f6'} />
                      <Text className={`font-medium text-base transition-all duration-700 ${isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                        Ad
                      </Text>
                    </View>
                    <TextInput
                      placeholder="Adınız"
                      value={formData.firstName}
                      onChangeText={(text) => setFormData(prev => ({ ...prev, firstName: text }))}
                      autoCapitalize="words"
                      style={{
                        width: '100%',
                        height: 56,
                        paddingHorizontal: 16,
                        fontSize: 16,
                        borderRadius: 16,
                        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.05)',
                        color: isDark ? '#ffffff' : '#1f2937',
                        borderWidth: 0,
                      }}
                      placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    />
                  </View>

                  {/* Last Name */}
                  <View className="flex-1 space-y-3">
                    <View className="flex-row items-center gap-2">
                      <User size={18} color={isDark ? '#67e8f9' : '#3b82f6'} />
                      <Text className={`font-medium text-base transition-all duration-700 ${isDark ? 'text-gray-300' : 'text-gray-700'
                        }`}>
                        Soyad
                      </Text>
                    </View>
                    <TextInput
                      placeholder="Soyadınız"
                      value={formData.lastName}
                      onChangeText={(text) => setFormData(prev => ({ ...prev, lastName: text }))}
                      autoCapitalize="words"
                      style={{
                        width: '100%',
                        height: 56,
                        paddingHorizontal: 16,
                        fontSize: 16,
                        borderRadius: 16,
                        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.05)',
                        color: isDark ? '#ffffff' : '#1f2937',
                        borderWidth: 0,
                      }}
                      placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    />
                  </View>
                </View>

                {/* Email Input */}
                <View className="space-y-3">
                  <View className="flex-row items-center gap-2">
                    <Mail size={18} color={isDark ? '#67e8f9' : '#3b82f6'} />
                    <Text className={`font-medium text-base transition-all duration-700 ${isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                      E-posta Adresi
                    </Text>
                  </View>
                  <TextInput
                    placeholder="ornek@coachtale.com"
                    value={formData.email}
                    onChangeText={(text) => setFormData(prev => ({ ...prev, email: text }))}
                    keyboardType="email-address"
                    autoCapitalize="none"
                    autoCorrect={false}
                    style={{
                      width: '100%',
                      height: 56,
                      paddingHorizontal: 16,
                      fontSize: 16,
                      borderRadius: 16,
                      backgroundColor: isDark ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.05)',
                      color: isDark ? '#ffffff' : '#1f2937',
                      borderWidth: 0,
                    }}
                    placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                  />
                </View>

                {/* Password Input */}
                <View className="space-y-3">
                  <View className="flex-row items-center gap-2">
                    <Lock size={18} color={isDark ? '#67e8f9' : '#3b82f6'} />
                    <Text className={`font-medium text-base transition-all duration-700 ${isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                      Şifre
                    </Text>
                  </View>
                  <View className="relative">
                    <TextInput
                      placeholder="••••••••"
                      value={formData.password}
                      onChangeText={(text) => setFormData(prev => ({ ...prev, password: text }))}
                      secureTextEntry={!showPassword}
                      style={{
                        width: '100%',
                        height: 56,
                        paddingHorizontal: 16,
                        paddingRight: 48,
                        fontSize: 16,
                        borderRadius: 16,
                        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.05)',
                        color: isDark ? '#ffffff' : '#1f2937',
                        borderWidth: 0,
                      }}
                      placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    />
                    <TouchableOpacity
                      onPress={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-0 bottom-0 w-10 justify-center items-center"
                    >
                      {showPassword ? (
                        <EyeOff size={20} color={isDark ? '#9ca3af' : '#6b7280'} />
                      ) : (
                        <Eye size={20} color={isDark ? '#9ca3af' : '#6b7280'} />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Confirm Password Input */}
                <View className="space-y-3">
                  <View className="flex-row items-center gap-2">
                    <Lock size={18} color={isDark ? '#67e8f9' : '#3b82f6'} />
                    <Text className={`font-medium text-base transition-all duration-700 ${isDark ? 'text-gray-300' : 'text-gray-700'
                      }`}>
                      Şifre Tekrar
                    </Text>
                  </View>
                  <View className="relative">
                    <TextInput
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChangeText={(text) => setFormData(prev => ({ ...prev, confirmPassword: text }))}
                      secureTextEntry={!showConfirmPassword}
                      style={{
                        width: '100%',
                        height: 56,
                        paddingHorizontal: 16,
                        paddingRight: 48,
                        fontSize: 16,
                        borderRadius: 16,
                        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.05)',
                        color: isDark ? '#ffffff' : '#1f2937',
                        borderWidth: 0,
                      }}
                      placeholderTextColor={isDark ? '#6b7280' : '#9ca3af'}
                    />
                    <TouchableOpacity
                      onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute right-3 top-0 bottom-0 w-10 justify-center items-center"
                    >
                      {showConfirmPassword ? (
                        <EyeOff size={20} color={isDark ? '#9ca3af' : '#6b7280'} />
                      ) : (
                        <Eye size={20} color={isDark ? '#9ca3af' : '#6b7280'} />
                      )}
                    </TouchableOpacity>
                  </View>
                </View>

                {/* Register Button */}
                <TouchableOpacity
                  onPress={handleRegister}
                  disabled={isLoading}
                  className="w-full h-14 rounded-2xl shadow-xl transition-all duration-300 overflow-hidden mt-6"
                  style={{
                    shadowColor: isDark ? '#000' : '#3b82f6',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.3,
                    shadowRadius: 8,
                    elevation: 8
                  }}
                >
                  <LinearGradient
                    colors={isDark
                      ? ['#1e40af', '#3b82f6', '#6366f1']
                      : ['#3b82f6', '#6366f1', '#8b5cf6']
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="flex-1 justify-center items-center"
                  >
                    {isLoading ? (
                      <View className="flex-row items-center gap-3">
                        <View className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <Text className="text-white font-semibold text-base">Kayıt yapılıyor...</Text>
                      </View>
                    ) : (
                      <View className="flex-row items-center gap-3">
                        <Text className="text-white font-semibold text-base">Kayıt Ol</Text>
                        <ArrowRight size={20} color="white" />
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>

                {/* Divider */}
                <View className="space-y-4 mt-6">
                  <View className="relative flex items-center">
                    <View className={`flex-1 border-t transition-all duration-700 ${isDark ? 'border-gray-600/50' : 'border-gray-300/50'
                      }`} />
                    <Text
                      className="px-4 text-sm transition-all duration-700"
                      style={{
                        color: isDark ? '#9ca3af' : '#6b7280'
                      }}
                    >
                      veya
                    </Text>
                    <View className={`flex-1 border-t transition-all duration-700 ${isDark ? 'border-gray-600/50' : 'border-gray-300/50'
                      }`} />
                  </View>

                  {/* Google Button */}
                  <TouchableOpacity
                    onPress={handleGoogleRegister}
                    disabled={isLoading}
                    className="w-full h-14 rounded-2xl shadow-lg transition-all duration-300 overflow-hidden"
                    style={{
                      backgroundColor: isDark ? 'rgba(0, 0, 0, 0.3)' : 'rgba(255, 255, 255, 0.8)',
                      borderColor: isDark ? 'rgba(75, 85, 99, 0.3)' : 'rgba(226, 232, 240, 0.3)',
                      borderWidth: 1,
                      shadowColor: isDark ? '#000' : '#e5e7eb',
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.1,
                      shadowRadius: 4,
                      elevation: 2
                    }}
                  >
                    <View className="flex-1 justify-center items-center">
                      {isLoading ? (
                        <View className="flex-row items-center gap-3">
                          <View className={`w-4 h-4 border-2 rounded-full animate-spin ${isDark
                            ? 'border-gray-400/30 border-t-gray-200'
                            : 'border-gray-400/30 border-t-gray-600'
                            }`} />
                          <Text className={`font-medium text-base ${isDark ? 'text-white' : 'text-gray-700'}`}>Bağlanıyor...</Text>
                        </View>
                      ) : (
                        <View className="flex-row items-center gap-3">
                          <View
                            className="w-6 h-6 rounded-lg flex items-center justify-center"
                            style={{
                              backgroundColor: '#4285F4'
                            }}
                          >
                            <Text className="text-sm font-bold text-white">G</Text>
                          </View>
                          <Text className={`font-medium text-base ${isDark ? 'text-white' : 'text-gray-700'}`}>
                            Google ile Kayıt Ol
                          </Text>
                          <ArrowRight
                            size={16}
                            color={isDark ? '#67e8f9' : '#3b82f6'}
                            className="transition-all duration-300"
                          />
                        </View>
                      )}
                    </View>
                  </TouchableOpacity>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Features Grid */}
          <View className="space-y-4">
            {/* First Row */}
            <View className="flex-row gap-4">
              {features.slice(0, 2).map((feature, index) => (
                <View
                  key={index}
                  className="flex-1 backdrop-blur-xl rounded-2xl transition-all duration-300 overflow-hidden"
                  style={{
                    borderWidth: 1,
                    borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(209, 213, 219, 0.3)',
                    shadowColor: isDark ? '#000' : '#e5e7eb',
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: isDark ? 0.5 : 0.1,
                    shadowRadius: 32,
                    elevation: 8,
                  }}
                >
                  <LinearGradient
                    colors={isDark
                      ? ['rgba(15, 23, 42, 0.8)', 'rgba(30, 41, 59, 0.6)']
                      : ['rgba(255, 255, 255, 0.9)', 'rgba(248, 250, 252, 0.8)']
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="flex-1"
                  >
                    {/* Inner highlight border */}
                    <View
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        borderWidth: 1,
                        borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(255, 255, 255, 0.5)',
                      }}
                    />
                    <View className="p-4 items-center space-y-3">
                      <View
                        className="w-12 h-12 rounded-xl items-center justify-center shadow-lg"
                        style={{
                          backgroundColor: feature.iconBg
                        }}
                      >
                        <feature.icon size={24} color="white" />
                      </View>
                      <View className="items-center space-y-1">
                        <Text className={`font-bold text-sm text-center transition-all duration-700 ${isDark ? 'text-white' : 'text-gray-800'
                          }`}>
                          {feature.title}
                        </Text>
                        <Text className={`text-xs text-center leading-4 transition-all duration-700 ${isDark ? 'text-slate-400' : 'text-slate-600'
                          }`}>
                          {feature.desc}
                        </Text>
                      </View>
                    </View>
                  </LinearGradient>
                </View>
              ))}
            </View>

            {/* Second Row */}
            <View className="flex-row gap-4">
              {features.slice(2, 4).map((feature, index) => (
                <View
                  key={index + 2}
                  className="flex-1 backdrop-blur-xl rounded-2xl transition-all duration-300 overflow-hidden"
                  style={{
                    borderWidth: 1,
                    borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(209, 213, 219, 0.3)',
                    shadowColor: isDark ? '#000' : '#e5e7eb',
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: isDark ? 0.5 : 0.1,
                    shadowRadius: 32,
                    elevation: 8,
                  }}
                >
                  <LinearGradient
                    colors={isDark
                      ? ['rgba(15, 23, 42, 0.8)', 'rgba(30, 41, 59, 0.6)']
                      : ['rgba(255, 255, 255, 0.9)', 'rgba(248, 250, 252, 0.8)']
                    }
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="flex-1"
                  >
                    {/* Inner highlight border */}
                    <View
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        borderWidth: 1,
                        borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(255, 255, 255, 0.5)',
                      }}
                    />
                    <View className="p-4 items-center space-y-3">
                      <View
                        className="w-12 h-12 rounded-xl items-center justify-center shadow-lg"
                        style={{
                          backgroundColor: feature.iconBg
                        }}
                      >
                        <feature.icon size={24} color="white" />
                      </View>
                      <View className="items-center space-y-1">
                        <Text className={`font-bold text-sm text-center transition-all duration-700 ${isDark ? 'text-white' : 'text-gray-800'
                          }`}>
                          {feature.title}
                        </Text>
                        <Text className={`text-xs text-center leading-4 transition-all duration-700 ${isDark ? 'text-slate-400' : 'text-slate-600'
                          }`}>
                          {feature.desc}
                        </Text>
                      </View>
                    </View>
                  </LinearGradient>
                </View>
              ))}
            </View>
          </View>

          {/* Login Link */}
          <View
            className="backdrop-blur-xl rounded-xl transition-all duration-700 overflow-hidden"
            style={{
              borderWidth: 1,
              borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(209, 213, 219, 0.3)',
              shadowColor: isDark ? '#000' : '#e5e7eb',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: isDark ? 0.5 : 0.1,
              shadowRadius: 32,
              elevation: 8,
            }}
          >
            <LinearGradient
              colors={isDark
                ? ['rgba(15, 23, 42, 0.8)', 'rgba(30, 41, 59, 0.6)']
                : ['rgba(255, 255, 255, 0.9)', 'rgba(248, 250, 252, 0.8)']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="flex-1"
            >
              {/* Inner highlight border */}
              <View
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{
                  borderWidth: 1,
                  borderColor: isDark ? 'rgba(148, 163, 184, 0.1)' : 'rgba(255, 255, 255, 0.5)',
                }}
              />
              <View className="p-4 text-center">
                <View className="flex-row items-center justify-center gap-2 mb-3">
                  <View
                    className="w-6 h-6 rounded-lg flex items-center justify-center transition-all duration-700"
                    style={{
                      backgroundColor: isDark ? '#1e40af' : '#3b82f6'
                    }}
                  >
                    <Text className={`text-xs transition-all duration-700 ${isDark ? 'text-blue-100' : 'text-white'}`}>👋</Text>
                  </View>
                  <Text className={`font-semibold text-sm transition-all duration-700 ${isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}>
                    Zaten hesabın var mı?
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Login')}
                  className="flex-row items-center justify-center gap-2"
                >
                  <Text className={`text-sm font-medium transition-all duration-700 ${isDark ? 'text-cyan-400' : 'text-indigo-600'
                    }`}>
                    Giriş Yap
                  </Text>
                  <ArrowRight size={14} color={isDark ? '#67e8f9' : '#3b82f6'} />
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};