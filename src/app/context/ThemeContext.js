import { useDesignStore } from '../../domain/design/useDesignStore';

export const useTheme = () => {
  const state = useDesignStore();
  return {
    theme: state.theme,
    setTheme: state.setTheme,
    toggleTheme: state.toggleTheme,
    isDark: state.theme === 'dark',
    darkMode: state.theme === 'dark',
  };
};

