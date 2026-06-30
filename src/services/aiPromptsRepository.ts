import firestore from '@react-native-firebase/firestore';
import { FirestoreCollections } from '../constants/firestore';
import { AIPrompt } from '../models/types';

const { AIPrompts } = FirestoreCollections;

export async function getAIPrompts(): Promise<AIPrompt[]> {
  const snapshot = await firestore()
    .collection(AIPrompts.COLLECTION_NAME)
    .get();

  const prompts: AIPrompt[] = [];
  for (const doc of snapshot.docs) {
    const data = doc.data();
    const promptList = data[AIPrompts.Fields.PROMPTS];
    if (Array.isArray(promptList)) {
      for (const p of promptList) {
        prompts.push({
          id: p[AIPrompts.Fields.ID] ?? doc.id,
          title: p[AIPrompts.Fields.TITLE] ?? '',
          description: p[AIPrompts.Fields.DESCRIPTION] ?? '',
        });
      }
    }
  }

  return prompts;
}
