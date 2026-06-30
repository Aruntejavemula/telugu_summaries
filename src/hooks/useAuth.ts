import { useState, useEffect, useCallback } from 'react';
import { FirebaseAuthTypes } from '@react-native-firebase/auth';
import {
  onAuthStateChanged,
  signInWithGoogle,
  signInWithApple,
  signInAnonymously,
  signOut as authSignOut,
  deleteAccount as authDeleteAccount,
  getSessionState,
} from '../services/authService';
import { User, SessionState } from '../models/types';

interface AuthState {
  user: FirebaseAuthTypes.User | null;
  sessionState: SessionState;
  loading: boolean;
  error: string | null;
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    sessionState: 'signedOut',
    loading: true,
    error: null,
  });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged((user) => {
      setState({
        user,
        sessionState: getSessionState(user),
        loading: false,
        error: null,
      });
    });
    return unsubscribe;
  }, []);

  const handleSignInWithGoogle = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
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
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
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
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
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
    try {
      await authSignOut();
    } catch (err) {
      setState((prev) => ({
        ...prev,
        error: err instanceof Error ? err.message : 'Sign out failed',
      }));
    }
  }, []);

  const handleDeleteAccount = useCallback(async () => {
    try {
      setState((prev) => ({ ...prev, loading: true, error: null }));
      await authDeleteAccount();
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
