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
import { loginUser, clearError } from '@/store/slices/authSlice';

import { useTheme } from '@/hooks/useTheme';
import { LinearGradient } from 'expo-linear-gradient';
import { ArrowRight, Brain, Target, Trophy, Rocket, Mail, Lock, Eye, EyeOff, Users, Award, Clock } from 'lucide-react-native';
import { AuthStackParamList } from '@/navigation/AuthNavigator';

type LoginScreenNavigationProp = StackNavigationProp<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC = () => {
  const navigation = useNavigation<LoginScreenNavigationProp>();
  const dispatch = useDispatch<AppDispatch>();
  const { isDark, toggleTheme } = useTheme();
  const { isLoading, error } = useSelector((state: RootState) => state.auth);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Hata', 'Lütfen tüm alanları doldurun');
      return;
    }

    try {
      await dispatch(loginUser({ email, password })).unwrap();
    } catch (error) {
      // Error is handled by the slice
    }
  };

  const handleGoogleSignIn = async () => {
    Alert.alert('Bilgi', 'Google OAuth yakında eklenecek');
  };

  useEffect(() => {
    if (error) {
      Alert.alert('Hata', error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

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

  const stats = [
    { icon: Users, value: '50K+', label: 'Aktif Öğrenci' },
    { icon: Award, value: '1M+', label: 'Çözülen Soru' },
    { icon: Clock, value: '24/7', label: 'AI Destek' },
  ];

  return (
    <LinearGradient
      colors={isDark
        ? ['#000000', '#0f172a', '#1e293b'] // Siyahtan koyu maviye diagonal gradient
        : ['rgba(248, 250, 252, 0.8)', 'rgba(241, 245, 249, 0.6)']
      }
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
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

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
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 40 }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View className="w-full max-w-md mx-auto space-y-8">
          {/* Header */}
          <View className="items-center space-y-6">
            <View className="flex justify-center relative">
              <Text className="text-4xl">🎓</Text>
            </View>

            <View className="space-y-4 items-center">
              <Text
                className="text-4xl font-bold transition-all duration-700 text-center"
                style={{
                  color: isDark ? '#67e8f9' : '#1e40af'
                }}
              >
                CoachTale
              </Text>

              <View className="space-y-2 items-center">
                <Text className={`text-lg font-medium transition-all duration-700 text-center ${isDark ? 'text-slate-300' : 'text-slate-700'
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
                      <stat.icon
                        size={20}
                        color={isDark ? '#67e8f9' : '#3b82f6'}
                      />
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

          {/* Login Card */}
          <View
            className="backdrop-blur-2xl rounded-3xl overflow-hidden transition-all duration-700"
            style={{
              borderWidth: 1,
              borderColor: isDark ? 'rgba(107, 114, 128, 0.5)' : 'rgba(226, 232, 240, 0.3)',
              backgroundColor: isDark ? 'rgba(17, 24, 39, 0.9)' : 'rgba(255, 255, 255, 0.9)',
              shadowColor: isDark ? '#000' : '#3b82f6',
              shadowOffset: { width: 0, height: 8 },
              shadowOpacity: isDark ? 0.3 : 0.3,
              shadowRadius: 32,
              elevation: 16,
            }}
          >
            {/* Gradient overlay */}
            <LinearGradient
              colors={isDark 
                ? ['rgba(30, 58, 138, 0.2)', 'transparent']
                : ['rgba(59, 130, 246, 0.1)', 'transparent']
              }
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              className="absolute inset-0 pointer-events-none rounded-3xl"
            />
            <View className="flex-1 relative z-10">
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
                    Güvenli Giriş
                  </Text>
                </View>
              </View>

              {/* Form Content */}
              <View className="px-6 pb-6 space-y-5">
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
                    value={email}
                    onChangeText={setEmail}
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
                      value={password}
                      onChangeText={setPassword}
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

                {/* Login Button */}
                <TouchableOpacity
                  onPress={handleLogin}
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
                        <Text className="text-white font-semibold text-base">Giriş yapılıyor...</Text>
                      </View>
                    ) : (
                      <View className="flex-row items-center gap-3">
                        <Text className="text-white font-semibold text-base">Giriş Yap</Text>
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
                    onPress={handleGoogleSignIn}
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
                            Google ile Bağlan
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
            </View>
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
                      ? ['rgba(15, 23, 42, 1)', 'rgba(30, 41, 59, 1)'] // Transparansı kaldırdık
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
                      ? ['rgba(15, 23, 42, 1)', 'rgba(30, 41, 59, 1)'] // Transparansı kaldırdık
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

          {/* Demo Account Card */}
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
                ? ['rgba(15, 23, 42, 1)', 'rgba(30, 41, 59, 1)'] // Transparansı kaldırdık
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
                    <Text className={`text-xs transition-all duration-700 ${isDark ? 'text-blue-100' : 'text-white'}`}>🔒</Text>
                  </View>
                  <Text className={`font-semibold text-sm transition-all duration-700 ${isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}>
                    Demo Hesap
                  </Text>
                </View>
                <View className="space-y-1">
                  <Text className={`text-sm transition-all duration-700 ${isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                    demo@coachtale.com
                  </Text>
                  <Text className={`text-sm transition-all duration-700 ${isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                    demo123
                  </Text>
                </View>
              </View>
            </LinearGradient>
          </View>

          {/* Register Link */}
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
                ? ['rgba(15, 23, 42, 1)', 'rgba(30, 41, 59, 1)'] // Transparansı kaldırdık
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
                    <Text className={`text-xs transition-all duration-700 ${isDark ? 'text-blue-100' : 'text-white'}`}>✨</Text>
                  </View>
                  <Text className={`font-semibold text-sm transition-all duration-700 ${isDark ? 'text-slate-200' : 'text-slate-700'
                    }`}>
                    Hesabın yok mu?
                  </Text>
                </View>
                <TouchableOpacity
                  onPress={() => navigation.navigate('Register')}
                  className="flex-row items-center justify-center gap-2"
                >
                  <Text className={`text-sm font-medium transition-all duration-700 ${isDark ? 'text-cyan-400' : 'text-indigo-600'
                    }`}>
                    Hesap Oluştur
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