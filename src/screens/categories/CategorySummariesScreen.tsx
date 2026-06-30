import React from 'react';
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
import { SummaryGrid } from '../../components/summary/SummaryGrid';
import { LoadingView } from '../../components/common/LoadingView';
import { ErrorView } from '../../components/common/ErrorView';
import { useCategorySummaries } from '../../hooks/useSummaries';

type CategorySummariesScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, object>>;
  route: RouteProp<
    { CategorySummaries: { categoryId: string; title: string } },
    'CategorySummaries'
  >;
};

export function CategorySummariesScreen({
  navigation,
  route,
}: CategorySummariesScreenProps) {
  const { categoryId, title } = route.params;
  const { summaries, loading, error } = useCategorySummaries(categoryId);

  const handleSummaryPress = (summaryId: string) => {
    (navigation as any).navigate('SummaryDetails', { summaryId });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color={Colors.navy} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <View style={{ width: 24 }} />
      </View>

      {loading ? (
        <LoadingView />
      ) : error ? (
        <ErrorView message={error} />
      ) : (
        <ScrollView showsVerticalScrollIndicator={false}>
          <SummaryGrid summaries={summaries} onSummaryPress={handleSummaryPress} />
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cultured,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 16,
    paddingBottom: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.cultured,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.navy,
  },
});
