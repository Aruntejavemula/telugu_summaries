import { useState, useEffect, useCallback } from 'react';
import { Favorite, Summary, SummaryId } from '../models/types';
import {
  getFavorites,
  createFavorite,
  deleteFavorite,
  getFavoriteBySummaryId,
  onFavoritesChanged,
} from '../services/favoriteRepository';
import { getCurrentUser } from '../services/authService';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) {
      setLoading(false);
      return;
    }

    const unsubscribe = onFavoritesChanged(user.uid, (favs) => {
      setFavorites(favs);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  return { favorites, loading };
}

export function useFavoriteToggle(summaryId: SummaryId) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const user = getCurrentUser();
    if (!user) return;

    async function check() {
      const fav = await getFavoriteBySummaryId(user!.uid, summaryId);
      setIsFavorite(!!fav);
      setFavoriteId(fav?.id ?? null);
    }
    check();
  }, [summaryId]);

  const toggle = useCallback(
    async (summary: Summary) => {
      const user = getCurrentUser();
      if (!user) return;

      setLoading(true);
      try {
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
