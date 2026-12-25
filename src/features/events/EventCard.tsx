import { Button, Card, Tag } from 'animal-island-ui';
import { EditIcon, LocationIcon, TrashIcon } from 'naive-icons';
import { eventTypeLabel, moodLabel } from '../../domain/labels';
import { EVENT_TAG_COLOR, type LifeEvent } from '../../domain/types';
import { formatDate } from '../../utils/date';

interface EventCardProps {
    event: LifeEvent;
    memberNames: string[];
    onEdit: () => void;
    onDelete: () => void;
}

export function EventCard({ event, memberNames, onEdit, onDelete }: EventCardProps) {
    return (
        <Card>
            <div className="event-card">
                <div className="event-card-top">
                    <strong>{event.title}</strong>
                    <Tag color={EVENT_TAG_COLOR[event.type]}>{eventTypeLabel(event.type)}</Tag>
                </div>
                <p className="muted">{formatDate(event.date)}</p>
                {event.place ? (
                    <p className="inline-meta">
                        <LocationIcon size={16} color="currentColor" />
                        <span>{event.place}</span>
                    </p>
                ) : null}
                {event.body ? <p className="event-body">{event.body}</p> : null}
                <div className="row">
                    {memberNames.map((name) => <Tag key={name} size="small">{name}</Tag>)}
                    {event.mood ? <Tag size="small" color="app-yellow">{moodLabel(event.mood)}</Tag> : null}
                </div>
                <div className="row">
                    <Button size="small" type="text" icon={<EditIcon size={16} color="currentColor" />} onClick={onEdit}>编辑</Button>
                    <Button size="small" type="text" danger icon={<TrashIcon size={16} color="currentColor" />} onClick={onDelete}>删除</Button>
                </div>
            </div>
        </Card>
    );
}
