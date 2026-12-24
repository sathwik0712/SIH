import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { AppLayout } from './components/layout/AppLayout';
import { RoleGuard } from './components/common/RoleGuard';
import { useAuth } from './context/AuthContext';
import { LogOut } from 'lucide-react';
import { ErrorBoundary } from './components/common/ErrorBoundary';

// Lazy-loaded page components for route code-splitting
const LandingPage = lazy(() => import('./pages/LandingPage').then(m => ({ default: m.LandingPage })));
const Login = lazy(() => import('./pages/Login').then(m => ({ default: m.Login })));
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })));
const ProposalsPage = lazy(() => import('./pages/ProposalsPage').then(m => ({ default: m.ProposalsPage })));
const NewProposalWizard = lazy(() => import('./components/proposals/NewProposalWizard').then(m => ({ default: m.NewProposalWizard })));
const Projects = lazy(() => import('./pages/Projects').then(m => ({ default: m.Projects })));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails').then(m => ({ default: m.ProjectDetails })));
const LandParcels = lazy(() => import('./pages/LandParcels').then(m => ({ default: m.LandParcels })));
const AcquisitionWorkflowPage = lazy(() => import('./pages/AcquisitionWorkflowPage').then(m => ({ default: m.AcquisitionWorkflowPage })));
const GISMapPage = lazy(() => import('./pages/GISMapPage').then(m => ({ default: m.GISMapPage })));
const NotificationsPage = lazy(() => import('./pages/NotificationsPage').then(m => ({ default: m.NotificationsPage })));
const AwardsPage = lazy(() => import('./pages/AwardsPage').then(m => ({ default: m.AwardsPage })));
const CompensationPage = lazy(() => import('./pages/CompensationPage').then(m => ({ default: m.CompensationPage })));
const AffectedFamiliesPage = lazy(() => import('./pages/AffectedFamiliesPage').then(m => ({ default: m.AffectedFamiliesPage })));
const RRBenefitsPage = lazy(() => import('./pages/RRBenefitsPage').then(m => ({ default: m.RRBenefitsPage })));
const SIAPage = lazy(() => import('./pages/SIAPage').then(m => ({ default: m.SIAPage })));
const GrievancesPage = lazy(() => import('./pages/GrievancesPage').then(m => ({ default: m.GrievancesPage })));
const Sec15HearingsPage = lazy(() => import('./pages/Sec15HearingsPage').then(m => ({ default: m.Sec15HearingsPage })));
const PossessionPage = lazy(() => import('./pages/PossessionPage').then(m => ({ default: m.PossessionPage })));
const DocumentsPage = lazy(() => import('./pages/DocumentsPage').then(m => ({ default: m.DocumentsPage })));
const ReportsPage = lazy(() => import('./pages/ReportsPage').then(m => ({ default: m.ReportsPage })));
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage').then(m => ({ default: m.AnalyticsPage })));
const AlertsPage = lazy(() => import('./pages/AlertsPage').then(m => ({ default: m.AlertsPage })));
const AuditTrail = lazy(() => import('./pages/AuditTrail').then(m => ({ default: m.AuditTrail })));
const AdministrationPage = lazy(() => import('./pages/AdministrationPage').then(m => ({ default: m.AdministrationPage })));
const FieldVerificationPage = lazy(() => import('./pages/FieldVerificationPage').then(m => ({ default: m.FieldVerificationPage })));
const CitizenDashboard = lazy(() => import('./components/dashboards/CitizenDashboard').then(m => ({ default: m.CitizenDashboard })));

export const PageLoadingFallback: React.FC = () => (
  <div data-testid="route-loading-fallback" className="flex flex-col items-center justify-center min-h-[400px] p-8 text-slate-500">
    <div className="inline-block w-8 h-8 border-2 border-[#0B3559] border-t-transparent rounded-full animate-spin mb-2" />
    <p className="text-xs font-semibold">Loading Bhoomisetu Module...</p>
  </div>
);

function CitizenViewPage() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col">
      <header className="bg-[#0B3559] text-white px-4 sm:px-6 py-3 flex justify-between items-center shadow-md border-b-2 border-amber-500">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded bg-amber-500 text-[#0B3559] font-black font-serif flex items-center justify-center text-lg shadow-sm">
            B
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base font-bold font-serif tracking-tight text-white">BHOOMISETU</h1>
              <span className="text-[10px] font-mono px-2 py-0.5 bg-amber-500/20 text-amber-300 border border-amber-400/30 rounded font-semibold uppercase">
                CITIZEN PORTAL
              </span>
            </div>
            <p className="text-[11px] text-slate-300">RFCTLARR Landowner Transparency &amp; Compensation Tracking</p>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="hidden sm:flex flex-col text-right">
            <span className="text-xs font-semibold text-white">{user?.fullName || 'Shri Tukaram S. Gaikwad'}</span>
            <span className="text-[10px] font-mono text-amber-300">Aadhaar Verified Landowner</span>
          </div>
          <button
            onClick={logout}
            className="px-3 py-1.5 bg-white/10 hover:bg-rose-600/80 text-white rounded text-xs font-semibold flex items-center space-x-1.5 border border-white/20 transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </header>

      <main className="flex-1 p-4 sm:p-6">
        <CitizenDashboard />
      </main>

      <footer className="bg-slate-800 text-slate-400 text-[11px] py-3 text-center border-t border-slate-700">
        Bhoomisetu National Land Acquisition Portal • Government of India • Ministry of Road Transport &amp; Highways
      </footer>
    </div>
  );
}

