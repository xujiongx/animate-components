import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Button, Drawer } from 'animal-island-ui';
import { MenuIcon } from 'naive-icons';
import { MORE_NAV, NavLinks, PRIMARY_NAV } from './nav';

export function MobileTabBar() {
    const [moreOpen, setMoreOpen] = useState(false);

    return (
        <>
            <nav className="tabbar">
                {PRIMARY_NAV.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) => `tab-link${isActive ? ' active' : ''}`}
                        >
                            <Icon size={20} color="currentColor" />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}
                <Button
                    type="text"
                    size="small"
                    icon={<MenuIcon size={20} color="currentColor" />}
                    onClick={() => setMoreOpen(true)}
                >
                    更多
                </Button>
            </nav>
            <Drawer
                open={moreOpen}
                title="更多"
                placement="bottom"
                height={320}
                pushBackground={false}
                onClose={() => setMoreOpen(false)}
            >
                <NavLinks items={MORE_NAV} onNavigate={() => setMoreOpen(false)} />
            </Drawer>
        </>
    );
}
