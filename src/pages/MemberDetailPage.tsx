import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Notification, Tabs, Tag } from 'animal-island-ui';
import { ChevronLeftIcon, EditIcon, PlusIcon, TrashIcon } from 'naive-icons';
import { ConfirmModal } from '../components/ConfirmModal';
import { EmptyState } from '../components/EmptyState';
import { genderLabel, nextTheme, relationLabel } from '../domain/labels';
import { documentsForMember, eventsForMember } from '../domain/selectors';
import type { DocumentInput, EventInput, FamilyDocument, LifeEvent, MemberInput } from '../domain/types';
import { DocumentFormDrawer } from '../features/documents/DocumentFormDrawer';
import { EventCard } from '../features/events/EventCard';
import { EventFormDrawer } from '../features/events/EventFormDrawer';
import { MemberAvatar } from '../features/members/MemberAvatar';
import { MemberFormDrawer } from '../features/members/MemberFormDrawer';
import { useArchive } from '../store/archive-context';
import { formatDate } from '../utils/date';
import { DocumentList } from './document-list';

export function MemberDetailPage() {
    const { id = '' } = useParams();
    const navigate = useNavigate();
    const { state, dispatch } = useArchive();
    const member = state.members.find((item) => item.id === id);
    const [editing, setEditing] = useState(false);
    const [removing, setRemoving] = useState(false);
    const [eventOpen, setEventOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<LifeEvent | null>(null);
    const [pendingEvent, setPendingEvent] = useState<LifeEvent | null>(null);
    const [documentOpen, setDocumentOpen] = useState(false);
    const [editingDocument, setEditingDocument] = useState<FamilyDocument | null>(null);

    if (!member) {
        return (
            <EmptyState
                title="找不到这位家人"
                action={<Button onClick={() => navigate('/app/members')}>回到成员列表</Button>}
            />
        );
    }

    const relatedEvents = eventsForMember(state.events, member.id);
    const relatedDocs = documentsForMember(state.documents, member.id);

    const saveEvent = (value: EventInput) => {
        if (editingEvent) {
            dispatch({ type: 'UPDATE_EVENT', payload: { id: editingEvent.id, patch: value } });
        } else {
            dispatch({ type: 'ADD_EVENT', payload: value });
        }
        Notification.success('回忆已保存');
        setEditingEvent(null);
    };

    return (
        <section className="page-enter">
            <Button type="text" icon={<ChevronLeftIcon size={18} color="currentColor" />} onClick={() => navigate('/app/members')}>
                返回成员
            </Button>
            <div className="profile">
                <MemberAvatar member={member} size="lg" />
                <div className="profile-copy">
                    <h2 className="profile-name">{member.name}</h2>
                    <div className="row">
                        <Tag>{relationLabel(member.relation)}</Tag>
                        <Tag>{genderLabel(member.gender)}</Tag>
                        <Tag>生日 {formatDate(member.birthday)}</Tag>
                    </div>
                    <div className="row">
                        <Button size="small" icon={<EditIcon size={16} color="currentColor" />} onClick={() => setEditing(true)}>编辑</Button>
                        <Button size="small" danger icon={<TrashIcon size={16} color="currentColor" />} onClick={() => setRemoving(true)}>删除</Button>
                    </div>
                </div>
            </div>
            <Tabs
                items={[
                    {
                        key: 'events',
                        label: '相关事件',
                        children: (
                            <div className="stack">
                                <Button type="primary" icon={<PlusIcon size={16} color="currentColor" />} onClick={() => { setEditingEvent(null); setEventOpen(true); }}>
                                    记下大事
                                </Button>
                                {relatedEvents.length === 0 ? <EmptyState title="还没有和 TA 有关的故事" /> : relatedEvents.map((event) => (
                                    <EventCard
                                        key={event.id}
                                        event={event}
                                        memberNames={event.memberIds.map((memberId) => state.members.find((item) => item.id === memberId)?.name ?? '').filter(Boolean)}
                                        onEdit={() => { setEditingEvent(event); setEventOpen(true); }}
                                        onDelete={() => setPendingEvent(event)}
                                    />
                                ))}
                            </div>
                        ),
                    },
                    {
                        key: 'documents',
                        label: '资料',
                        children: (
                            <div className="stack">
                                <Button icon={<PlusIcon size={16} color="currentColor" />} onClick={() => { setEditingDocument(null); setDocumentOpen(true); }}>添加资料</Button>
                                <DocumentList
                                    documents={relatedDocs}
                                    members={state.members}
                                    onEdit={(document) => { setEditingDocument(document); setDocumentOpen(true); }}
                                    onDelete={(documentId) => {
                                        dispatch({ type: 'REMOVE_DOCUMENT', payload: { id: documentId } });
                                        Notification.success('资料已删除');
                                    }}
                                />
                            </div>
                        ),
                    },
                    {
                        key: 'bio',
                        label: '简介',
                        children: <p className="event-body">{member.bio || '还没有写下简介。'}</p>,
                    },
                ]}
            />
            <MemberFormDrawer
                open={editing}
                member={member}
                suggestedColor={nextTheme(state.members.length)}
                onClose={() => setEditing(false)}
                onSubmit={(value: MemberInput) => {
                    dispatch({ type: 'UPDATE_MEMBER', payload: { id: member.id, patch: value } });
                    Notification.success('档案已更新');
                }}
            />
            <EventFormDrawer
                open={eventOpen}
                event={editingEvent}
                members={state.members}
                presetMemberIds={[member.id]}
                onClose={() => { setEventOpen(false); setEditingEvent(null); }}
                onSubmit={saveEvent}
            />
            <DocumentFormDrawer
                open={documentOpen}
                document={editingDocument}
                members={state.members}
                presetMemberId={member.id}
                onClose={() => { setDocumentOpen(false); setEditingDocument(null); }}
                onSubmit={(value: DocumentInput) => {
                    if (editingDocument) {
                        dispatch({ type: 'UPDATE_DOCUMENT', payload: { id: editingDocument.id, patch: value } });
                        Notification.success('资料已更新');
                    } else {
                        dispatch({ type: 'ADD_DOCUMENT', payload: value });
                        Notification.success('资料已记下');
                    }
                    setEditingDocument(null);
                }}
            />
            <ConfirmModal
                open={removing}
                title="移出这位家人？"
                description="相关事件里会去掉 TA 的名字，资料会变成未关联。此操作无法恢复。"
                confirmText="删除"
                danger
                onClose={() => setRemoving(false)}
                onConfirm={() => {
                    dispatch({ type: 'REMOVE_MEMBER', payload: { id: member.id } });
                    Notification.success('已移出');
                    navigate('/app/members');
                }}
            />
            <ConfirmModal
                open={pendingEvent !== null}
                title="送走这份回忆？"
                description={pendingEvent ? `「${pendingEvent.title}」删除后无法恢复。` : ''}
                confirmText="删除"
                danger
                onClose={() => setPendingEvent(null)}
                onConfirm={() => {
                    if (!pendingEvent) return;
                    dispatch({ type: 'REMOVE_EVENT', payload: { id: pendingEvent.id } });
                    Notification.success('已从时间线拿下');
                    setPendingEvent(null);
                }}
            />
        </section>
    );
}
