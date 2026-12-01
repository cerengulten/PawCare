import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, TouchableOpacity, Image, ScrollView, ActivityIndicator, BackHandler, Platform, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Session } from '@supabase/supabase-js';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { useDogs } from '../lib/hooks/useDogs';
import { useSelectedPet } from '../lib/hooks/useSelectedPet';
import { Dog } from '../types';
import PetFormScreen from './PetFormScreen';
import DogDetailScreen from './DogDetailScreen';
import { RootTabParamList } from './AppTabs';
import { useTheme } from '../lib/ThemeContext';
import { useT } from '../lib/LanguageContext';
import { useSubscription } from '../lib/SubscriptionContext';
import { ThemeTokens } from '../lib/themes';

type DogsState = ReturnType<typeof useDogs>;
type SelectedPetState = ReturnType<typeof useSelectedPet>;

type Props = BottomTabScreenProps<RootTabParamList, 'Pets'> & {
  session: Session;
  dogs: DogsState['dogs'];
  dogsLoading: DogsState['loading'];
  addDog: DogsState['addDog'];
  updateDog: DogsState['updateDog'];
  deleteDog: DogsState['deleteDog'];
  selectedDogId: SelectedPetState['selectedDogId'];
  selectDog: SelectedPetState['selectDog'];
};

