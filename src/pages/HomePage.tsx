import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Notification } from 'animal-island-ui';
import { PlusIcon } from 'naive-icons';
import { ConfirmModal } from '../components/ConfirmModal';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { nextTheme } from '../domain/labels';
import { recentEvents } from '../domain/selectors';
import type { EventInput, LifeEvent, MemberInput } from '../domain/types';
import { EventCard } from '../features/events/EventCard';
import { EventFormDrawer } from '../features/events/EventFormDrawer';
import { MemberCard } from '../features/members/MemberCard';
import { MemberFormDrawer } from '../features/members/MemberFormDrawer';
import { useArchive } from '../store/archive-context';

function namesOf(memberIds: string[], members: { id: string; name: string }[]): string[] {
    return memberIds
        .map((id) => members.find((member) => member.id === id)?.name)
        .filter((name): name is string => Boolean(name));
}

export function HomePage() {
    const { state, dispatch } = useArchive();
    const navigate = useNavigate();
    const [memberOpen, setMemberOpen] = useState(false);
    const [eventOpen, setEventOpen] = useState(false);
    const [editingEvent, setEditingEvent] = useState<LifeEvent | null>(null);
    const [pendingDelete, setPendingDelete] = useState<LifeEvent | null>(null);
    const family = state.family;
    if (!family) return null;

    const latest = recentEvents(state.events, 3);

    const saveEvent = (value: EventInput) => {
        if (editingEvent) {
            dispatch({ type: 'UPDATE_EVENT', payload: { id: editingEvent.id, patch: value } });
            Notification.success('回忆已更新');
        } else {
            dispatch({ type: 'ADD_EVENT', payload: value });
            Notification.success('记下了');
        }
        setEditingEvent(null);
    };

    return (
        <section className="page-enter">
            <PageHeader
                title={family.name}
                description={`共 ${state.members.length} 位家人 · ${state.events.length} 条回忆`}
                extra={(
                    <>
                        <Button icon={<PlusIcon size={18} color="currentColor" />} onClick={() => setMemberOpen(true)}>添加成员</Button>
                        <Button type="primary" icon={<PlusIcon size={18} color="currentColor" />} onClick={() => { setEditingEvent(null); setEventOpen(true); }}>记下大事</Button>
                    </>
                )}
            />

            <h2 className="section-label">最近回忆</h2>
            {latest.length === 0 ? (
                <EmptyState
                    title="还没有故事，要不要先写下一件小事？"
                    action={<Button type="primary" onClick={() => setEventOpen(true)}>记下大事</Button>}
                />
            ) : (
                <div className="stack">
                    {latest.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            memberNames={namesOf(event.memberIds, state.members)}
                            onEdit={() => { setEditingEvent(event); setEventOpen(true); }}
                            onDelete={() => setPendingDelete(event)}
                        />
                    ))}
                </div>
            )}

            <h2 className="section-label">家人们</h2>
            <div className="member-strip">
                {state.members.map((member) => (
                    <div key={member.id} className="member-strip-item">
                        <MemberCard member={member} onClick={() => navigate(`/app/members/${member.id}`)} />
                    </div>
                ))}
            </div>

            <MemberFormDrawer
                open={memberOpen}
                suggestedColor={nextTheme(state.members.length)}
                onClose={() => setMemberOpen(false)}
                onSubmit={(value: MemberInput) => {
                    dispatch({ type: 'ADD_MEMBER', payload: value });
                    Notification.success('新家人已加入');
                }}
            />
            <EventFormDrawer
                open={eventOpen}
                event={editingEvent}
                members={state.members}
                onClose={() => { setEventOpen(false); setEditingEvent(null); }}
                onSubmit={saveEvent}
            />
            <ConfirmModal
                open={pendingDelete !== null}
                title="送走这份回忆？"
                description={pendingDelete ? `「${pendingDelete.title}」删除后无法恢复。` : ''}
                confirmText="删除"
                danger
                onClose={() => setPendingDelete(null)}
                onConfirm={() => {
                    if (!pendingDelete) return;
                    dispatch({ type: 'REMOVE_EVENT', payload: { id: pendingDelete.id } });
                    Notification.success('已从时间线拿下');
                    setPendingDelete(null);
                }}
            />
        </section>
    );
}
