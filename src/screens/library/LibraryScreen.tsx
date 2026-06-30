import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Image } from 'expo-image';
import { MaterialIcons } from '@expo/vector-icons';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors } from '../../constants/colors';
import { LoadingView } from '../../components/common/LoadingView';
import { useFavorites } from '../../hooks/useFavorites';
import { Favorite } from '../../models/types';

type LibraryScreenProps = {
  navigation: NativeStackNavigationProp<Record<string, undefined>>;
};

export function LibraryScreen({ navigation }: LibraryScreenProps) {
  const { favorites, loading } = useFavorites();

  const handlePress = (summaryId: string) => {
    (navigation as any).navigate('SummaryDetails', { summaryId });
  };

  if (loading) return <LoadingView />;

  if (favorites.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <View style={styles.emptyIconContainer}>
          <MaterialIcons name="bookmark-outline" size={64} color={Colors.yaleBlue} />
        </View>
        <Text style={styles.emptyTitle}>Your Library is Empty</Text>
        <Text style={styles.emptyMessage}>
          Save summaries to your library by tapping the bookmark icon on any summary
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.screenTitle}>My Library</Text>
      <FlatList
        data={favorites}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <FavoriteItem favorite={item} onPress={handlePress} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

function FavoriteItem({
  favorite,
  onPress,
}: {
  favorite: Favorite;
  onPress: (summaryId: string) => void;
}) {
  return (
    <TouchableOpacity
      style={styles.favoriteItem}
      onPress={() => onPress(favorite.summaryId)}
      activeOpacity={0.7}
    >
      <Image
        source={{ uri: favorite.coverUrl }}
        style={styles.favoriteCover}
        contentFit="cover"
      />
      <View style={styles.favoriteInfo}>
        <Text style={styles.favoriteTitle} numberOfLines={2}>
          {favorite.title}
        </Text>
        <Text style={styles.favoriteAuthor} numberOfLines={1}>
          {favorite.author}
        </Text>
        <View style={styles.favoriteMeta}>
          <MaterialIcons name="headphones" size={14} color={Colors.auroMetalSaurus} />
          <Text style={styles.favoriteLength}>{favorite.playingLength}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.cultured,
  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: Colors.navy,
    paddingHorizontal: 16,
    paddingTop: 56,
    marginBottom: 12,
  },
  list: {
    padding: 16,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    backgroundColor: Colors.cultured,
  },
  emptyIconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: Colors.azureishWhite,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.navy,
    marginBottom: 8,
  },
  emptyMessage: {
    fontSize: 14,
    color: Colors.auroMetalSaurus,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  favoriteItem: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    shadowColor: Colors.black,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 1,
  },
  favoriteCover: {
    width: 80,
    height: 110,
    borderRadius: 8,
    backgroundColor: Colors.cultured,
  },
  favoriteInfo: {
    flex: 1,
    marginLeft: 12,
    justifyContent: 'center',
  },
  favoriteTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.navy,
    marginBottom: 4,
    lineHeight: 20,
  },
  favoriteAuthor: {
    fontSize: 13,
    color: Colors.auroMetalSaurus,
    marginBottom: 8,
  },
  favoriteMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  favoriteLength: {
    fontSize: 12,
    color: Colors.auroMetalSaurus,
  },
});
