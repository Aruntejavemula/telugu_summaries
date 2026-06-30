import firestore from '@react-native-firebase/firestore';
import { FirestoreCollections } from '../constants/firestore';
import { Summary, SummaryId } from '../models/types';

const { Summaries, WeeklySummary } = FirestoreCollections;

function mapDocToSummary(doc: FirebaseFirestoreTypes.DocumentSnapshot): Summary {
  const data = doc.data();
  if (!data) throw new Error('Summary document has no data');
  return {
    id: doc.id,
    title: data[Summaries.Fields.TITLE] ?? '',
    author: data[Summaries.Fields.AUTHOR] ?? '',
    synopsis: data[Summaries.Fields.SYNOPSIS] ?? '',
    coverImageUrl: data[Summaries.Fields.COVER_IMAGE_URL] ?? '',
    playingLength: data[Summaries.Fields.PLAYING_LENGTH] ?? '',
    purchaseBookUrl: data[Summaries.Fields.PURCHASE_BOOK_URL] ?? '',
    categories: data[Summaries.Fields.CATEGORIES] ?? [],
    keyLearnings: data[Summaries.Fields.KEY_LEARNINGS] ?? [],
    teaserVideoUrl: data[Summaries.Fields.TEASER_VIDEO_URL],
  };
}

import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export async function getSummary(summaryId: SummaryId): Promise<Summary> {
  const doc = await firestore()
    .collection(Summaries.COLLECTION_NAME)
    .doc(summaryId)
    .get();

  if (!doc.exists) throw new Error('Summary not found');
  return mapDocToSummary(doc);
}

export async function getAllSummaries(): Promise<Summary[]> {
  const snapshot = await firestore()
    .collection(Summaries.COLLECTION_NAME)
    .where(Summaries.Fields.IS_VISIBLE, '==', true)
    .get();

  return snapshot.docs.map(mapDocToSummary);
}

export async function getSummariesByCategory(categoryId: string): Promise<Summary[]> {
  const snapshot = await firestore()
    .collection(Summaries.COLLECTION_NAME)
    .where(Summaries.Fields.IS_VISIBLE, '==', true)
    .where(Summaries.Fields.CATEGORIES, 'array-contains', categoryId)
    .get();

  return snapshot.docs.map(mapDocToSummary);
}

export async function getWeeklySummary(): Promise<Summary> {
  const weeklySnapshot = await firestore()
    .collection(WeeklySummary.COLLECTION_NAME)
    .limit(1)
    .get();

  if (weeklySnapshot.empty) throw new Error('No weekly summary found');
  const summaryId = weeklySnapshot.docs[0].id;
  return getSummary(summaryId);
}

export async function getRecommendations(summary: Summary): Promise<Summary[]> {
  const recommendations: Summary[] = [];
  const seenIds = new Set<string>([summary.id]);

  for (const categoryId of summary.categories) {
    const categorySummaries = await getSummariesByCategory(categoryId);
    for (const s of categorySummaries) {
      if (!seenIds.has(s.id)) {
        seenIds.add(s.id);
        recommendations.push(s);
      }
    }
  }

  return recommendations.slice(0, 10);
}

export function searchSummaries(summaries: Summary[], query: string): Summary[] {
  const lowerQuery = query.toLowerCase();
  return summaries.filter(
    (s) =>
      s.title.toLowerCase().includes(lowerQuery) ||
      s.author.toLowerCase().includes(lowerQuery),
  );
}
