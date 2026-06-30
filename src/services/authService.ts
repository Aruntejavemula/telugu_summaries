import { Platform } from 'react-native';
import auth, { FirebaseAuthTypes } from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import * as AppleAuthentication from 'expo-apple-authentication';
import { FirestoreCollections } from '../constants/firestore';
import { User, SessionState } from '../models/types';

GoogleSignin.configure({
  webClientId: 'YOUR_WEB_CLIENT_ID',
});

function mapFirebaseUser(fbUser: FirebaseAuthTypes.User): User {
  return {
    id: fbUser.uid,
    fullName: fbUser.displayName ?? '',
    email: fbUser.email ?? '',
    photoUrl: fbUser.photoURL ?? undefined,
    isAnonymous: fbUser.isAnonymous,
    createdAt: undefined,
    subscribedAt: undefined,
  };
}

export function getSessionState(user: FirebaseAuthTypes.User | null): SessionState {
  if (!user) return 'signedOut';
  if (user.isAnonymous) return 'anonymous';
  return 'signedIn';
}

export async function signInWithGoogle(): Promise<User> {
  await GoogleSignin.hasPlayServices();
  const response = await GoogleSignin.signIn();
  if (!response.data?.idToken) {
    throw new Error('Google Sign-In failed: no idToken');
  }
  const googleCredential = auth.GoogleAuthProvider.credential(response.data.idToken);
  const userCredential = await auth().signInWithCredential(googleCredential);
  const user = mapFirebaseUser(userCredential.user);
  await saveUserToFirestore(user);
  return user;
}

export async function signInWithApple(): Promise<User> {
  if (Platform.OS !== 'ios') {
    throw new Error('Apple Sign-In is only available on iOS');
  }
  const credential = await AppleAuthentication.signInAsync({
    requestedScopes: [
      AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
      AppleAuthentication.AppleAuthenticationScope.EMAIL,
    ],
  });

  if (!credential.identityToken) {
    throw new Error('Apple Sign-In failed: no identityToken');
  }

  const appleCredential = auth.AppleAuthProvider.credential(
    credential.identityToken,
    credential.authorizationCode ?? undefined,
  );
  const userCredential = await auth().signInWithCredential(appleCredential);
  const user = mapFirebaseUser(userCredential.user);

  if (credential.fullName) {
    const fullName = [credential.fullName.givenName, credential.fullName.familyName]
      .filter(Boolean)
      .join(' ');
    if (fullName) {
      user.fullName = fullName;
    }
  }

  await saveUserToFirestore(user);
  return user;
}

export async function signInAnonymously(): Promise<User> {
  const userCredential = await auth().signInAnonymously();
  return mapFirebaseUser(userCredential.user);
}

export async function signOut(): Promise<void> {
  await auth().signOut();
}

export async function deleteAccount(): Promise<void> {
  const user = auth().currentUser;
  if (!user) throw new Error('No user signed in');

  const userDoc = firestore()
    .collection(FirestoreCollections.Users.COLLECTION_NAME)
    .doc(user.uid);
  await userDoc.delete();

  const favoritesSnapshot = await firestore()
    .collection(FirestoreCollections.Favorites.COLLECTION_NAME)
    .where(FirestoreCollections.Favorites.Fields.USER_ID, '==', user.uid)
    .get();

  const batch = firestore().batch();
  favoritesSnapshot.docs.forEach((doc) => batch.delete(doc.ref));
  await batch.commit();

  await user.delete();
}

async function saveUserToFirestore(user: User): Promise<void> {
  const userRef = firestore()
    .collection(FirestoreCollections.Users.COLLECTION_NAME)
    .doc(user.id);

  const doc = await userRef.get();
  if (!doc.exists) {
    await userRef.set({
      [FirestoreCollections.Users.Fields.UID]: user.id,
      [FirestoreCollections.Users.Fields.FULL_NAME]: user.fullName,
      [FirestoreCollections.Users.Fields.EMAIL]: user.email,
      [FirestoreCollections.Users.Fields.PHOTO_URL]: user.photoUrl ?? null,
      [FirestoreCollections.Users.Fields.CREATED_AT]: firestore.FieldValue.serverTimestamp(),
    });
  }
}

export function onAuthStateChanged(
  callback: (user: FirebaseAuthTypes.User | null) => void,
): () => void {
  return auth().onAuthStateChanged(callback);
}

export function getCurrentUser(): FirebaseAuthTypes.User | null {
  return auth().currentUser;
}
