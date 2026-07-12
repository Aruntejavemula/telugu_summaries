import { initializeApp, getApps, getApp, FirebaseApp } from "firebase/app";
import { getAuth, Auth } from "firebase/auth";
import { getFirestore, Firestore } from "firebase/firestore";

import { env } from "@/config/env";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;

function hasFirebaseConfig(): boolean {
  return Boolean(env.firebase.apiKey && env.firebase.projectId);
}

export function initFirebase(): boolean {
  if (!hasFirebaseConfig()) {
    return false;
  }

  if (!getApps().length) {
    app = initializeApp(env.firebase);
  } else {
    app = getApp();
  }

  auth = getAuth(app);
  firestore = getFirestore(app);
  return true;
}

export function getFirebaseAuth(): Auth {
  if (!auth) {
    throw new Error("Firebase Auth is not initialized. Call initFirebase() first.");
  }
  return auth;
}

export function getFirebaseFirestore(): Firestore {
  if (!firestore) {
    throw new Error("Firestore is not initialized. Call initFirebase() first.");
  }
  return firestore;
}
