import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Share,
} from 'react-native';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors, Gradients } from '../../constants/colors';
import { LoadingView } from '../../components/common/LoadingView';
import { ErrorView } from '../../components/common/ErrorView';
import { SummaryRow } from '../../components/summary/SummaryRow';
import { useSummaryDetails } from '../../hooks/useSummaries';
import { useFavoriteToggle } from '../../hooks/useFavorites';

type SummaryDetailsScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<{ SummaryDetails: { summaryId: string } }, 'SummaryDetails'>;
};

export function SummaryDetailsScreen({ navigation, route }: SummaryDetailsScreenProps) {
  const { summaryId } = route.params;
  const { summary, recommendations, loading, error } = useSummaryDetails(summaryId);
  const { isFavorite, toggle } = useFavoriteToggle(summaryId);

  if (loading) return <LoadingView />;
  if (error || !summary) return <ErrorView message={error ?? 'Summary not found'} />;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Check out "${summary.title}" by ${summary.author} on Tanga!`,
        url: summary.purchaseBookUrl,
      });
    } catch {
      // ignore
    }
  };

  const handleSummaryPress = (id: string) => {
    (navigation as any).push('SummaryDetails', { summaryId: id });
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <Image
            source={{ uri: summary.coverImageUrl }}
            style={styles.coverImage}
            contentFit="cover"
          />
          <Text style={styles.title}>{summary.title}</Text>
          <Text style={styles.author}>{summary.author}</Text>
          <Text style={styles.playingLength}>{summary.playingLength}</Text>

          <View style={styles.actionRow}>
            <TouchableOpacity
              onPress={() =>
                (navigation as any).navigate('AudioFormatSelection', { summaryId, summary })
              }
              style={styles.actionButton}
            >
              <MaterialIcons name="headphones" size={22} color={Colors.yaleBlue} />
              <Text style={styles.actionLabel}>Listen</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                (navigation as any).navigate('ReadSummary', { summaryId })
              }
              style={styles.actionButton}
            >
              <MaterialIcons name="menu-book" size={22} color={Colors.yaleBlue} />
              <Text style={styles.actionLabel}>Read</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() =>
                (navigation as any).navigate('RichInsights', {
                  summaryId,
                  bookCoverUrl: summary.coverImageUrl,
                })
              }
              style={styles.actionButton}
            >
              <MaterialIcons name="auto-awesome" size={22} color={Colors.yaleBlue} />
              <Text style={styles.actionLabel}>Insights</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={handleShare} style={styles.actionButton}>
              <MaterialIcons name="share" size={22} color={Colors.yaleBlue} />
              <Text style={styles.actionLabel}>Share</Text>
            </TouchableOpacity>
          </View>
        </View>

        {summary.keyLearnings.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Key Learnings</Text>
            {summary.keyLearnings.map((learning, index) => (
              <View key={index} style={styles.learningItem}>
                <View style={styles.learningBullet}>
                  <Text style={styles.learningNumber}>{index + 1}</Text>
                </View>
                <Text style={styles.learningText}>{learning}</Text>
              </View>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Introduction</Text>
          <Text style={styles.synopsis}>{summary.synopsis}</Text>
        </View>

        {recommendations.length > 0 && (
          <View style={styles.section}>
            <SummaryRow
              title="You might also like"
              categoryId=""
              summaries={recommendations}
              onSummaryPress={handleSummaryPress}
            />
          </View>
        )}

        <View style={styles.bottomSpacer} />
      </ScrollView>

      <TouchableOpacity
        onPress={() =>
          (navigation as any).navigate('AIPrompts', { summaryId })
        }
        activeOpacity={0.8}
        style={styles.fabContainer}
      >
        <LinearGradient
          colors={Gradients.primary}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.fab}
        >
          <MaterialIcons name="auto-awesome" size={24} color={Colors.white} />
          <Text style={styles.fabText}>Ask Tanga AI</Text>
        </LinearGradient>
      </TouchableOpacity>

      <View style={styles.topBar}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <MaterialIcons name="arrow-back" size={24} color={Colors.navy} />
        </TouchableOpacity>
        <View style={styles.topBarActions}>
          <TouchableOpacity
            onPress={() => (summary ? toggle(summary) : undefined)}
            style={styles.topBarButton}
          >
            <MaterialIcons
              name={isFavorite ? 'bookmark' : 'bookmark-border'}
              size={26}
              color={Colors.silverFoil}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  topBar: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  topBarActions: {
    flexDirection: 'row',
    gap: 8,
  },
  topBarButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerSection: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  coverImage: {
    width: 160,
    height: 220,
    borderRadius: 12,
    backgroundColor: Colors.cultured,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.navy,
    textAlign: 'center',
    marginBottom: 4,
  },
  author: {
    fontSize: 15,
    color: Colors.auroMetalSaurus,
    marginBottom: 4,
  },
  playingLength: {
    fontSize: 13,
    color: Colors.silverFoil,
    marginBottom: 16,
  },
  actionRow: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 8,
  },
  actionButton: {
    alignItems: 'center',
    gap: 4,
  },
  actionLabel: {
    fontSize: 11,
    color: Colors.yaleBlue,
    fontWeight: '500',
  },
  section: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.navy,
    marginBottom: 12,
  },
  learningItem: {
    flexDirection: 'row',
    marginBottom: 10,
    alignItems: 'flex-start',
  },
  learningBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.azureishWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
    marginTop: 2,
  },
  learningNumber: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.yaleBlue,
  },
  learningText: {
    flex: 1,
    fontSize: 14,
    color: Colors.tangaGray,
    lineHeight: 20,
  },
  synopsis: {
    fontSize: 14,
    color: Colors.tangaGray,
    lineHeight: 22,
  },
  bottomSpacer: {
    height: 100,
  },
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    alignSelf: 'center',
  },
  fab: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 56,
    paddingHorizontal: 20,
    borderRadius: 28,
    gap: 8,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  fabText: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.white,
  },
});
