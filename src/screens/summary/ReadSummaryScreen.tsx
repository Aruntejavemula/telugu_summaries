import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { Colors } from '../../constants/colors';
import { LoadingView } from '../../components/common/LoadingView';
import { useSummaryDetails } from '../../hooks/useSummaries';
import { USE_MOCK_DATA } from '../../config';

type ReadSummaryScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<{ ReadSummary: { summaryId: string } }, 'ReadSummary'>;
};

export function ReadSummaryScreen({ navigation, route }: ReadSummaryScreenProps) {
  const { summaryId } = route.params;
  const { summary, loading } = useSummaryDetails(summaryId);
  const [content, setContent] = useState<string | null>(null);
  const [contentLoading, setContentLoading] = useState(true);
  const [fontSize, setFontSize] = useState(16);

  useEffect(() => {
    async function loadContent() {
      try {
        if (USE_MOCK_DATA) {
          setContent(summary?.synopsis ?? 'Content not available');
        } else {
          const storage = (await import('@react-native-firebase/storage')).default;
          const url = await storage()
            .ref(`summaries/${summaryId}.txt`)
            .getDownloadURL();
          const response = await fetch(url);
          const text = await response.text();
          setContent(text);
        }
      } catch {
        setContent(summary?.synopsis ?? 'Content not available');
      } finally {
        setContentLoading(false);
      }
    }
    if (summaryId) loadContent();
  }, [summaryId, summary?.synopsis]);

  if (loading || contentLoading) return <LoadingView />;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={Colors.navy} />
        </TouchableOpacity>
        <Text style={styles.headerTitle} numberOfLines={1}>
          {summary?.title ?? 'Reading'}
        </Text>
        <View style={styles.fontControls}>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.max(12, s - 2))}
            style={styles.fontButton}
          >
            <Text style={styles.fontButtonText}>A-</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setFontSize((s) => Math.min(28, s + 2))}
            style={styles.fontButton}
          >
            <Text style={styles.fontButtonTextLarge}>A+</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.content}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        <Text style={[styles.bodyText, { fontSize }]}>{content}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cultured,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: Colors.navy,
    marginLeft: 12,
  },
  fontControls: {
    flexDirection: 'row',
    gap: 8,
  },
  fontButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: Colors.cultured,
    justifyContent: 'center',
    alignItems: 'center',
  },
  fontButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.navy,
  },
  fontButtonTextLarge: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.navy,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 60,
  },
  bodyText: {
    color: Colors.tangaGray,
    lineHeight: 28,
  },
});
