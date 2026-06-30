import { Summary } from '../models/types';

export type RootStackParamList = {
  Landing: undefined;
  Onboarding: undefined;
  Auth: undefined;
  Main: undefined;
  SummaryDetails: { summaryId: string };
  ReadSummary: { summaryId: string };
  AudioFormatSelection: { summaryId: string; summary: Summary };
  AudioPlayer: { summaryId: string; summary: Summary; format: 'podcast' | 'audiobook' };
  AIPrompts: { summaryId: string };
  CategorySummaries: { categoryId: string; title: string };
  RichInsights: { summaryId: string; bookCoverUrl: string };
  Subscriptions: undefined;
  Search: undefined;
};

export type MainTabParamList = {
  HomeTab: undefined;
  LibraryTab: undefined;
  ProfileTab: undefined;
};
