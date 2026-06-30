import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Gradients } from '../../constants/colors';
import { ProfileImage } from '../../components/common/ProfileImage';
import { HomeShimmer } from '../../components/common/ShimmerLoader';
import { ErrorView } from '../../components/common/ErrorView';
import { SummaryRow } from '../../components/summary/SummaryRow';
import { TagView } from '../../components/common/TagView';
import { useHomeData } from '../../hooks/useSummaries';
import { useAuth } from '../../hooks/useAuth';
import { getCategoryById } from '../../constants/categories';
import { CategoryId } from '../../models/types';

type HomeScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function HomeScreen({ navigation }: HomeScreenProps) {
  const { sections, weeklySummary, loading, error, reload } = useHomeData();
  const { user } = useAuth();

  const firstName = user?.displayName?.split(' ')[0] ?? 'Anonymous';
  const photoUrl = user?.photoURL ?? undefined;

  const handleSummaryPress = (summaryId: string) => {
    (navigation as any).navigate('SummaryDetails', { summaryId });
  };

  const handleSeeAllPress = (categoryId: CategoryId, title: string) => {
    (navigation as any).navigate('CategorySummaries', { categoryId, title });
  };

  if (loading) return <HomeShimmer />;
  if (error) return <ErrorView message={error} onRetry={reload} />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => (navigation as any).navigate('Search')}
          style={styles.searchButton}
        >
          <MaterialIcons name="search" size={24} color={Colors.yaleBlue} />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => (navigation as any).navigate('ProfileTab')}>
          <ProfileImage url={photoUrl} size={40} />
        </TouchableOpacity>
      </View>

      <View style={styles.greeting}>
        <Text style={styles.greetingHey}>Hey, </Text>
        <Text style={styles.greetingName}>{firstName}</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {weeklySummary && (
          <TouchableOpacity
            onPress={() => handleSummaryPress(weeklySummary.summary.id)}
            activeOpacity={0.8}
            style={styles.weeklyContainer}
          >
            <LinearGradient
              colors={Gradients.primary}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.weeklyCard}
            >
              <View>
                <TagView title={weeklySummary.category.name} />
                <Text style={styles.weeklyTitle}>Your Free Weekly Summary</Text>
                <View style={styles.weeklyCtaRow}>
                  <Text style={styles.weeklyCta}>Check It Out Now!</Text>
                  <MaterialIcons name="arrow-forward" size={16} color={Colors.white} />
                </View>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {sections.map((section) => (
          <SummaryRow
            key={section.category.id}
            title={section.category.name}
            categoryId={section.category.id}
            summaries={section.summaries}
            onSummaryPress={handleSummaryPress}
            onSeeAllPress={handleSeeAllPress}
          />
        ))}

        <View style={styles.bottomSpacer} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cultured,
    paddingHorizontal: 14,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    marginBottom: 16,
  },
  searchButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  greeting: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  greetingHey: {
    fontSize: 18,
    color: Colors.auroMetalSaurus,
  },
  greetingName: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.yaleBlue,
  },
  weeklyContainer: {
    marginBottom: 24,
  },
  weeklyCard: {
    borderRadius: 16,
    padding: 20,
    minHeight: 130,
    justifyContent: 'center',
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },
  weeklyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.white,
    marginTop: 10,
    marginBottom: 12,
  },
  weeklyCtaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  weeklyCta: {
    fontSize: 12,
    color: Colors.white,
  },
  bottomSpacer: {
    height: 80,
  },
});
