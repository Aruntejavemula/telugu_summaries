import firestore from '@react-native-firebase/firestore';
import { FirestoreCollections } from '../constants/firestore';
import { InsightItem } from '../models/types';

const { RichInsights } = FirestoreCollections;

export async function getRichInsights(summaryId: string): Promise<InsightItem[]> {
  const snapshot = await firestore()
    .collection(RichInsights.COLLECTION_NAME)
    .where(RichInsights.Fields.SUMMARY_ID, '==', summaryId)
    .get();

  if (snapshot.empty) return [];

  const doc = snapshot.docs[0];
  const data = doc.data();
  const insights = data[RichInsights.Fields.INSIGHTS];

  if (!Array.isArray(insights)) return [];

  return insights.map((item: Record<string, unknown>) => ({
    number: (item[RichInsights.Fields.NUMBER] as number) ?? 0,
    title: (item[RichInsights.Fields.TITLE] as string) ?? '',
    description: (item[RichInsights.Fields.DESCRIPTION] as string) ?? '',
    illustrationUrl: item[RichInsights.Fields.ILLUSTRATION_URL] as string | undefined,
    videoUrl: item[RichInsights.Fields.VIDEO_URL] as string | undefined,
    keyTakeaways: (item[RichInsights.Fields.KEY_TAKEAWAYS] as string[]) ?? [],
  }));
}
