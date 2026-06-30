import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Dimensions,
  StyleSheet,
  ViewToken,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { LoadingView } from '../../components/common/LoadingView';
import { ErrorView } from '../../components/common/ErrorView';
import { InsightItem } from '../../models/types';
import { USE_MOCK_DATA } from '../../config';
import { MOCK_INSIGHTS } from '../../mocks/mockData';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

type RichInsightsScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<
    { RichInsights: { summaryId: string; bookCoverUrl: string } },
    'RichInsights'
  >;
};

export function RichInsightsScreen({ navigation, route }: RichInsightsScreenProps) {
  const { summaryId, bookCoverUrl } = route.params;
  const [insights, setInsights] = useState<InsightItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(0);

  useEffect(() => {
    async function load() {
      try {
        if (USE_MOCK_DATA) {
          setInsights(MOCK_INSIGHTS);
        } else {
          const { getRichInsights } = await import('../../services/richInsightsRepository');
          const result = await getRichInsights(summaryId);
          setInsights(result);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load insights');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [summaryId]);

  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ViewToken[] }) => {
      if (viewableItems.length > 0 && viewableItems[0].index !== null) {
        setCurrentPage(viewableItems[0].index);
      }
    },
  ).current;

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LoadingView />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.loadingContainer}>
        <ErrorView message={error} />
      </View>
    );
  }

  if (insights.length === 0) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.noInsightsText}>No insights available</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={() => navigation.goBack()}
        style={styles.backButton}
      >
        <MaterialIcons name="chevron-left" size={24} color={Colors.white} />
      </TouchableOpacity>

      <FlatList
        data={insights}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        keyExtractor={(_, index) => index.toString()}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ viewAreaCoveragePercentThreshold: 50 }}
        renderItem={({ item }) => (
          <View style={styles.page}>
            <View style={styles.pageContent}>
              {item.illustrationUrl ? (
                <Image
                  source={{ uri: item.illustrationUrl }}
                  style={styles.illustration}
                  contentFit="cover"
                />
              ) : (
                <Image
                  source={{ uri: bookCoverUrl }}
                  style={styles.bookCover}
                  contentFit="cover"
                />
              )}
              <Text style={styles.insightNumber}>
                Insight {item.number}
              </Text>
              <Text style={styles.insightTitle}>{item.title}</Text>
              <Text style={styles.insightDescription}>{item.description}</Text>

              {item.keyTakeaways.length > 0 && (
                <View style={styles.takeawaysContainer}>
                  <Text style={styles.takeawaysTitle}>Key Takeaways</Text>
                  {item.keyTakeaways.map((takeaway, idx) => (
                    <View key={idx} style={styles.takeawayItem}>
                      <Text style={styles.takeawayBullet}>*</Text>
                      <Text style={styles.takeawayText}>{takeaway}</Text>
                    </View>
                  ))}
                </View>
              )}
            </View>
          </View>
        )}
      />

      <View style={styles.pagination}>
        {insights.map((_, index) => (
          <View
            key={index}
            style={[styles.paginationDot, index === currentPage && styles.activeDot]}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#11487A',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#11487A',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 16,
    zIndex: 10,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  page: {
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
    justifyContent: 'center',
  },
  pageContent: {
    padding: 24,
    alignItems: 'center',
  },
  illustration: {
    width: SCREEN_WIDTH - 48,
    height: 200,
    borderRadius: 16,
    marginBottom: 24,
  },
  bookCover: {
    width: 120,
    height: 160,
    borderRadius: 12,
    marginBottom: 24,
  },
  insightNumber: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.babyBlueEyes,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 8,
  },
  insightTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.white,
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 32,
  },
  insightDescription: {
    fontSize: 15,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  takeawaysContainer: {
    alignSelf: 'stretch',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    padding: 16,
  },
  takeawaysTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.white,
    marginBottom: 10,
  },
  takeawayItem: {
    flexDirection: 'row',
    marginBottom: 6,
  },
  takeawayBullet: {
    color: Colors.babyBlueEyes,
    marginRight: 8,
    fontWeight: '700',
  },
  takeawayText: {
    flex: 1,
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 18,
  },
  noInsightsText: {
    color: Colors.white,
    fontSize: 16,
  },
  pagination: {
    position: 'absolute',
    bottom: 50,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  paginationDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  activeDot: {
    backgroundColor: Colors.white,
    width: 20,
  },
});
