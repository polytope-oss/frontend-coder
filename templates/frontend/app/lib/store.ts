/**
 * Global application store using Zustand
 *
 * Pattern: Store data fetched in clientLoader, read in components
 * - Keeps route components clean and focused on rendering
 * - Provides a single source of truth for application state
 * - Enables efficient re-renders with selectors
 *
 * Resources are organized as slices in app/lib/store/<resource>.ts
 * Each slice is automatically imported and merged here.
 * Use `bin/add-resource` to create new resource slices.
 */

import { create } from 'zustand';

export interface ResourceMetadata {
  loading: boolean;
  error: string | null;
  lastFetch: Date | null;
}

// Import resource slices here (added by bin/add-resource)
// import { createUsersSlice } from './store/users';
// import type { UsersSlice } from './store/users';

type AppStore =
  // Resource slices are merged here automatically
  // & UsersSlice
  Record<string, never>; // This will be replaced when first slice is added

export const useStore = create<AppStore>()((...a) => ({
  // Spread resource slices here (added by bin/add-resource)
  // ...createUsersSlice(...a),
}));