export default function PetsScreen({
  route,
  navigation,
  dogs,
  dogsLoading: loading,
  addDog,
  updateDog,
  deleteDog,
  selectedDogId,
  selectDog,
}: Props) {
  const { theme, isDarkMode } = useTheme();
  const { t } = useT();
  const { canAddDog, openPaywall } = useSubscription();
  const styles = useMemo(() => makeStyles(theme, isDarkMode), [theme, isDarkMode]);
  const [mode, setMode] = useState<'switch' | 'form'>('switch');
  const [editingDog, setEditingDog] = useState<Dog | null>(null);
  const switcherRef = useRef<View>(null);

  useFocusEffect(
    useCallback(() => {
      const sub = BackHandler.addEventListener('hardwareBackPress', () => {
        if (mode === 'form') {
          setMode('switch');
          setEditingDog(null);
          return true;
        }
        return false;
      });
      return () => sub.remove();
    }, [mode])
  );

  const [initialOpenAction, setInitialOpenAction] = useState<
    'parasite' | 'vaccine' | 'parasite-list' | 'vaccine-list' | 'habit' | null
  >(null);

  useEffect(() => {
    const paramDogId = route.params?.dogId;
    const hasAction = Boolean(
      paramDogId ||
        route.params?.openAddParasite ||
        route.params?.openAddVaccine ||
        route.params?.openParasiteList ||
        route.params?.openVaccineList ||
        route.params?.openAddHabit
    );
    if (hasAction) {
      // Ensure we exit any previously opened Add/Edit Pet form so deep links land on the pet's detail view.
      setMode('switch');
      setEditingDog(null);
    }
    if (paramDogId) {
      selectDog(paramDogId);
    }
    if (route.params?.openAddParasite) {
      setInitialOpenAction('parasite');
    } else if (route.params?.openAddVaccine) {
      setInitialOpenAction('vaccine');
    } else if (route.params?.openParasiteList) {
      setInitialOpenAction('parasite-list');
    } else if (route.params?.openVaccineList) {
      setInitialOpenAction('vaccine-list');
    } else if (route.params?.openAddHabit) {
      setInitialOpenAction('habit');
    }
    if (hasAction) {
      navigation.setParams({
        dogId: undefined,
        openAddParasite: undefined,
        openAddVaccine: undefined,
        openParasiteList: undefined,
        openVaccineList: undefined,
        openAddHabit: undefined,
      });
    }
  }, [
    route.params?.dogId,
    route.params?.openAddParasite,
    route.params?.openAddVaccine,
    route.params?.openParasiteList,
    route.params?.openVaccineList,
    route.params?.openAddHabit,
  ]);

  const selectedDog = selectedDogId ? dogs.find(d => d.id === selectedDogId) ?? null : null;

  if (mode === 'form') {
    return (
      <PetFormScreen
        dog={editingDog}
        addDog={addDog}
        updateDog={updateDog}
        onDone={() => setMode('switch')}
        onCancel={() => setMode('switch')}
      />
    );
  }

  return (
    <View style={styles.container}>
      <View ref={switcherRef} collapsable={false} style={styles.switcherRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.switcherContent}>
          {dogs.map(d => {
            const active = d.id === selectedDogId;
            return (
              <TouchableOpacity
                key={d.id}
                style={[styles.pill, active ? styles.pillActive : styles.pillInactive]}
                onPress={() => selectDog(d.id)}
              >
                {d.photo_url ? (
                  <Image source={{ uri: d.photo_url }} style={styles.pillPhoto} />
                ) : (
                  <Text style={styles.pillEmoji}>🐾</Text>
                )}
                <Text style={[styles.pillText, active ? styles.pillTextActive : styles.pillTextInactive]} numberOfLines={1}>
                  {d.name}
                </Text>
              </TouchableOpacity>
            );
          })}
          <TouchableOpacity
            style={[styles.pill, styles.pillInactive, styles.addPill]}
            onPress={() => {
              if (!canAddDog(dogs.length)) {
                openPaywall('unlimited_pets');
                return;
              }
              setEditingDog(null);
              setMode('form');
            }}
          >
            <Text style={styles.addPillText}>＋</Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      {loading ? (
        <ActivityIndicator color={theme.primary} style={styles.loading} />
      ) : selectedDog ? (
        <DogDetailScreen
          dog={selectedDog}
          updateDog={updateDog}
          initialAction={initialOpenAction}
          onClearInitialAction={() => setInitialOpenAction(null)}
          onEdit={() => { setEditingDog(selectedDog); setMode('form'); }}
          onDelete={async () => { await deleteDog(selectedDog.id); }}
          tourRefs={{ switcherRef }}
        />
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyTitle}>{t('pets.noPetsYet')}</Text>
          <Text style={styles.emptyText}>{t('pets.noPetsSubtitle')}</Text>
          <TouchableOpacity
            style={styles.emptyButton}
            onPress={() => { setEditingDog(null); setMode('form'); }}
          >
            <Text style={styles.emptyButtonText}>{t('pets.addFirstPet')}</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function makeStyles(theme: ThemeTokens, isDarkMode = false) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.background,
    },
    switcherRow: {
      paddingTop: Platform.OS === 'ios' ? 68 : 56,
      paddingBottom: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.divider,
      backgroundColor: theme.background,
    },
    switcherContent: {
      paddingHorizontal: 16,
      gap: 8,
      alignItems: 'center',
    },
    pill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 7,
      height: 38,
      paddingHorizontal: 14,
      borderRadius: 18,
    },
    pillActive: {
      backgroundColor: theme.primary,
      shadowColor: theme.primary,
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 3,
    },
    pillInactive: {
      backgroundColor: theme.surface,
      borderWidth: 1.5,
      borderColor: theme.border,
    },
    pillPhoto: {
      width: 22,
      height: 22,
      borderRadius: 11,
    },
    pillEmoji: {
      fontSize: 14,
    },
    pillText: {
      fontSize: 13,
      fontWeight: '600',
      maxWidth: 120,
    },
    pillTextActive: {
      color: '#FFFFFF',
      fontWeight: '700',
    },
    pillTextInactive: {
      color: theme.textDark,
    },
    addPill: {
      paddingHorizontal: 14,
      backgroundColor: isDarkMode ? '#281F1A' : '#FFF9EE',
      borderWidth: 1.5,
      borderColor: isDarkMode ? '#4D3627' : '#F6E5CC',
    },
    addPillText: {
      color: theme.primary,
      fontSize: 16,
      fontWeight: '800',
    },
    loading: {
      marginTop: 40,
    },
    emptyState: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: 32,
    },
    emptyTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: theme.textDark,
      marginBottom: 8,
    },
    emptyText: {
      fontSize: 13,
      color: theme.textMuted,
      textAlign: 'center',
      marginBottom: 20,
    },
    emptyButton: {
      backgroundColor: theme.moodSelBg,
      borderRadius: 20,
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    emptyButtonText: {
      color: theme.primary,
      fontSize: 14,
      fontWeight: '600',
    },
  });
}
