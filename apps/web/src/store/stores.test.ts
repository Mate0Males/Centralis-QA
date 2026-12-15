import { describe, expect, it, beforeEach } from 'vitest';
import { useAuthStore } from './useAuthStore';
import { useUiStore } from './useUiStore';

describe('Zustand stores', () => {
  beforeEach(() => {
    useAuthStore.getState().clearSession();
  });

  it('sets and clears auth session state', () => {
    useAuthStore.getState().setSession('tok-123', {
      id: 'u-1',
      email: 'mateo@uce.edu.ec',
      fullName: 'Mateo Males',
      role: 'STUDENT'
    });
    expect(useAuthStore.getState().token).toBe('tok-123');
    expect(useAuthStore.getState().user?.email).toBe('mateo@uce.edu.ec');

    useAuthStore.getState().clearSession();
    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('toggles UI modals and sidebar state', () => {
    const ui = useUiStore.getState();
    ui.openUpgradeModal();
    expect(useUiStore.getState().upgradeModalOpen).toBe(true);
    ui.closeUpgradeModal();
    expect(useUiStore.getState().upgradeModalOpen).toBe(false);
    ui.toggleSidebar();
    expect(typeof useUiStore.getState().sidebarOpen).toBe('boolean');
  });
});
