import { Outlet } from 'react-router-dom';
import { useIsMobile } from '../hooks/useMediaQuery';
import { MobileTabBar } from './MobileTabBar';
import { Sidebar } from './Sidebar';

export function AppLayout() {
    const isMobile = useIsMobile();
    return (
        <div className="app-shell">
            {isMobile ? null : <Sidebar />}
            <div className="app-main">
                <div className="app-content">
                    <Outlet />
                </div>
            </div>
            {isMobile ? <MobileTabBar /> : null}
        </div>
    );
}
