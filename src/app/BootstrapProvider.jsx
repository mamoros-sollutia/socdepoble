import React, { useEffect, useRef } from 'react';
import { HelmetProvider } from 'react-helmet-async';
import { QueryProvider } from './providers/QueryProvider';
import { SOSPStore } from '../stores/SOSPStore';
import EventOrchestrator from '../core/EventOrchestrator';
import ModalManager from '../components/ui/ModalManager';
import { supabase } from '../supabaseClient';
import { useAuthStore } from '../domain/auth/useAuthStore';

/**
 * BootstrapProvider
 * Fusiona els providers secundaris restants
 * (La Guillotina Topològica va eliminar AuthProvider, ThemeProvider, etc.)
 */
export const BootstrapProvider = ({ children }) => {
  const authInitRef = useRef(false);

  useEffect(() => {
    SOSPStore.init().catch(console.error);
  }, []);

  useEffect(() => {
    if (authInitRef.current) return;
    authInitRef.current = true;

    let subscription = null;
    const authStore = useAuthStore.getState();

    const syncSession = async (event, session) => {
      try {
        await authStore.handleAuthEvent(event, session);
      } catch (err) {
        console.error('[BootstrapProvider] Error inicialitzant auth:', err);
      }
    };

    supabase.auth.getSession()
      .then(({ data }) => syncSession('INITIAL_SESSION', data?.session || null))
      .catch((err) => {
        console.error('[BootstrapProvider] getSession error:', err);
        syncSession('INITIAL_SESSION', null);
      });

    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      syncSession(event, session);
    });
    subscription = data?.subscription || null;

    return () => {
      subscription?.unsubscribe?.();
    };
  }, []);

  return (
    <QueryProvider>
      <HelmetProvider>
        <EventOrchestrator />
        <ModalManager />
        {children}
      </HelmetProvider>
    </QueryProvider>
  );
};
