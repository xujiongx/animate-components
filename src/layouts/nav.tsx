import type { ComponentType } from 'react';
import { NavLink } from 'react-router-dom';
import { CalendarIcon, FolderIcon, HomeIcon, SearchIcon, SettingsIcon, UserIcon } from 'naive-icons';

export interface NavItem {
    to: string;
    label: string;
    icon: ComponentType<{ size?: number | string; color?: string }>;
    end?: boolean;
}

export const PRIMARY_NAV: NavItem[] = [
    { to: '/app', label: '首页', icon: HomeIcon, end: true },
    { to: '/app/members', label: '成员', icon: UserIcon },
    { to: '/app/timeline', label: '时间线', icon: CalendarIcon },
];

export const MORE_NAV: NavItem[] = [
    { to: '/app/documents', label: '资料', icon: FolderIcon },
    { to: '/app/search', label: '搜索', icon: SearchIcon },
    { to: '/app/settings', label: '设置', icon: SettingsIcon },
];

export const ALL_NAV: NavItem[] = [...PRIMARY_NAV, ...MORE_NAV];

export function NavLinks({ items, onNavigate }: { items: NavItem[]; onNavigate?: () => void }) {
    return (
        <nav className="side-nav">
            {items.map((item) => {
                const Icon = item.icon;
                return (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.end}
                        className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                        onClick={onNavigate}
                    >
                        <Icon size={20} color="currentColor" />
                        <span>{item.label}</span>
                    </NavLink>
                );
            })}
        </nav>
    );
}
