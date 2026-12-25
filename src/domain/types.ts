import type { CardColor, TagColor } from 'animal-island-ui';

export type MemberRelation =
    | 'self'
    | 'spouse'
    | 'child'
    | 'parent'
    | 'grandparent'
    | 'other';

export type MemberThemeColor = CardColor;

export type Gender = 'male' | 'female' | 'unset';

export type EventType =
    | 'birthday'
    | 'festival'
    | 'travel'
    | 'study'
    | 'work'
    | 'health'
    | 'other';

export type DocumentType =
    | 'id'
    | 'certificate'
    | 'medical'
    | 'education'
    | 'other';

export interface Family {
    id: string;
    name: string;
    createdAt: string;
    updatedAt: string;
}

export interface Member {
    id: string;
    name: string;
    relation: MemberRelation;
    birthday?: string;
    gender?: Gender;
    bio?: string;
    themeColor: MemberThemeColor;
    createdAt: string;
    updatedAt: string;
}

export interface LifeEvent {
    id: string;
    title: string;
    date: string;
    type: EventType;
    memberIds: string[];
    body?: string;
    place?: string;
    mood?: string;
    createdAt: string;
    updatedAt: string;
}

export interface FamilyDocument {
    id: string;
    name: string;
    type: DocumentType;
    memberId?: string;
    expireOn?: string;
    note?: string;
    createdAt: string;
    updatedAt: string;
}

export interface ArchiveState {
    version: 1;
    family: Family | null;
    members: Member[];
    events: LifeEvent[];
    documents: FamilyDocument[];
}

export type MemberInput = Omit<Member, 'id' | 'createdAt' | 'updatedAt'>;
export type EventInput = Omit<LifeEvent, 'id' | 'createdAt' | 'updatedAt'>;
export type DocumentInput = Omit<FamilyDocument, 'id' | 'createdAt' | 'updatedAt'>;

export interface EventFilters {
    memberId: string;
    type: string;
    year: string;
}

export interface SearchResult {
    members: Member[];
    events: LifeEvent[];
    documents: FamilyDocument[];
}

export const EVENT_TAG_COLOR: Record<EventType, TagColor> = {
    birthday: 'app-pink',
    festival: 'app-yellow',
    travel: 'app-teal',
    study: 'app-blue',
    work: 'brown',
    health: 'app-red',
    other: 'default',
};

export const DOCUMENT_TAG_COLOR: Record<DocumentType, TagColor> = {
    id: 'brown',
    certificate: 'app-yellow',
    medical: 'app-red',
    education: 'app-blue',
    other: 'default',
};
