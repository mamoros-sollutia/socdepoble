import { useAuthStore } from '../../domain/auth/useAuthStore';
import { USER_ROLES } from '../../constants';

export const useAuth = () => {
  const state = useAuthStore();
  const role = state.simulatedRole || state.profile?.role;

  return {
    ...state,
    isAuthenticated: !!state.realUser && !state.isPlayground,
    isGuest: !!state.user && !!state.user.isAnonymous,
    currentRole: role || 'guest',
    isSuperAdmin: role === USER_ROLES.SUPER_ADMIN,
    isAdmin: [USER_ROLES.SUPER_ADMIN, USER_ROLES.ADMIN].includes(role),
    isEditor: [
      USER_ROLES.SUPER_ADMIN,
      USER_ROLES.ADMIN,
      USER_ROLES.REGION_COORDINATOR,
      USER_ROLES.TOWN_COORDINATOR,
      USER_ROLES.GROUP_COORDINATOR,
    ].includes(role),
    signOut: state.logout,
  };
};
