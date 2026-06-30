import firestore from '@react-native-firebase/firestore';
import { FirestoreCollections } from '../constants/firestore';
import { Favorite, FavoriteId, SummaryId } from '../models/types';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

const { Favorites } = FirestoreCollections;

function mapDocToFavorite(doc: FirebaseFirestoreTypes.DocumentSnapshot): Favorite {
  const data = doc.data();
  if (!data) throw new Error('Favorite document has no data');
  return {
    id: doc.id,
    title: data[Favorites.Fields.TITLE] ?? '',
    author: data[Favorites.Fields.AUTHOR] ?? '',
    coverUrl: data[Favorites.Fields.COVER_URL] ?? '',
    userId: data[Favorites.Fields.USER_ID] ?? '',
    summaryId: data[Favorites.Fields.SUMMARY_ID] ?? '',
    playingLength: data[Favorites.Fields.PLAYING_LENGTH] ?? '',
  };
}

export async function createFavorite(favorite: Omit<Favorite, 'id'>): Promise<void> {
  await firestore()
    .collection(Favorites.COLLECTION_NAME)
    .add({
      [Favorites.Fields.TITLE]: favorite.title,
      [Favorites.Fields.AUTHOR]: favorite.author,
      [Favorites.Fields.COVER_URL]: favorite.coverUrl,
      [Favorites.Fields.USER_ID]: favorite.userId,
      [Favorites.Fields.SUMMARY_ID]: favorite.summaryId,
      [Favorites.Fields.PLAYING_LENGTH]: favorite.playingLength,
    });
}

export async function deleteFavorite(favoriteId: FavoriteId): Promise<void> {
  await firestore()
    .collection(Favorites.COLLECTION_NAME)
    .doc(favoriteId)
    .delete();
}

export async function getFavorites(userId: string): Promise<Favorite[]> {
  const snapshot = await firestore()
    .collection(Favorites.COLLECTION_NAME)
    .where(Favorites.Fields.USER_ID, '==', userId)
    .get();

  return snapshot.docs.map(mapDocToFavorite);
}

export async function getFavoriteBySummaryId(
  userId: string,
  summaryId: SummaryId,
): Promise<Favorite | null> {
  const snapshot = await firestore()
    .collection(Favorites.COLLECTION_NAME)
    .where(Favorites.Fields.USER_ID, '==', userId)
    .where(Favorites.Fields.SUMMARY_ID, '==', summaryId)
    .limit(1)
    .get();

  if (snapshot.empty) return null;
  return mapDocToFavorite(snapshot.docs[0]);
}

export function onFavoritesChanged(
  userId: string,
  callback: (favorites: Favorite[]) => void,
): () => void {
  return firestore()
    .collection(Favorites.COLLECTION_NAME)
    .where(Favorites.Fields.USER_ID, '==', userId)
    .onSnapshot((snapshot) => {
      const favorites = snapshot.docs.map(mapDocToFavorite);
      callback(favorites);
    });
}
