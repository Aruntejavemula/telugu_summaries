import { useState, useEffect, useCallback } from 'react';
import { SessionState } from '../models/types';
import { USE_MOCK_DATA } from '../config';
import { MOCK_USER } from '../mocks/mockData';

interface MockUser {
  uid: string;
  displayName: string | null;
  email: string | null;
  photoURL: string | null;
}

interface AuthState {
  user: MockUser | null;
  sessionState: SessionState;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: USE_MOCK_DATA ? MOCK_USER : null,
    sessionState: USE_MOCK_DATA ? 'signedIn' : 'signedOut',
    loading: !USE_MOCK_DATA,
    error: null,
  });

  useEffect(() => {
    if (USE_MOCK_DATA) return;

    let unsubscribe: (() => void) | undefined;

    async function init() {
      try {
        const { onAuthStateChanged, getSessionState } = await import(
          '../services/authService'
        );
        unsubscribe = onAuthStateChanged((user: MockUser | null) => {
          setState({
            user,
            sessionState: getSessionState(user),
            loading: false,
            error: null,
          });
        });
      } catch {
        setState((prev) => ({ ...prev, loading: false }));
      }
    }
    init();

    return () => unsubscribe?.();
  }, []);

  const handleSignInWithGoogle = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setState({
        user: MOCK_USER,
        sessionState: 'signedIn',
        loading: false,
        error: null,
      });
      return;
    }
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const { signInWithGoogle } = await import('../services/authService');
      await signInWithGoogle();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Sign in failed',
      }));
    }
  }, []);

  const handleSignInWithApple = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setState({
        user: MOCK_USER,
        sessionState: 'signedIn',
        loading: false,
        error: null,
      });
      return;
    }
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const { signInWithApple } = await import('../services/authService');
      await signInWithApple();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Sign in failed',
      }));
    }
  }, []);

  const handleSignInAnonymously = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setState({
        user: { ...MOCK_USER, displayName: 'Anonymous', email: null },
        sessionState: 'anonymous',
        loading: false,
        error: null,
      });
      return;
    }
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const { signInAnonymously } = await import('../services/authService');
      await signInAnonymously();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Sign in failed',
      }));
    }
  }, []);

  const handleSignOut = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setState({
        user: null,
        sessionState: 'signedOut',
        loading: false,
        error: null,
      });
      return;
    }
    try {
      const { signOut } = await import('../services/authService');
      await signOut();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Sign out failed',
      }));
    }
  }, []);

  const handleDeleteAccount = useCallback(async () => {
    if (USE_MOCK_DATA) {
      setState({
        user: null,
        sessionState: 'signedOut',
        loading: false,
        error: null,
      });
      return;
    }
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      const { deleteAccount } = await import('../services/authService');
      await deleteAccount();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: err instanceof Error ? err.message : 'Delete account failed',
      }));
    }
  }, []);

  return {
    ...state,
    signInWithGoogle: handleSignInWithGoogle,
    signInWithApple: handleSignInWithApple,
    signInAnonymously: handleSignInAnonymously,
    signOut: handleSignOut,
    deleteAccount: handleDeleteAccount,
  };
}
