import { Summary, Favorite, AIPrompt, InsightItem, Category } from '../models/types';
import { PredefinedCategories } from '../constants/categories';
import summariesJson from '../../assets/summaries.json';

function parseSummariesJson(): Summary[] {
  const entries = Object.entries(summariesJson);
  const categoryIds = PredefinedCategories.map((c) => c.id);

  return entries.map(([key, val], index) => ({
    id: key,
    title: (val as Record<string, string>).title ?? key,
    author: (val as Record<string, string>).author ?? '',
    synopsis: (val as Record<string, string>).synopsis ?? '',
    coverImageUrl: (val as Record<string, string>).coverImageUrl ?? '',
    playingLength: (val as Record<string, string>).playingLength ?? '00:00',
    purchaseBookUrl: '',
    categories: [categoryIds[index % categoryIds.length]],
    keyLearnings: [
      'Focus on small, daily improvements',
      'Build systems instead of setting goals',
      'Environment design matters more than motivation',
    ],
    teaserVideoUrl: undefined,
  }));
}

export const MOCK_SUMMARIES: Summary[] = parseSummariesJson();

export const MOCK_WEEKLY_SUMMARY = MOCK_SUMMARIES[0];

export const MOCK_FAVORITES: Favorite[] = MOCK_SUMMARIES.slice(0, 3).map(
  (s, i) => ({
    id: `fav_${i}`,
    title: s.title,
    author: s.author,
    coverUrl: s.coverImageUrl,
    userId: 'mock_user',
    summaryId: s.id,
    playingLength: s.playingLength,
  }),
);

export const MOCK_AI_PROMPTS: AIPrompt[] = [
  {
    id: 'p1',
    title: 'Key Takeaways',
    description: 'What are the most important lessons from this book?',
  },
  {
    id: 'p2',
    title: 'How to Apply',
    description: 'How can I apply the concepts from this book in my daily life?',
  },
  {
    id: 'p3',
    title: 'Compare & Contrast',
    description: 'How does this book compare to similar books in the genre?',
  },
  {
    id: 'p4',
    title: 'Critique',
    description: "What are the book's strengths and weaknesses?",
  },
];

export const MOCK_INSIGHTS: InsightItem[] = [
  {
    number: 1,
    title: 'The Power of Small Changes',
    description:
      'Tiny changes, when compounded over time, lead to remarkable results. Focus on getting 1% better every day.',
    keyTakeaways: [
      'Small habits compound into big results',
      'Focus on systems, not goals',
      'Identity-based habits are more lasting',
    ],
  },
  {
    number: 2,
    title: 'Environment Design',
    description:
      'Your environment shapes your behavior more than willpower. Design your surroundings to support good habits.',
    keyTakeaways: [
      'Make good habits obvious and easy',
      'Make bad habits invisible and difficult',
      'Use visual cues to trigger desired behaviors',
    ],
  },
  {
    number: 3,
    title: 'The Habit Loop',
    description:
      'Every habit follows a loop: cue, craving, response, reward. Understanding this loop is key to building good habits.',
    keyTakeaways: [
      'Identify your habit cues',
      'Create satisfying rewards',
      'Use habit stacking for consistency',
    ],
  },
];

export const MOCK_CATEGORIES: Category[] = PredefinedCategories.map((c) => ({
  id: c.id,
  name: c.name,
  imageUrl: '',
}));

export const MOCK_USER = {
  uid: 'mock_user',
  displayName: 'Sharon',
  email: 'sharon@tanga.app',
  photoURL: null,
};
