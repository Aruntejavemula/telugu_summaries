import firestore from '@react-native-firebase/firestore';
import { FirestoreCollections } from '../constants/firestore';
import { User } from '../models/types';
import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

const { Users } = FirestoreCollections;

export async function getUser(userId: string): Promise<User | null> {
  const doc = await firestore()
    .collection(Users.COLLECTION_NAME)
    .doc(userId)
    .get();

  if (!doc.exists) return null;
  return mapDocToUser(doc);
}

function mapDocToUser(doc: FirebaseFirestoreTypes.DocumentSnapshot): User {
  const data = doc.data();
  if (!data) throw new Error('User document has no data');
  return {
    id: doc.id,
    fullName: data[Users.Fields.FULL_NAME] ?? '',
    email: data[Users.Fields.EMAIL] ?? '',
    photoUrl: data[Users.Fields.PHOTO_URL] ?? undefined,
    isAnonymous: false,
    createdAt: data[Users.Fields.CREATED_AT],
    subscribedAt: data[Users.Fields.SUBSCRIBED_AT],
  };
}
