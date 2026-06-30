import { useState, useEffect, useCallback } from 'react';
import { Favorite, Summary, SummaryId } from '../models/types';
import { USE_MOCK_DATA } from '../config';
import { MOCK_FAVORITES } from '../mocks/mockData';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>(
    USE_MOCK_DATA ? MOCK_FAVORITES : [],
  );
  const [loading, setLoading] = useState(!USE_MOCK_DATA);

  useEffect(() => {
    if (USE_MOCK_DATA) return;

    let unsubAuth: (() => void) | undefined;

    async function init() {
      try {
        const { onAuthStateChanged } = await import('../services/authService');
        const { onFavoritesChanged } = await import(
          '../services/favoriteRepository'
        );

        unsubAuth = onAuthStateChanged((user: { uid: string } | null) => {
          if (!user) {
            setFavorites([]);
            setLoading(false);
            return;
          }
          onFavoritesChanged(user.uid, (favs: Favorite[]) => {
            setFavorites(favs);
            setLoading(false);
          });
        });
      } catch {
        setLoading(false);
      }
    }
    init();

    return () => unsubAuth?.();
  }, []);

  return { favorites, loading };
}

export function useFavoriteToggle(summaryId: SummaryId) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (USE_MOCK_DATA) {
      const found = MOCK_FAVORITES.find((f) => f.summaryId === summaryId);
      setIsFavorite(!!found);
      setFavoriteId(found?.id ?? null);
      return;
    }

    async function check() {
      try {
        const { getCurrentUser } = await import('../services/authService');
        const { getFavoriteBySummaryId } = await import(
          '../services/favoriteRepository'
        );
        const user = getCurrentUser();
        if (!user) return;
        const fav = await getFavoriteBySummaryId(user.uid, summaryId);
        setIsFavorite(!!fav);
        setFavoriteId(fav?.id ?? null);
      } catch {
        // silently fail
      }
    }
    check();
  }, [summaryId]);

  const toggle = useCallback(
    async (summary: Summary) => {
      if (USE_MOCK_DATA) {
        setIsFavorite((prev) => !prev);
        return;
      }

      setLoading(true);
      try {
        const { getCurrentUser } = await import('../services/authService');
        const { createFavorite, deleteFavorite } = await import(
          '../services/favoriteRepository'
        );
        const user = getCurrentUser();
        if (!user) return;

        if (isFavorite && favoriteId) {
          await deleteFavorite(favoriteId);
          setIsFavorite(false);
          setFavoriteId(null);
        } else {
          await createFavorite({
            title: summary.title,
            author: summary.author,
            coverUrl: summary.coverImageUrl,
            userId: user.uid,
            summaryId: summary.id,
            playingLength: summary.playingLength,
          });
          setIsFavorite(true);
        }
      } catch {
        // silently fail
      } finally {
        setLoading(false);
      }
    },
    [isFavorite, favoriteId],
  );

  return { isFavorite, toggle, loading };
}
