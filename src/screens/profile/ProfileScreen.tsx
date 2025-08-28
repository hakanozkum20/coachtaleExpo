import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { logout } from '@/store/slices/authSlice';
import { Button } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';

export const ProfileScreen: React.FC = () => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const { theme, isDark, toggleTheme } = useTheme();

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleBack = () => {
    navigation.goBack();
  };

  return (
    <LinearGradient
      colors={
        isDark
          ? ['#000000', 'rgba(2, 6, 23, 0.9)', '#0f172a']
          : ['#eff6ff', 'rgba(238, 242, 255, 0.5)', '#faf5ff']
      }
      className="flex-1"
    >
      {/* Header */}
      <View className={`flex-row items-center px-6 pt-15 pb-6 ${isDark ? 'bg-slate-800/30' : 'bg-white/30'}`}>
        <TouchableOpacity onPress={handleBack} className={`w-10 h-10 rounded-full ${isDark ? 'bg-white/10' : 'bg-black/10'} justify-center items-center mr-4`}>
          <Text className={`text-xl ${isDark ? 'text-white' : 'text-gray-900'} font-bold`}>←</Text>
        </TouchableOpacity>
        <View className="flex-1">
          <Text className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Profil</Text>
          <Text className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Hesap ayarları ve istatistikler</Text>
        </View>
      </View>

      <ScrollView className="flex-1 px-6 pt-4" showsVerticalScrollIndicator={false}>
        {/* Veli Hesabı Oluştur */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} p-6 backdrop-blur-sm`}>
          <View className="flex-row items-center">
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-2xl text-white">👤+</Text>
            </View>
            <View className="flex-1">
              <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Veli Hesabı Oluştur</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-5`}>
                Velinizin sizi takip edebilmesi için hesap oluşturun
              </Text>
            </View>
          </View>
        </View>

        {/* Hesap Bölümü */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} p-6 backdrop-blur-sm`}>
          <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Hesap</Text>

          <TouchableOpacity className={`flex-row items-center py-4 border-b ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'}`}>
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">✏️</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Profili Düzenle</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Kişisel bilgilerini güncelle</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className={`flex-row items-center py-4 border-b ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'}`}>
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">💳</Text>
            </View>
            <View className="flex-1 ml-4">
              <View className="flex-row items-center justify-between mb-1">
                <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Abonelik Yönetimi</Text>
                <View className={`${isDark ? 'bg-slate-600/60' : 'bg-gray-200/60'} px-3 py-1 rounded-xl`}>
                  <Text className={`text-xs ${isDark ? 'text-white' : 'text-gray-700'} font-medium`}>Ücretsiz</Text>
                </View>
              </View>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Ücretsiz planını yönet</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4">
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">🛡️</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Gizlilik & Güvenlik</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Hesap güvenlik ayarları</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Ayarlar Bölümü */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} p-6 backdrop-blur-sm`}>
          <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Ayarlar</Text>

          {/* Dark/Light Mode Toggle */}
          <View className={`flex-row items-center py-4 border-b ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'}`}>
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">{isDark ? '🌙' : '☀️'}</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Tema</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{isDark ? 'Koyu' : 'Açık'} tema aktif</Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: '#d1d5db', true: '#06b6d4' }}
              thumbColor="#ffffff"
              className="ml-4"
            />
          </View>

          <View className={`flex-row items-center py-4 border-b ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'}`}>
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">🔔</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Bildirimler</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Bildirim tercihlerini ayarla</Text>
            </View>
            <Switch
              value={true}
              onValueChange={() => { }}
              trackColor={{ false: isDark ? '#334155' : '#d1d5db', true: '#06b6d4' }}
              thumbColor="#ffffff"
              className="ml-4"
            />
          </View>
        </View>

        {/* Dil Ayarı */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} p-6 backdrop-blur-sm`}>
          <View className="flex-row items-center">
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-2xl text-white">🌍</Text>
            </View>
            <View className="flex-1">
              <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Dil</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} leading-5`}>Uygulama dilini değiştir</Text>
            </View>
            <Text className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'} font-medium`}>Türkçe</Text>
          </View>
        </View>

        {/* Destek Bölümü */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} p-6 backdrop-blur-sm`}>
          <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} mb-2`}>Destek</Text>

          <TouchableOpacity className={`flex-row items-center py-4 border-b ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'}`}>
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">❓</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Yardım Merkezi</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>SSS ve destek dökümanları</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity className="flex-row items-center py-4">
            <View className="w-12 h-12 rounded-full bg-cyan-500 justify-center items-center mr-4">
              <Text className="text-xl text-white">⚙️</Text>
            </View>
            <View className="flex-1 ml-4">
              <Text className={`text-base font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Geri Bildirim</Text>
              <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Önerilerini bizimle paylaş</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Ücretsiz Plan */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} p-6 backdrop-blur-sm`}>
          <View className="flex-row items-center justify-between mb-2">
            <Text className={`text-xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>Ücretsiz Plan</Text>
            <Text className="text-2xl text-cyan-500">⚡</Text>
          </View>
          <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>Temel özellikler ile başlayın</Text>

          <View className="mb-5">
            <Text className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'} mb-1`}>Ücretsiz kullanım</Text>
            <Text className={`text-sm ${isDark ? 'text-white' : 'text-gray-900'} font-bold`}>Sınırsız süre</Text>
          </View>

          <Button
            title="Planı Yükselt"
            onPress={() => { }}
            variant="outline"
            size="medium"
            style={{
              alignSelf: 'flex-start',
              borderColor: '#06b6d4',
              backgroundColor: isDark ? '#1e293b' : '#ffffff'
            }}
          />
        </View>

        {/* Çıkış Yap */}
        <View className={`${isDark ? 'bg-slate-800/40' : 'bg-white/40'} rounded-2xl mb-4 border ${isDark ? 'border-slate-600/50' : 'border-gray-200/50'} backdrop-blur-sm overflow-hidden`}>
          <TouchableOpacity 
            onPress={handleLogout}
            className="p-6 active:bg-red-500/10"
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-red-500 justify-center items-center mr-4">
                <Text className="text-xl text-white">🚪</Text>
              </View>
              <View className="flex-1">
                <Text className="text-base font-semibold text-red-500 mb-1">Çıkış Yap</Text>
                <Text className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Hesabından güvenli şekilde çık</Text>
              </View>
              <View className="w-6 h-6 justify-center items-center">
                <Text className="text-red-500 text-lg">→</Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
};