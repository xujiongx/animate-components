import { Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from '../layouts/AppLayout';
import { DocumentsPage } from '../pages/DocumentsPage';
import { HomePage } from '../pages/HomePage';
import { MemberDetailPage } from '../pages/MemberDetailPage';
import { MembersPage } from '../pages/MembersPage';
import { OnboardingPage } from '../pages/OnboardingPage';
import { SearchPage } from '../pages/SearchPage';
import { SettingsPage } from '../pages/SettingsPage';
import { TimelinePage } from '../pages/TimelinePage';
import { useArchive } from '../store/archive-context';

function GuestOnly() {
    const { state } = useArchive();
    if (state.family) return <Navigate to="/app" replace />;
    return <OnboardingPage />;
}

function RequireFamily() {
    const { state } = useArchive();
    if (!state.family) return <Navigate to="/" replace />;
    return <AppLayout />;
}

function Fallback() {
    const { state } = useArchive();
    return <Navigate to={state.family ? '/app' : '/'} replace />;
}

export function AppRouter() {
    return (
        <Routes>
            <Route path="/" element={<GuestOnly />} />
            <Route element={<RequireFamily />}>
                <Route path="/app" element={<HomePage />} />
                <Route path="/app/members" element={<MembersPage />} />
                <Route path="/app/members/:id" element={<MemberDetailPage />} />
                <Route path="/app/timeline" element={<TimelinePage />} />
                <Route path="/app/documents" element={<DocumentsPage />} />
                <Route path="/app/search" element={<SearchPage />} />
                <Route path="/app/settings" element={<SettingsPage />} />
            </Route>
            <Route path="*" element={<Fallback />} />
        </Routes>
    );
}
