export type CategoryId = string;

export interface PredefinedCategoryInfo {
  id: CategoryId;
  name: string;
  topics: string;
  icon: string;
  illustration: string;
}

export const PredefinedCategories: PredefinedCategoryInfo[] = [
  {
    id: 'productivity_and_personal_development',
    name: 'Productivity & Self-Growth',
    topics: 'Personal development, Productivity, Self-improvement, Self-development',
    icon: 'trending-up',
    illustration: 'graphic_personal_goals_checklist',
  },
  {
    id: 'financial_education',
    name: 'Financial Education',
    topics: 'Financial education, Investing, Finance, Money, Wealth',
    icon: 'attach-money',
    illustration: 'graphic_investing_finance',
  },
  {
    id: 'business_career',
    name: 'Business & Career',
    topics: 'Business, Entrepreneurship, Leadership, Career, Professional development',
    icon: 'business-center',
    illustration: 'graphic_business_simple',
  },
  {
    id: 'life_philosophy_psychology',
    name: 'Self-Help',
    topics: 'Psychology, Life Philosophy, Self-help, Lifestyle, Stoicism',
    icon: 'psychology',
    illustration: 'graphic_questions_simple',
  },
];

export function getCategoryById(id: CategoryId): PredefinedCategoryInfo | undefined {
  return PredefinedCategories.find((c) => c.id === id);
}

export function getCategoryName(id: CategoryId): string {
  return getCategoryById(id)?.name ?? id;
}
