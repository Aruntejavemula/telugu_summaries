import { useState, useEffect, useCallback } from 'react';
import { Favorite, Summary, SummaryId } from '../models/types';
import {
  getFavorites,
  createFavorite,
  deleteFavorite,
  getFavoriteBySummaryId,
  onFavoritesChanged,
} from '../services/favoriteRepository';
import { getCurrentUser, onAuthStateChanged } from '../services/authService';

export function useFavorites() {
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(
    getCurrentUser()?.uid ?? null,
  );

  useEffect(() => {
    const unsubAuth = onAuthStateChanged((firebaseUser) => {
      setUserId(firebaseUser?.uid ?? null);
    });
    return unsubAuth;
  }, []);

  useEffect(() => {
    if (!userId) {
      setFavorites([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onFavoritesChanged(userId, (favs) => {
      setFavorites(favs);
      setLoading(false);
    });

    return unsubscribe;
  }, [userId]);

  return { favorites, loading };
}

export function useFavoriteToggle(summaryId: SummaryId) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [favoriteId, setFavoriteId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [userId, setUserId] = useState<string | null>(
    getCurrentUser()?.uid ?? null,
  );

  useEffect(() => {
    const unsubAuth = onAuthStateChanged((firebaseUser) => {
      setUserId(firebaseUser?.uid ?? null);
    });
    return unsubAuth;
  }, []);

  useEffect(() => {
    if (!userId) {
      setIsFavorite(false);
      setFavoriteId(null);
      return;
    }

    async function check() {
      const fav = await getFavoriteBySummaryId(userId!, summaryId);
      setIsFavorite(!!fav);
      setFavoriteId(fav?.id ?? null);
    }
    check();
  }, [summaryId, userId]);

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
