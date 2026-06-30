import { useState, useEffect, useCallback } from 'react';
import { Summary, Section, WeeklySummaryModel, Category } from '../models/types';
import { USE_MOCK_DATA } from '../config';
import {
  MOCK_SUMMARIES,
  MOCK_WEEKLY_SUMMARY,
  MOCK_CATEGORIES,
} from '../mocks/mockData';
import { getCategoryById, PredefinedCategories } from '../constants/categories';

function mockSearchSummaries(summaries: Summary[], query: string): Summary[] {
  const lower = query.toLowerCase();
  return summaries.filter(
    (s) =>
      s.title.toLowerCase().includes(lower) ||
      s.author.toLowerCase().includes(lower),
  );
}

export function useAllSummaries() {
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      if (USE_MOCK_DATA) {
        setSummaries(MOCK_SUMMARIES);
      } else {
        const { getAllSummaries } = await import('../services/summaryRepository');
        const result = await getAllSummaries();
        setSummaries(result);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load summaries');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { summaries, loading, error, reload: load };
}

export function useHomeData() {
  const [sections, setSections] = useState<Section[]>([]);
  const [weeklySummary, setWeeklySummary] = useState<WeeklySummaryModel | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      let allSummaries: Summary[];
      let categories: Category[];
      let weekly: Summary | null;

      if (USE_MOCK_DATA) {
        allSummaries = MOCK_SUMMARIES;
        categories = MOCK_CATEGORIES;
        weekly = MOCK_WEEKLY_SUMMARY;
      } else {
        const { getAllSummaries, getWeeklySummary } = await import(
          '../services/summaryRepository'
        );
        const { getAllCategories } = await import(
          '../services/categoryRepository'
        );
        [allSummaries, categories, weekly] = await Promise.all([
          getAllSummaries(),
          getAllCategories(),
          getWeeklySummary().catch(() => null),
        ]);
      }

      const sectionList: Section[] = categories
        .map((cat: Category) => ({
          category: cat,
          summaries: allSummaries.filter((s) =>
            s.categories.includes(cat.id),
          ),
        }))
        .filter((s: Section) => s.summaries.length > 0);

      setSections(sectionList);

      if (weekly) {
        const catInfo = getCategoryById(weekly.categories[0]);
        setWeeklySummary({
          summary: weekly,
          category: {
            id: weekly.categories[0] ?? '',
            name: catInfo?.name ?? '',
          },
        });
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load home data',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { sections, weeklySummary, loading, error, reload: load };
}

export function useSummaryDetails(summaryId: string) {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [recommendations, setRecommendations] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        setLoading(true);

        if (USE_MOCK_DATA) {
          const found = MOCK_SUMMARIES.find((s) => s.id === summaryId);
          if (cancelled) return;
          setSummary(found ?? null);
          setRecommendations(
            MOCK_SUMMARIES.filter((s) => s.id !== summaryId).slice(0, 5),
          );
        } else {
          const { getSummary, getRecommendations } = await import(
            '../services/summaryRepository'
          );
          const result = await getSummary(summaryId);
          if (cancelled) return;
          setSummary(result);
          const recs = await getRecommendations(result);
          if (cancelled) return;
          setRecommendations(recs);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : 'Failed to load summary',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [summaryId]);

  return { summary, recommendations, loading, error };
}

export function useSearchSummaries() {
  const [allSummaries, setAllSummaries] = useState<Summary[]>([]);
  const [results, setResults] = useState<Summary[]>([]);
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        if (USE_MOCK_DATA) {
          setAllSummaries(MOCK_SUMMARIES);
          setResults(MOCK_SUMMARIES);
        } else {
          const { getAllSummaries } = await import(
            '../services/summaryRepository'
          );
          const summaries = await getAllSummaries();
          setAllSummaries(summaries);
          setResults(summaries);
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    let filtered = allSummaries;

    if (selectedCategory) {
      filtered = filtered.filter((s) =>
        s.categories.includes(selectedCategory),
      );
    }

    if (query.trim()) {
      filtered = mockSearchSummaries(filtered, query);
    }

    setResults(filtered);
  }, [query, selectedCategory, allSummaries]);

  const toggleCategory = useCallback((categoryId: string) => {
    setSelectedCategory((prev) => (prev === categoryId ? null : categoryId));
  }, []);

  return { results, query, setQuery, selectedCategory, toggleCategory, loading };
}

export function useCategorySummaries(categoryId: string) {
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function load() {
      try {
        setLoading(true);
        if (USE_MOCK_DATA) {
          setSummaries(
            MOCK_SUMMARIES.filter((s) => s.categories.includes(categoryId)),
          );
        } else {
          const { getSummariesByCategory } = await import(
            '../services/summaryRepository'
          );
          const result = await getSummariesByCategory(categoryId);
          setSummaries(result);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [categoryId]);

  return { summaries, loading, error };
}