export function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <Suspense fallback={<PageLoadingFallback />}>
            <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/citizen"
              element={
                <RoleGuard allowedRoles={['CITIZEN']}>
                  <CitizenViewPage />
                </RoleGuard>
              }
            />

            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              
              <Route
                path="/proposals"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY', 'DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY', 'EXECUTIVE_VIEWER']}>
                    <ProposalsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/proposals/new"
                element={
                  <RoleGuard allowedRoles={['LAND_ACQUIRING_AUTHORITY', 'STATE_AUTHORITY', 'CENTRAL_MINISTRY']}>
                    <NewProposalWizard />
                  </RoleGuard>
                }
              />
              <Route
                path="/projects"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY', 'DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY', 'EXECUTIVE_VIEWER']}>
                    <Projects />
                  </RoleGuard>
                }
              />
              <Route
                path="/projects/:id"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY', 'DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY', 'EXECUTIVE_VIEWER']}>
                    <ProjectDetails />
                  </RoleGuard>
                }
              />
              <Route
                path="/parcels"
                element={
                  <RoleGuard allowedRoles={['DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY', 'FIELD_OFFICER']}>
                    <LandParcels />
                  </RoleGuard>
                }
              />
              <Route
                path="/workflow"
                element={
                  <RoleGuard allowedRoles={['STATE_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY']}>
                    <AcquisitionWorkflowPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/gis-map"
                element={
                  <RoleGuard allowedRoles={['FIELD_OFFICER', 'LAND_ACQUIRING_AUTHORITY', 'DISTRICT_AUTHORITY', 'STATE_AUTHORITY', 'CENTRAL_MINISTRY']}>
                    <GISMapPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/notifications"
                element={
                  <RoleGuard allowedRoles={['LAND_ACQUIRING_AUTHORITY']}>
                    <NotificationsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/awards"
                element={
                  <RoleGuard allowedRoles={['LAND_ACQUIRING_AUTHORITY']}>
                    <AwardsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/compensation"
                element={
                  <RoleGuard allowedRoles={['DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY']}>
                    <CompensationPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/affected-families"
                element={
                  <RoleGuard allowedRoles={['DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY']}>
                    <AffectedFamiliesPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/randr"
                element={
                  <RoleGuard allowedRoles={['LAND_ACQUIRING_AUTHORITY']}>
                    <RRBenefitsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/sia"
                element={
                  <RoleGuard allowedRoles={['LAND_ACQUIRING_AUTHORITY']}>
                    <SIAPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/grievances"
                element={
                  <RoleGuard allowedRoles={['DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY']}>
                    <GrievancesPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/hearings"
                element={
                  <RoleGuard allowedRoles={['DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY']}>
                    <Sec15HearingsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/possession"
                element={
                  <RoleGuard allowedRoles={['LAND_ACQUIRING_AUTHORITY']}>
                    <PossessionPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/documents"
                element={
                  <RoleGuard allowedRoles={['DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY', 'FIELD_OFFICER']}>
                    <DocumentsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/reports"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY', 'EXECUTIVE_VIEWER']}>
                    <ReportsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/analytics"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY', 'EXECUTIVE_VIEWER']}>
                    <AnalyticsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/alerts"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY', 'DISTRICT_AUTHORITY', 'LAND_ACQUIRING_AUTHORITY', 'EXECUTIVE_VIEWER']}>
                    <AlertsPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/audit-trail"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY', 'STATE_AUTHORITY']}>
                    <AuditTrail />
                  </RoleGuard>
                }
              />
              <Route
                path="/admin"
                element={
                  <RoleGuard allowedRoles={['CENTRAL_MINISTRY']}>
                    <AdministrationPage />
                  </RoleGuard>
                }
              />
              <Route
                path="/field-verification"
                element={
                  <RoleGuard allowedRoles={['FIELD_OFFICER', 'LAND_ACQUIRING_AUTHORITY']}>
                    <FieldVerificationPage />
                  </RoleGuard>
                }
              />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
