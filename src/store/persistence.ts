import type { ArchiveState } from '../domain/types';

export const STORAGE_KEY = 'family-archive/v1';

export function emptyArchive(): ArchiveState {
    return {
        version: 1,
        family: null,
        members: [],
        events: [],
        documents: [],
    };
}

export function isArchiveState(value: unknown): value is ArchiveState {
    if (!value || typeof value !== 'object') return false;
    const state = value as ArchiveState;
    const familyOk = state.family === null
        || (typeof state.family === 'object'
            && state.family !== null
            && typeof state.family.name === 'string'
            && typeof state.family.id === 'string');
    return state.version === 1
        && familyOk
        && Array.isArray(state.members)
        && Array.isArray(state.events)
        && Array.isArray(state.documents);
}

export function loadArchive(): ArchiveState | null {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return null;
        const parsed: unknown = JSON.parse(raw);
        return isArchiveState(parsed) ? parsed : null;
    } catch {
        return null;
    }
}

export function saveArchive(state: ArchiveState): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function downloadArchive(state: ArchiveState, filenameDate: string): void {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `family-archive-${filenameDate}.json`;
    link.click();
    URL.revokeObjectURL(url);
}
