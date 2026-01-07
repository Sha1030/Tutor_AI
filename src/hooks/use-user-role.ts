
'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { UserRole } from '@/lib/types';

interface UserRoleState {
  role: UserRole;
  setRole: (role: UserRole) => void;
}

export const useUserRole = create<UserRoleState>()(
  persist(
    (set) => ({
      role: 'student',
      setRole: (role) => set({ role }),
    }),
    {
      name: 'user-role-storage', 
      storage: createJSONStorage(() => localStorage), 
    }
  )
);
