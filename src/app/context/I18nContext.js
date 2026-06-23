import { useAuthStore } from '../../domain/auth/useAuthStore';
import i18n from '../../i18n/config';

export const useI18n = () => {
  const state = useAuthStore();
  return {
    language: state.language || i18n.language,
    setLanguage: state.setLanguage,
  };
};

