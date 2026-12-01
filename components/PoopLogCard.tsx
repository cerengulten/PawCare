import { useMemo } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { HealthLog, PoopColor, PoopConsistency, PoopLogDetails } from '../types';
import { useTheme } from '../lib/ThemeContext';
import { useT } from '../lib/LanguageContext';
import { localeTag } from '../lib/i18n';
import { ThemeTokens } from '../lib/themes';

type Props = {
  log: HealthLog;
  onPress: () => void;
};

type TrafficLevel = 'normal' | 'monitor' | 'urgent';

function getPoopTrafficLevel(consistency: PoopConsistency, color: PoopColor): TrafficLevel {
  if (color === 'black' || color === 'red' || consistency === 'liquid' || consistency === 'mucus') {
    return 'urgent';
  }
  if (consistency === 'soft' || color === 'yellow' || color === 'green') {
    return 'monitor';
  }
  return 'normal';
}

function getPoopLabelKey(consistency: PoopConsistency, color: PoopColor): string {
  if (color === 'black' || color === 'red') return 'poop.labelAlert';
  if (consistency === 'liquid') return 'poop.labelLiquid';
  if (consistency === 'mucus') return 'poop.labelMucus';
  if (consistency === 'soft') return 'poop.labelSoft';
  return 'poop.labelNormal';
}

function formatLoggedAt(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString(localeTag(), { month: 'short', day: 'numeric' }) +
    ' · ' +
    d.toLocaleTimeString(localeTag(), { hour: 'numeric', minute: '2-digit' })
  );
}

export default function PoopLogCard({ log, onPress }: Props) {
  const { theme } = useTheme();
  const { t } = useT();
  const styles = useMemo(() => makeStyles(theme), [theme]);
  const details = (log.details || {}) as Partial<PoopLogDetails>;
  const consistency = details.consistency ?? 'solid';
  const color = details.color ?? 'brown';
  const level = getPoopTrafficLevel(consistency, color);
  const labelKey = getPoopLabelKey(consistency, color);

  const levelConfig = {
    normal: {
      dotColor: theme.done,
      badgeBg: theme.moodSelBg,
      badgeText: theme.primary,
      statusLabel: t('poop.statusNormal'),
    },
    monitor: {
      dotColor: theme.pending,
      badgeBg: theme.pendingAmberBg,
      badgeText: theme.pendingAmberText,
      statusLabel: t('poop.statusMonitor'),
    },
    urgent: {
      dotColor: theme.allergenText,
      badgeBg: theme.allergenBg,
      badgeText: theme.allergenText,
      statusLabel: t('poop.statusUrgent'),
    },
  }[level];

  return (
    <TouchableOpacity style={styles.row} onPress={onPress} activeOpacity={0.75}>
      <View style={styles.iconCircle}>
        <Text style={styles.iconEmoji}>💩</Text>
        <View style={[styles.statusBadgeDot, { backgroundColor: levelConfig.dotColor }]} />
      </View>
      <View style={styles.info}>
        <View style={styles.headerRow}>
          <Text style={styles.label}>{t(labelKey)}</Text>
          <Text style={styles.timestamp} numberOfLines={1}> · {formatLoggedAt(log.logged_at)}</Text>
        </View>
        {log.notes ? (
          <Text style={styles.notes} numberOfLines={1}>
            {log.notes}
          </Text>
        ) : null}
      </View>
      <View style={[styles.badge, { backgroundColor: levelConfig.badgeBg }]}>
        <View style={[styles.inlineDot, { backgroundColor: levelConfig.dotColor }]} />
        <Text style={[styles.badgeText, { color: levelConfig.badgeText }]}>
          {levelConfig.statusLabel}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function makeStyles(theme: ThemeTokens) {
  return StyleSheet.create({
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 10,
      paddingVertical: 9,
    },
    iconCircle: {
      width: 36,
      height: 36,
      borderRadius: 12,
      backgroundColor: theme.surfaceAlt,
      borderWidth: 1,
      borderColor: theme.border,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      flexShrink: 0,
    },
    iconEmoji: {
      fontSize: 16,
    },
    statusBadgeDot: {
      position: 'absolute',
      bottom: -2,
      right: -2,
      width: 10,
      height: 10,
      borderRadius: 5,
      borderWidth: 1.5,
      borderColor: theme.surface,
    },
    info: {
      flex: 1,
      minWidth: 0,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      flexWrap: 'nowrap',
    },
    label: {
      fontSize: 13,
      fontWeight: '700',
      color: theme.textDark,
      flexShrink: 0,
    },
    timestamp: {
      fontSize: 12,
      color: theme.textMuted,
      flexShrink: 1,
    },
    notes: {
      fontSize: 12,
      color: theme.textMuted,
      marginTop: 2,
    },
    subtleMeta: {
      fontSize: 12,
      color: theme.textMuted,
      marginTop: 2,
    },
    badge: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 5,
      borderRadius: 12,
      paddingHorizontal: 9,
      paddingVertical: 4,
      flexShrink: 0,
    },
    inlineDot: {
      width: 6,
      height: 6,
      borderRadius: 3,
    },
    badgeText: {
      fontSize: 11,
      fontWeight: '700',
    },
  });
}
