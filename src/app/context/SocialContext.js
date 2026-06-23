import { create } from 'zustand';

const STORAGE_KEY = 'sdp_social_prefs';
const DEFAULT_CATEGORIES = ['xat', 'gent', 'grup', 'treball', 'pobo'];
const DEFAULT_FOLLOWED_TAGS = [];

const loadPrefs = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
};

const savePrefs = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {}
};

const useSocialStore = create((set, get) => ({
  activeCategories: loadPrefs().activeCategories || DEFAULT_CATEGORIES,
  followedTags: loadPrefs().followedTags || DEFAULT_FOLLOWED_TAGS,
  toggleCategory: (categoryId) => {
    set((state) => {
      const activeCategories = state.activeCategories.includes(categoryId)
        ? state.activeCategories.filter((id) => id !== categoryId)
        : [...state.activeCategories, categoryId];
      savePrefs({ activeCategories, followedTags: state.followedTags });
      return { activeCategories };
    });
  },
  savePreferences: (patch = {}) => {
    set((state) => {
      const next = {
        activeCategories: patch.activeCategories || state.activeCategories,
        followedTags: patch.followedTags || state.followedTags,
      };
      savePrefs(next);
      return next;
    });
  },
  resetToDefaults: () => {
    const next = { activeCategories: DEFAULT_CATEGORIES, followedTags: DEFAULT_FOLLOWED_TAGS };
    savePrefs(next);
    set(next);
  },
}));

export const useSocial = () => useSocialStore();

