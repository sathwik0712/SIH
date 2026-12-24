import '@testing-library/jest-dom';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { ProjectDetails } from '../../pages/ProjectDetails';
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
  fullName: 'Administrator',
  email: 'admin@nic.in',
  role: 'CENTRAL_MINISTRY',
  roleDisplayName: 'Central Ministry',
  designation: 'Director',
  department: 'MoRTH',
  state: 'All India',
  district: 'N/A',
  acquiringAuthority: 'N/A',
};

describe('ProjectDetails Workspace Tabs (Item A)', () => {
  beforeEach(() => {
    vi.mocked(AuthContextModule.useAuth).mockReturnValue({
      user: mockAdminUser,
      token: 'mock-token',
      permissions: [],
      isAuthenticated: true,
      isLoading: false,
      demoAccounts: [],
      login: vi.fn(),
      logout: vi.fn(),
      hasPermission: vi.fn(),
    });
  });

  const renderComponent = () =>
    render(
      <MemoryRouter initialEntries={['/projects/101']}>
        <Routes>
          <Route path="/projects/:id" element={<ProjectDetails />} />
        </Routes>
      </MemoryRouter>
    );

  it('renders Cadastral Parcels table when "Cadastral Parcels" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /Cadastral Parcels/i });
    fireEvent.click(tabButton);
    expect(screen.getAllByText(/Cadastral Parcels/i).length).toBeGreaterThan(0);
  });

  it('renders Acquisition Workflow Stepper when "Statutory Stepper" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /Statutory Stepper/i });
    fireEvent.click(tabButton);
    expect(screen.getByText(/Acquisition Workflow/i)).toBeInTheDocument();
  });

  it('renders Gazette Notifications list when "Gazette Notices" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /Gazette Notices/i });
    fireEvent.click(tabButton);
    expect(screen.getAllByText(/Notifications/i).length).toBeGreaterThan(0);
  });

  it('renders Sec 23/30 Awards component when "Sec 23/30 Awards" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /Sec 23\/30 Awards/i });
    fireEvent.click(tabButton);
    expect(screen.getByText(/Section 23 & 30 Awards/i)).toBeInTheDocument();
  });

  it('renders PFMS Disbursal tracker when "PFMS Disbursal" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /PFMS Disbursal/i });
    fireEvent.click(tabButton);
    expect(screen.getAllByText(/PFMS Disbursal/i).length).toBeGreaterThan(0);
  });

  it('renders R&R Benefits package component when "R&R Benefits" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /R&R Benefits/i });
    fireEvent.click(tabButton);
    expect(screen.getAllByText(/R&R Benefits/i).length).toBeGreaterThan(0);
  });

  it('renders Land Possession status view when "Possession" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /Possession/i });
    fireEvent.click(tabButton);
    expect(screen.getByText(/Possession Status Tracker/i)).toBeInTheDocument();
  });

  it('renders Audit Log timeline component when "Audit Log" tab is selected', () => {
    renderComponent();
    const tabButton = screen.getByRole('button', { name: /Audit Log/i });
    fireEvent.click(tabButton);
    expect(screen.getAllByText(/Audit Log/i).length).toBeGreaterThan(0);
  });

  it('verifies NO tab displays "Module Scaffolding Active" placeholder text', () => {
    renderComponent();
    const tabs = [
      'Overview & Predictive Risk',
      'Documents Repo & Version Stack',
      'Cadastral Parcels',
      'Statutory Stepper',
      'Gazette Notices',
      'Sec 23/30 Awards',
      'PFMS Disbursal',
      'R&R Benefits',
      'Possession',
      'Audit Log',
    ];

    tabs.forEach((tabName) => {
      const tabButton = screen.getByRole('button', { name: new RegExp(tabName, 'i') });
      fireEvent.click(tabButton);
      expect(screen.queryByText(/Module Scaffolding Active/i)).not.toBeInTheDocument();
    });
  });
});
