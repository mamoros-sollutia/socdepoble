import { useDesignStore } from '../../domain/design/useDesignStore';

export const useDesign = () => {
  const state = useDesignStore();
  return {
    ...state,
    isDark: state.theme === 'dark',
    darkMode: state.theme === 'dark',
  };
};

