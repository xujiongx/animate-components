import { useEffect, useMemo, useReducer, type ReactNode } from 'react';
import { createContext, useContext } from 'react';
import { archiveReducer, type ArchiveAction } from './archive-store';
import { emptyArchive, loadArchive, saveArchive } from './persistence';
import type { ArchiveState } from '../domain/types';

interface ArchiveContextValue {
    state: ArchiveState;
    dispatch: (action: ArchiveAction) => void;
}

const ArchiveContext = createContext<ArchiveContextValue | null>(null);

function loadInitial(): ArchiveState {
    return loadArchive() ?? emptyArchive();
}

export function ArchiveProvider({ children }: { children: ReactNode }) {
    const [state, dispatch] = useReducer(archiveReducer, undefined, loadInitial);

    useEffect(() => {
        saveArchive(state);
    }, [state]);

    const value = useMemo(() => ({ state, dispatch }), [state]);
    return <ArchiveContext.Provider value={value}>{children}</ArchiveContext.Provider>;
}

export function useArchive(): ArchiveContextValue {
    const context = useContext(ArchiveContext);
    if (!context) throw new Error('useArchive must be used within ArchiveProvider');
    return context;
}
