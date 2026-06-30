import firebase from '@react-native-firebase/app';
import auth from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import storage from '@react-native-firebase/storage';

export { firebase, auth, firestore, storage };

export function getFirestore() {
  return firestore();
}

export function getAuth() {
  return auth();
}

export function getStorage() {
  return storage();
}
