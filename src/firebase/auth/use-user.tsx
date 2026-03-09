
'use client';

import { useEffect, useState } from 'react';
import { onAuthStateChanged, User, signInAnonymously } from 'firebase/auth';
import { useAuth } from '../provider';

/**
 * Hook to manage user authentication state.
 * Automatically signs in anonymously if no user is found to remove login barriers.
 * Includes fallback logic if Firebase Auth is blocked by project settings.
 */
export function useUser() {
  const { auth } = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        setLoading(false);
      } else {
        try {
          // Automatically sign in anonymously to bypass login screens
          const result = await signInAnonymously(auth);
          setUser(result.user);
          setLoading(false);
        } catch (error: any) {
          console.error("Anonymous authentication failed:", error);
          
          // Check for the specific "blocked" error
          const isBlocked = error.message?.includes('requests-to-this-api-identitytoolkit') || 
                            error.code === 'auth/operation-not-allowed' ||
                            error.code === 'auth/admin-restricted-operation';

          if (isBlocked) {
            console.warn("Firebase Auth is blocked. Falling back to Guest Session Mode.");
            // Set a mock user so the app remains functional for demo purposes
            // Note: Firestore will likely return permission errors unless rules are relaxed
            setUser({
              uid: 'guest-' + Math.random().toString(36).substring(2, 7),
              isAnonymous: true,
              displayName: 'Guest Learner',
              email: null,
              photoURL: null,
            } as any);
          }
          setLoading(false);
        }
      }
    });

    return () => unsubscribe();
  }, [auth]);

  return { user, loading };
}
