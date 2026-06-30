import { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export type SummaryId = string;
export type CategoryId = string;
export type FavoriteId = string;
export type UserId = string;

export interface Summary {
  id: SummaryId;
  title: string;
  author: string;
  synopsis: string;
  coverImageUrl: string;
  playingLength: string;
  purchaseBookUrl: string;
  categories: CategoryId[];
  keyLearnings: string[];
  teaserVideoUrl?: string;
}

export interface Category {
  id: CategoryId;
  name: string;
}

export interface Favorite {
  id: FavoriteId;
  title: string;
  author: string;
  coverUrl: string;
  userId: string;
  summaryId: string;
  playingLength: string;
}

export interface User {
  id: UserId;
  fullName: string;
  email: string;
  photoUrl?: string;
  isAnonymous: boolean;
  createdAt?: FirebaseFirestoreTypes.Timestamp;
  subscribedAt?: FirebaseFirestoreTypes.Timestamp;
}

export interface AIPrompt {
  id: string;
  title: string;
  description: string;
}

export interface SubscriptionPlan {
  identifier: string;
  productId: string;
  type: 'monthly' | 'yearly';
  price: {
    formattedValue: string;
    currency: string;
  };
}

export interface SubscriberInfo {
  hasActiveSubscription: boolean;
  expirationDate?: Date;
}

export interface Section {
  category: Category;
  summaries: Summary[];
}

export interface WeeklySummaryModel {
  summary: Summary;
  category: Category;
}

export interface RichInsight {
  summaryId: string;
  insights: InsightItem[];
}

export interface InsightItem {
  number: number;
  title: string;
  description: string;
  illustrationUrl?: string;
  videoUrl?: string;
  keyTakeaways: string[];
}

export type SessionState = 'signedIn' | 'signedOut' | 'anonymous';
