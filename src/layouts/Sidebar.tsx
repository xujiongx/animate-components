import { FlowerIcon } from 'naive-icons';
import { ALL_NAV, NavLinks } from './nav';
import { useArchive } from '../store/archive-context';

export function Sidebar() {
    const { state } = useArchive();
    return (
        <aside className="app-sidebar">
            <div className="brand">
                <FlowerIcon size={28} color="currentColor" />
                <div>
                    <strong>家庭档案</strong>
                    <p className="muted">{state.family?.name}</p>
                </div>
            </div>
            <NavLinks items={ALL_NAV} />
        </aside>
    );
}
