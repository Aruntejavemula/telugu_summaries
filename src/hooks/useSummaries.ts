import { useState, useEffect, useCallback } from 'react';
import { Summary, Section, WeeklySummaryModel, Category } from '../models/types';
import {
  getAllSummaries,
  getWeeklySummary,
  getSummariesByCategory,
  getSummary,
  getRecommendations,
  searchSummaries,
} from '../services/summaryRepository';
import { getAllCategories } from '../services/categoryRepository';
import { getCategoryById } from '../constants/categories';

export function useAllSummaries() {
  const [summaries, setSummaries] = useState<Summary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await getAllSummaries();
      setSummaries(result);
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
  const [weeklySummary, setWeeklySummary] = useState<WeeklySummaryModel | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const [allSummaries, categories, weekly] = await Promise.all([
        getAllSummaries(),
        getAllCategories(),
        getWeeklySummary().catch(() => null),
      ]);

      const sectionList: Section[] = categories.map((cat: Category) => ({
        category: cat,
        summaries: allSummaries.filter((s) => s.categories.includes(cat.id)),
      })).filter((s: Section) => s.summaries.length > 0);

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
      setError(err instanceof Error ? err.message : 'Failed to load home data');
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
        const result = await getSummary(summaryId);
        if (cancelled) return;
        setSummary(result);

        const recs = await getRecommendations(result);
        if (cancelled) return;
        setRecommendations(recs);
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load summary');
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
        const summaries = await getAllSummaries();
        setAllSummaries(summaries);
        setResults(summaries);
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
      filtered = filtered.filter((s) => s.categories.includes(selectedCategory));
    }

    if (query.trim()) {
      filtered = searchSummaries(filtered, query);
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
        const result = await getSummariesByCategory(categoryId);
        setSummaries(result);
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
