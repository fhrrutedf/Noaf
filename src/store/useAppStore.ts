'use client';

import {create} from 'zustand';
import {createJSONStorage, persist} from 'zustand/middleware';

import {createEncryptedStateStorage} from '@/lib/storage/encryptedZustandStorage';

type ThemeMode = 'light' | 'dark';

type Message = {
  id: string;
  from: 'me' | 'system';
  body: string;
  at: number;
};

type Thread = {
  id: string;
  subject: string;
  unread: number;
  updatedAt: number;
  messages: Message[];
};

type AppState = {
  themeMode: ThemeMode;
  demoCounter: number;
  threads: Thread[];
  activeThreadId: string | null;

  hasHydrated: boolean;

  setHasHydrated: (hasHydrated: boolean) => void;
  setActiveThread: (id: string) => void;
  toggleTheme: () => void;
  incrementCounter: () => void;
  sendMessage: (threadId: string, body: string) => void;
  resetMockData: () => void;
};

const defaultThreads: Thread[] = [
  {
    id: 't1',
    subject: 'System: Welcome',
    unread: 1,
    updatedAt: Date.now(),
    messages: [
      {
        id: 'm1',
        from: 'system',
        body: 'Welcome! This is a placeholder internal message thread.',
        at: Date.now(),
      },
    ],
  },
  {
    id: 't2',
    subject: 'Clinic: Shift handover',
    unread: 0,
    updatedAt: Date.now() - 1000 * 60 * 60 * 3,
    messages: [
      {
        id: 'm1',
        from: 'system',
        body: 'Reminder: Handover notes go here (placeholder).',
        at: Date.now() - 1000 * 60 * 60 * 3,
      },
    ],
  },
];

function initialState(): Pick<
  AppState,
  'themeMode' | 'demoCounter' | 'threads' | 'activeThreadId' | 'hasHydrated'
> {
  return {
    themeMode: 'light',
    demoCounter: 0,
    threads: defaultThreads,
    activeThreadId: defaultThreads[0]?.id ?? null,
    hasHydrated: false,
  };
}

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      ...initialState(),

      setHasHydrated: (hasHydrated) => set({hasHydrated}),
      setActiveThread: (id) => set({activeThreadId: id}),
      toggleTheme: () =>
        set((s) => ({themeMode: s.themeMode === 'light' ? 'dark' : 'light'})),
      incrementCounter: () => set((s) => ({demoCounter: s.demoCounter + 1})),
      sendMessage: (threadId, body) => {
        const now = Date.now();
        const threads = get().threads.map((t) => {
          if (t.id !== threadId) return t;
          const message: Message = {
            id: `${threadId}-${now}`,
            from: 'me',
            body,
            at: now,
          };

          return {
            ...t,
            unread: 0,
            updatedAt: now,
            messages: [...t.messages, message],
          };
        });

        set({threads});
      },
      resetMockData: () => set(() => ({...initialState(), hasHydrated: true})),
    }),
    {
      name: 'noaf_app_store',
      version: 1,
      storage: createJSONStorage(() =>
        createEncryptedStateStorage({
          passphrase: process.env.NEXT_PUBLIC_STORE_PASSPHRASE ?? 'dev-only-not-secure',
        }),
      ),
      partialize: (state) => ({
        themeMode: state.themeMode,
        demoCounter: state.demoCounter,
        threads: state.threads,
        activeThreadId: state.activeThreadId,
      }),
      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    },
  ),
);
