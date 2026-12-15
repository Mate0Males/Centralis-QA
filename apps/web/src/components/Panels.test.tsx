import { describe, expect, it, vi } from 'vitest';
import { render } from '@testing-library/react';
import { renderWithQuery } from '../test/renderWithQuery';
import { AccountPlanPanel } from './AccountPlanPanel';
import { AiChatPanel } from './AiChatPanel';
import { QuizzesPanel } from './QuizzesPanel';
import { StorageQuotaBar } from './StorageQuotaBar';
import { StorageUpgradeModal } from './StorageUpgradeModal';
import { AppShell } from './AppShell';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { Hero } from './Hero';
import { CourseInfo } from './CourseInfo';
import { CentralisLogo } from './CentralisLogo';
import { MobileNav } from './MobileNav';
import { ProtectedRoute } from './ProtectedRoute';
import { LandingPage } from '../pages/LandingPage';
import { AuthPage } from '../pages/AuthPage';
import { StudyWorkspacePage } from '../pages/StudyWorkspacePage';
import { useAuthStore } from '../store/useAuthStore';

describe('UI Components and Pages smoke coverage', () => {
  it('renders layout and marketing components cleanly', () => {
    render(<CentralisLogo />);
    render(<Footer />);
    render(<Hero onGetStarted={vi.fn()} />);
    render(<CourseInfo />);
    render(<MobileNav />);
    render(<Header />);
    render(<Sidebar />);
    render(
      <AppShell>
        <div>Contenido</div>
      </AppShell>
    );
    expect(document.body.textContent).toContain('Contenido');
  });

  it('renders workspace panels and quota components', () => {
    renderWithQuery(<AccountPlanPanel />);
    renderWithQuery(<AiChatPanel />);
    renderWithQuery(<QuizzesPanel />);
    renderWithQuery(<StorageQuotaBar />);
    renderWithQuery(<StorageUpgradeModal open={true} onClose={vi.fn()} />);
    expect(document.body).toBeTruthy();
  });

  it('renders pages and protected routes', () => {
    renderWithQuery(<LandingPage />);
    renderWithQuery(<AuthPage />);

    useAuthStore.getState().setAuth(
      { id: 'u-1', fullName: 'Mateo Males', email: 'mateo@uce.edu.ec', role: 'STUDENT' },
      'tok-123'
    );
    renderWithQuery(
      <ProtectedRoute>
        <StudyWorkspacePage />
      </ProtectedRoute>
    );
    expect(document.body).toBeTruthy();
  });
});
