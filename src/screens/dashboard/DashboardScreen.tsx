import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '@/store';
import { Button, Card } from '@/components/ui';
import { useTheme } from '@/hooks/useTheme';
import { SPACING, FONT_SIZES, FONT_WEIGHTS, COLORS } from '@/constants';

export const DashboardScreen: React.FC = () => {
  const { colors } = useTheme();
  const user = useSelector((state: RootState) => state.auth.user);
  const subscription = useSelector((state: RootState) => state.subscription.currentPlan);

  const quickActions = [
    {
      title: 'Soru Analizi',
      description: 'Fotoğraf çekerek soru analizi yapın',
      icon: '📸',
      onPress: () => console.log('Soru Analizi'),
    },
    {
      title: 'AI Sohbet',
      description: 'AI ile çalışma konularında sohbet edin',
      icon: '💬',
      onPress: () => console.log('AI Sohbet'),
    },
    {
      title: 'Çalışma Planı',
      description: 'Haftalık çalışma planınızı görüntüleyin',
      icon: '📚',
      onPress: () => console.log('Çalışma Planı'),
    },
    {
      title: 'Pomodoro',
      description: 'Odaklanmış çalışma seansları başlatın',
      icon: '⏰',
      onPress: () => console.log('Pomodoro'),
    },
  ];

  const stats = [
    {
      title: 'Bu Hafta Çalışılan',
      value: '12 saat',
      icon: '⏱️',
      color: colors.primary,
    },
    {
      title: 'Çözülen Soru',
      value: '45',
      icon: '✅',
      color: colors.success,
    },
    {
      title: 'Doğruluk Oranı',
      value: '%78',
      icon: '📊',
      color: colors.warning,
    },
    {
      title: 'Kalan Gün',
      value: '45',
      icon: '📅',
      color: colors.error,
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.contentContainer}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>
            Merhaba,
          </Text>
          <Text style={[styles.userName, { color: colors.text }]}>
            {user?.name || 'Öğrenci'}
          </Text>
        </View>
        <View style={[styles.subscriptionBadge, { backgroundColor: colors.primary }]}>
          <Text style={[styles.subscriptionText, { color: 'white' }]}>
            {subscription.name}
          </Text>
        </View>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <Card key={index} variant="elevated" padding="medium" style={styles.statCard}>
            <View style={styles.statContent}>
              <Text style={styles.statIcon}>{stat.icon}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>
                {stat.value}
              </Text>
              <Text style={[styles.statTitle, { color: colors.textSecondary }]}>
                {stat.title}
              </Text>
            </View>
          </Card>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Hızlı Erişim
        </Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionCard, { backgroundColor: colors.surface }]}
              onPress={action.onPress}
            >
              <Text style={styles.actionIcon}>{action.icon}</Text>
              <Text style={[styles.actionTitle, { color: colors.text }]}>
                {action.title}
              </Text>
              <Text style={[styles.actionDescription, { color: colors.textSecondary }]}>
                {action.description}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Today's Goal */}
      <Card variant="elevated" padding="large" style={styles.goalCard}>
        <Text style={[styles.goalTitle, { color: colors.text }]}>
          Bugünkü Hedef
        </Text>
        <Text style={[styles.goalDescription, { color: colors.textSecondary }]}>
          Matematik dersinden 20 soru çözün ve Türkçe konularını tekrar edin
        </Text>
        <View style={styles.goalProgress}>
          <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.progressFill,
                { backgroundColor: colors.primary, width: '60%' },
              ]}
            />
          </View>
          <Text style={[styles.progressText, { color: colors.textSecondary }]}>
            %60 Tamamlandı
          </Text>
        </View>
        <Button
          title="Hedefi Güncelle"
          onPress={() => console.log('Hedef güncelle')}
          variant="outline"
          fullWidth
          style={styles.goalButton}
        />
      </Card>

      {/* Recent Activity */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>
          Son Aktiviteler
        </Text>
        <Card variant="elevated" padding="medium">
          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>📚</Text>
            <View style={styles.activityContent}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>
                Matematik çalışması tamamlandı
              </Text>
              <Text style={[styles.activityTime, { color: colors.textSecondary }]}>
                2 saat önce
              </Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>✅</Text>
            <View style={styles.activityContent}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>
                15 soru çözüldü
              </Text>
              <Text style={[styles.activityTime, { color: colors.textSecondary }]}>
                4 saat önce
              </Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <Text style={styles.activityIcon}>💬</Text>
            <View style={styles.activityContent}>
              <Text style={[styles.activityTitle, { color: colors.text }]}>
                AI ile Türkçe konuşması
              </Text>
              <Text style={[styles.activityTime, { color: colors.textSecondary }]}>
                6 saat önce
              </Text>
            </View>
          </View>
        </Card>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  contentContainer: {
    padding: SPACING.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: SPACING.xl,
  },
  greeting: {
    fontSize: FONT_SIZES.md,
    marginBottom: SPACING.xs,
  },
  userName: {
    fontSize: FONT_SIZES.xxl,
    fontWeight: FONT_WEIGHTS.bold,
  },
  subscriptionBadge: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    borderRadius: 20,
  },
  subscriptionText: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
    marginBottom: SPACING.xl,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
  },
  statContent: {
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: SPACING.xs,
  },
  statValue: {
    fontSize: FONT_SIZES.xl,
    fontWeight: FONT_WEIGHTS.bold,
    marginBottom: SPACING.xs,
  },
  statTitle: {
    fontSize: FONT_SIZES.xs,
    textAlign: 'center',
    lineHeight: 16,
  },
  section: {
    marginBottom: SPACING.xl,
  },
  sectionTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    marginBottom: SPACING.md,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.md,
  },
  actionCard: {
    flex: 1,
    minWidth: '45%',
    padding: SPACING.md,
    borderRadius: 12,
    alignItems: 'center',
    minHeight: 100,
  },
  actionIcon: {
    fontSize: 32,
    marginBottom: SPACING.sm,
  },
  actionTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    textAlign: 'center',
    marginBottom: SPACING.xs,
  },
  actionDescription: {
    fontSize: FONT_SIZES.xs,
    textAlign: 'center',
    lineHeight: 14,
  },
  goalCard: {
    marginBottom: SPACING.xl,
  },
  goalTitle: {
    fontSize: FONT_SIZES.lg,
    fontWeight: FONT_WEIGHTS.bold,
    marginBottom: SPACING.sm,
  },
  goalDescription: {
    fontSize: FONT_SIZES.md,
    lineHeight: 22,
    marginBottom: SPACING.md,
  },
  goalProgress: {
    marginBottom: SPACING.md,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: SPACING.xs,
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressText: {
    fontSize: FONT_SIZES.sm,
    textAlign: 'center',
  },
  goalButton: {
    marginTop: SPACING.sm,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: SPACING.md,
  },
  activityIcon: {
    fontSize: 20,
    marginRight: SPACING.sm,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: FONT_SIZES.sm,
    fontWeight: FONT_WEIGHTS.medium,
    marginBottom: SPACING.xs,
  },
  activityTime: {
    fontSize: FONT_SIZES.xs,
  },
}); 