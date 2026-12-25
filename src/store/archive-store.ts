import { createId, nowIso } from '../domain/id';
import type {
    ArchiveState,
    DocumentInput,
    EventInput,
    MemberInput,
} from '../domain/types';
import { emptyArchive } from './persistence';

export type ArchiveAction =
    | { type: 'CREATE_FAMILY'; payload: { name: string; ownerName: string } }
    | { type: 'UPDATE_FAMILY'; payload: { name: string } }
    | { type: 'ADD_MEMBER'; payload: MemberInput }
    | { type: 'UPDATE_MEMBER'; payload: { id: string; patch: Partial<MemberInput> } }
    | { type: 'REMOVE_MEMBER'; payload: { id: string } }
    | { type: 'ADD_EVENT'; payload: EventInput }
    | { type: 'UPDATE_EVENT'; payload: { id: string; patch: Partial<EventInput> } }
    | { type: 'REMOVE_EVENT'; payload: { id: string } }
    | { type: 'ADD_DOCUMENT'; payload: DocumentInput }
    | { type: 'UPDATE_DOCUMENT'; payload: { id: string; patch: Partial<DocumentInput> } }
    | { type: 'REMOVE_DOCUMENT'; payload: { id: string } }
    | { type: 'IMPORT_ALL'; payload: ArchiveState }
    | { type: 'RESET' };

function touchFamily(state: ArchiveState): ArchiveState {
    if (!state.family) return state;
    return {
        ...state,
        family: { ...state.family, updatedAt: nowIso() },
    };
}

export function archiveReducer(state: ArchiveState, action: ArchiveAction): ArchiveState {
    switch (action.type) {
        case 'CREATE_FAMILY': {
            if (state.family) return state;
            const createdAt = nowIso();
            return {
                version: 1,
                family: {
                    id: createId(),
                    name: action.payload.name.trim(),
                    createdAt,
                    updatedAt: createdAt,
                },
                members: [{
                    id: createId(),
                    name: action.payload.ownerName.trim(),
                    relation: 'self',
                    gender: 'unset',
                    themeColor: 'app-teal',
                    createdAt,
                    updatedAt: createdAt,
                }],
                events: [],
                documents: [],
            };
        }
        case 'UPDATE_FAMILY': {
            if (!state.family) return state;
            return {
                ...state,
                family: {
                    ...state.family,
                    name: action.payload.name.trim(),
                    updatedAt: nowIso(),
                },
            };
        }
        case 'ADD_MEMBER': {
            if (!state.family) return state;
            const createdAt = nowIso();
            return touchFamily({
                ...state,
                members: [...state.members, {
                    ...action.payload,
                    name: action.payload.name.trim(),
                    id: createId(),
                    createdAt,
                    updatedAt: createdAt,
                }],
            });
        }
        case 'UPDATE_MEMBER': {
            return touchFamily({
                ...state,
                members: state.members.map((member) => member.id === action.payload.id
                    ? {
                        ...member,
                        ...action.payload.patch,
                        name: action.payload.patch.name?.trim() ?? member.name,
                        updatedAt: nowIso(),
                    }
                    : member),
            });
        }
        case 'REMOVE_MEMBER': {
            const { id } = action.payload;
            return touchFamily({
                ...state,
                members: state.members.filter((member) => member.id !== id),
                events: state.events.map((event) => ({
                    ...event,
                    memberIds: event.memberIds.filter((memberId) => memberId !== id),
                })),
                documents: state.documents.map((document) => document.memberId === id
                    ? { ...document, memberId: undefined, updatedAt: nowIso() }
                    : document),
            });
        }
        case 'ADD_EVENT': {
            if (!state.family) return state;
            const createdAt = nowIso();
            return touchFamily({
                ...state,
                events: [...state.events, {
                    ...action.payload,
                    title: action.payload.title.trim(),
                    id: createId(),
                    createdAt,
                    updatedAt: createdAt,
                }],
            });
        }
        case 'UPDATE_EVENT': {
            return touchFamily({
                ...state,
                events: state.events.map((event) => event.id === action.payload.id
                    ? {
                        ...event,
                        ...action.payload.patch,
                        title: action.payload.patch.title?.trim() ?? event.title,
                        updatedAt: nowIso(),
                    }
                    : event),
            });
        }
        case 'REMOVE_EVENT':
            return touchFamily({
                ...state,
                events: state.events.filter((event) => event.id !== action.payload.id),
            });
        case 'ADD_DOCUMENT': {
            if (!state.family) return state;
            const createdAt = nowIso();
            return touchFamily({
                ...state,
                documents: [...state.documents, {
                    ...action.payload,
                    name: action.payload.name.trim(),
                    id: createId(),
                    createdAt,
                    updatedAt: createdAt,
                }],
            });
        }
        case 'UPDATE_DOCUMENT': {
            return touchFamily({
                ...state,
                documents: state.documents.map((document) => document.id === action.payload.id
                    ? {
                        ...document,
                        ...action.payload.patch,
                        name: action.payload.patch.name?.trim() ?? document.name,
                        updatedAt: nowIso(),
                    }
                    : document),
            });
        }
        case 'REMOVE_DOCUMENT':
            return touchFamily({
                ...state,
                documents: state.documents.filter((document) => document.id !== action.payload.id),
            });
        case 'IMPORT_ALL':
            return action.payload;
        case 'RESET':
            return emptyArchive();
        default:
            return state;
    }
}
