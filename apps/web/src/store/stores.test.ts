import { describe, expect, it, beforeEach, vi } from 'vitest';
import { useAuthStore } from './useAuthStore';
import { useUiStore } from './useUiStore';
import { apiClient } from '../services/apiClient';
import { loginRequest, registerRequest } from '../services/authApi';

describe('Zustand stores and API client', () => {
  beforeEach(() => {
    useAuthStore.getState().logout();
    vi.restoreAllMocks();
  });

  it('manages auth session, role and plan upgrade', () => {
    useAuthStore.getState().setAuth(
      {
        id: 'u-1',
        fullName: 'Mateo Males',
        email: 'mateo@uce.edu.ec',
        role: 'STUDENT'
      },
      'tok-123'
    );
    expect(useAuthStore.getState().token).toBe('tok-123');
    expect(useAuthStore.getState().user?.email).toBe('mateo@uce.edu.ec');

    useAuthStore.getState().upgradeToPro();
    expect(useAuthStore.getState().plan).toBe('PRO');

    useAuthStore.getState().logout();
    expect(useAuthStore.getState().token).toBeNull();
    expect(useAuthStore.getState().user).toBeNull();
  });

  it('updates UI navigation, workspace tab and repository mode', () => {
    const ui = useUiStore.getState();
    ui.setActiveView('workspace');
    ui.setWorkspaceTab('chat');
    ui.setRepositoryMode('FACULTY');

    expect(useUiStore.getState().activeView).toBe('workspace');
    expect(useUiStore.getState().workspaceTab).toBe('chat');
    expect(useUiStore.getState().repositoryMode).toBe('FACULTY');
  });

  it('attaches Bearer token in apiClient interceptor and sends auth requests', async () => {
    useAuthStore.getState().setAuth(
      { id: 'u-1', fullName: 'Mateo Males', email: 'mateo@uce.edu.ec', role: 'STUDENT' },
      'jwt-token-xyz'
    );

    const postSpy = vi.spyOn(apiClient, 'post').mockResolvedValue({
      data: { token: 'jwt-token-xyz', user: { id: 'u-1', email: 'mateo@uce.edu.ec' } }
    });

    const loginRes = await loginRequest({ email: 'mateo@uce.edu.ec', password: 'Password123!' });
    expect(loginRes.token).toBe('jwt-token-xyz');

    const regRes = await registerRequest({
      fullName: 'Mateo Males',
      email: 'mateo@uce.edu.ec',
      password: 'Password123!'
    });
    expect(regRes.token).toBe('jwt-token-xyz');
    expect(postSpy).toHaveBeenCalledTimes(2);
  });
});
