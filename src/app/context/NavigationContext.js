import { useNavigationStore } from '../../domain/navigation/useNavigationStore';

export const useNavigation = () => {
  return useNavigationStore();
};

