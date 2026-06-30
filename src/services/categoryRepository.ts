import firestore from '@react-native-firebase/firestore';
import { FirestoreCollections } from '../constants/firestore';
import { Category } from '../models/types';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

const { Categories } = FirestoreCollections;

function mapDocToCategory(doc: FirebaseFirestoreTypes.DocumentSnapshot): Category {
  const data = doc.data();
  if (!data) throw new Error('Category document has no data');
  return {
    id: doc.id,
    name: data[Categories.Fields.NAME] ?? '',
  };
}

export async function getAllCategories(): Promise<Category[]> {
  const snapshot = await firestore()
    .collection(Categories.COLLECTION_NAME)
    .get();

  return snapshot.docs.map(mapDocToCategory);
}
