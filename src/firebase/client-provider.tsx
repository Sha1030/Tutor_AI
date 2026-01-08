'use client';

import React, { useMemo, type ReactNode, useEffect } from 'react';
import { FirebaseProvider } from '@/firebase/provider';
import { initializeFirebase } from '@/firebase';
import { useUserRole } from '@/hooks/use-user-role';

interface FirebaseClientProviderProps {
  children: ReactNode;
}

export function FirebaseClientProvider({ children }: FirebaseClientProviderProps) {
  const { setRole } = useUserRole();

  const firebaseServices = useMemo(() => {
    // Initialize Firebase on the client side, once per component mount.
    return initializeFirebase();
  }, []); // Empty dependency array ensures this runs only once on mount

  useEffect(() => {
    // This is a workaround to ensure the role is initialized from storage on load
    const storedState = localStorage.getItem('user-role-storage');
    if (storedState) {
      try {
        const { state } = JSON.parse(storedState);
        if (state && state.role) {
          setRole(state.role);
        }
      } catch (e) {
        console.error("Failed to parse user role from storage", e);
      }
    }
  }, [setRole]);

  return (
    <FirebaseProvider
      firebaseApp={firebaseServices.firebaseApp}
      auth={firebaseServices.auth}
      firestore={firebaseServices.firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
