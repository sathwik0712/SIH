import '@testing-library/jest-dom';
import React, { Suspense, lazy } from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { RoleGuard } from '../../components/common/RoleGuard';
import * as AuthContextModule from '../../context/AuthContext';
import { User } from '../../types';

vi.mock('../../context/AuthContext', async () => {
  const actual = await vi.importActual('../../context/AuthContext');
  return {
    ...actual,
    useAuth: vi.fn(),
  };
});

const mockAdminUser: User = {
  id: 1,
  username: 'admin@nic.in',
  fullName: 'Central Admin',
  email: 'admin@nic.in',
  role: 'CENTRAL_MINISTRY',
  roleDisplayName: 'Central Ministry',
  designation: 'Joint Secretary',
  department: 'MoRTH',
  state: 'All India',
  district: 'N/A',
  acquiringAuthority: 'N/A',
};

const mockFieldUser: User = {
  id: 2,
  username: 'field@nic.in',
  fullName: 'Field Inspector',
  email: 'field@nic.in',
  role: 'FIELD_OFFICER',
  roleDisplayName: 'Field Survey Officer',
  designation: 'Inspector',
  department: 'Revenue',
  state: 'Maharashtra',
  district: 'Pune',
  acquiringAuthority: 'N/A',
};

describe('Route Lazy-Loading & Suspense (Item B)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('renders lazy-loaded routes asynchronously inside Suspense loading fallback', async () => {
    const LazyComponent = lazy(() =>
      new Promise<{ default: React.FC }>((resolve) => {
        setTimeout(() => {
          resolve({
            default: () => <div data-testid="lazy-page-content">Lazy Loaded Content</div>,
          });
        }, 50);
      })
    );

    render(
      <MemoryRouter initialEntries={['/lazy-test']}>
        <Suspense
          fallback={<div data-testid="route-loading-fallback">Loading Bhoomisetu Module...</div>}
        >
          <Routes>
            <Route path="/lazy-test" element={<LazyComponent />} />
          </Routes>
        </Suspense>
      </MemoryRouter>
    );

    expect(screen.getByTestId('route-loading-fallback')).toBeInTheDocument();
    expect(screen.getByText('Loading Bhoomisetu Module...')).toBeInTheDocument();

    await waitFor(() => {
      expect(screen.getByTestId('lazy-page-content')).toBeInTheDocument();
    });
    expect(screen.queryByTestId('route-loading-fallback')).not.toBeInTheDocument();
  });

  it('preserves RoleGuard authorization checks on lazy-loaded pages', async () => {
    const ProtectedLazyPage = lazy(
      () =>
        Promise.resolve({
          default: () => <div data-testid="protected-admin-page">Central Admin Secret Area</div>,
        })
    );

    // 1. Test unauthorized access (FIELD_OFFICER trying to access CENTRAL_MINISTRY lazy route)
    vi.mocked(AuthContextModule.useAuth).mockReturnValue({
      user: mockFieldUser,
      token: 'token',
      permissions: [],
      isAuthenticated: true,
      isLoading: false,
      demoAccounts: [],
      login: vi.fn(),
      logout: vi.fn(),
      hasPermission: vi.fn(),
    });

    const { unmount } = render(
      <MemoryRouter initialEntries={['/admin']}>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route
              path="/admin"
              element={
                <RoleGuard allowedRoles={['CENTRAL_MINISTRY']}>
                  <ProtectedLazyPage />
                </RoleGuard>
              }
            />
            <Route path="/field-verification" element={<div data-testid="field-redirect">Field Verification Page</div>} />
            <Route path="/" element={<div data-testid="redirected-landing">Landing Page</div>} />
          </Routes>
        </Suspense>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('field-redirect')).toBeInTheDocument();
    });
    expect(screen.queryByTestId('protected-admin-page')).not.toBeInTheDocument();

    unmount();

    // 2. Test authorized access (CENTRAL_MINISTRY user)
    vi.mocked(AuthContextModule.useAuth).mockReturnValue({
      user: mockAdminUser,
      token: 'token',
      permissions: [],
      isAuthenticated: true,
      isLoading: false,
      demoAccounts: [],
      login: vi.fn(),
      logout: vi.fn(),
      hasPermission: vi.fn(),
    });

    render(
      <MemoryRouter initialEntries={['/admin']}>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route
              path="/admin"
              element={
                <RoleGuard allowedRoles={['CENTRAL_MINISTRY']}>
                  <ProtectedLazyPage />
                </RoleGuard>
              }
            />
            <Route path="/" element={<div data-testid="redirected-landing">Landing Page</div>} />
          </Routes>
        </Suspense>
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByTestId('protected-admin-page')).toBeInTheDocument();
    });
  });
});
