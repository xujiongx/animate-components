import { useMemo, useState } from 'react';
import { Button, Notification } from 'animal-island-ui';
import { PlusIcon } from 'naive-icons';
import { FieldSelect } from '../components/FieldSelect';
import { PageHeader } from '../components/PageHeader';
import { EmptyState } from '../components/EmptyState';
import { ConfirmModal } from '../components/ConfirmModal';
import { EVENT_TYPE_OPTIONS } from '../domain/labels';
import { eventYears, filterEvents } from '../domain/selectors';
import type { EventInput, LifeEvent } from '../domain/types';
import { EventCard } from '../features/events/EventCard';
import { EventFormDrawer } from '../features/events/EventFormDrawer';
import { useArchive } from '../store/archive-context';

export function TimelinePage() {
    const { state, dispatch } = useArchive();
    const [memberId, setMemberId] = useState('all');
    const [type, setType] = useState('all');
    const [year, setYear] = useState('all');
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<LifeEvent | null>(null);
    const [pending, setPending] = useState<LifeEvent | null>(null);

    const years = eventYears(state.events);
    const events = useMemo(
        () => filterEvents(state.events, { memberId, type, year }),
        [state.events, memberId, type, year],
    );

    const save = (value: EventInput) => {
        if (editing) {
            dispatch({ type: 'UPDATE_EVENT', payload: { id: editing.id, patch: value } });
            Notification.success('回忆已更新');
        } else {
            dispatch({ type: 'ADD_EVENT', payload: value });
            Notification.success('记下了');
        }
        setEditing(null);
    };

    return (
        <section className="page-enter">
            <PageHeader
                title="时间线"
                description="按日子把家里的事串起来。"
                extra={(
                    <Button type="primary" icon={<PlusIcon size={18} color="currentColor" />} onClick={() => { setEditing(null); setOpen(true); }}>
                        记下大事
                    </Button>
                )}
            />
            <div className="filter-row">
                <FieldSelect
                    value={memberId}
                    onChange={setMemberId}
                    options={[{ key: 'all', label: '全部家人' }, ...state.members.map((member) => ({ key: member.id, label: member.name }))]}
                />
                <FieldSelect
                    value={type}
                    onChange={setType}
                    options={[{ key: 'all', label: '全部类型' }, ...EVENT_TYPE_OPTIONS]}
                />
                <FieldSelect
                    value={year}
                    onChange={setYear}
                    options={[{ key: 'all', label: '全部年份' }, ...years.map((item) => ({ key: item, label: `${item}年` }))]}
                />
            </div>
            {events.length === 0 ? (
                <EmptyState title="这条时间线上还是空的。" action={<Button type="primary" onClick={() => setOpen(true)}>写下第一件小事</Button>} />
            ) : (
                <div className="timeline">
                    {events.map((event) => (
                        <EventCard
                            key={event.id}
                            event={event}
                            memberNames={event.memberIds.map((id) => state.members.find((member) => member.id === id)?.name ?? '').filter(Boolean)}
                            onEdit={() => { setEditing(event); setOpen(true); }}
                            onDelete={() => setPending(event)}
                        />
                    ))}
                </div>
            )}
            <EventFormDrawer
                open={open}
                event={editing}
                members={state.members}
                onClose={() => { setOpen(false); setEditing(null); }}
                onSubmit={save}
            />
            <ConfirmModal
                open={pending !== null}
                title="送走这份回忆？"
                description={pending ? `「${pending.title}」删除后无法恢复。` : ''}
                confirmText="删除"
                danger
                onClose={() => setPending(null)}
                onConfirm={() => {
                    if (!pending) return;
                    dispatch({ type: 'REMOVE_EVENT', payload: { id: pending.id } });
                    Notification.success('已从时间线拿下');
                    setPending(null);
                }}
            />
        </section>
    );
}
