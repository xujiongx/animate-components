import type { ArchiveState, EventFilters, FamilyDocument, LifeEvent, SearchResult } from './types';

export function sortEventsByDate(events: LifeEvent[], order: 'asc' | 'desc' = 'desc'): LifeEvent[] {
    return [...events].sort((a, b) => (order === 'desc' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)));
}

export function filterEvents(events: LifeEvent[], filters: EventFilters): LifeEvent[] {
    return sortEventsByDate(events.filter((event) => {
        if (filters.memberId !== 'all' && !event.memberIds.includes(filters.memberId)) return false;
        if (filters.type !== 'all' && event.type !== filters.type) return false;
        if (filters.year !== 'all' && !event.date.startsWith(filters.year)) return false;
        return true;
    }));
}

export function eventsForMember(events: LifeEvent[], memberId: string): LifeEvent[] {
    return sortEventsByDate(events.filter((event) => event.memberIds.includes(memberId)));
}

export function documentsForMember(documents: FamilyDocument[], memberId: string): FamilyDocument[] {
    return documents.filter((document) => document.memberId === memberId);
}

export function recentEvents(events: LifeEvent[], limit: number): LifeEvent[] {
    return sortEventsByDate(events).slice(0, limit);
}

export function eventYears(events: LifeEvent[]): string[] {
    return [...new Set(events.map((event) => event.date.slice(0, 4)))].sort((a, b) => b.localeCompare(a));
}

export function memberName(state: ArchiveState, id: string): string {
    return state.members.find((member) => member.id === id)?.name ?? '未知家人';
}

export function searchArchive(state: ArchiveState, keyword: string): SearchResult {
    const query = keyword.trim().toLowerCase();
    if (!query) return { members: [], events: [], documents: [] };
    const hit = (value?: string) => (value ?? '').toLowerCase().includes(query);
    return {
        members: state.members.filter((member) => hit(member.name) || hit(member.bio)),
        events: state.events.filter((event) => hit(event.title) || hit(event.body) || hit(event.place)),
        documents: state.documents.filter((document) => hit(document.name) || hit(document.note)),
    };
}
