import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Input, Tag } from 'animal-island-ui';
import { SearchIcon } from 'naive-icons';
import { EmptyState } from '../components/EmptyState';
import { PageHeader } from '../components/PageHeader';
import { documentTypeLabel, eventTypeLabel } from '../domain/labels';
import { searchArchive } from '../domain/selectors';
import { DOCUMENT_TAG_COLOR, EVENT_TAG_COLOR } from '../domain/types';
import { useArchive } from '../store/archive-context';
import { formatDate } from '../utils/date';

export function SearchPage() {
    const { state } = useArchive();
    const navigate = useNavigate();
    const [keyword, setKeyword] = useState('');
    const result = useMemo(() => searchArchive(state, keyword), [state, keyword]);
    const hasQuery = keyword.trim().length > 0;
    const empty = result.members.length + result.events.length + result.documents.length === 0;

    return (
        <section className="page-enter">
            <PageHeader title="搜索" description="按称呼、事件或资料名称找一找。" />
            <Input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                allowClear
                onClear={() => setKeyword('')}
                placeholder="试试名字或一件小事"
                prefix={<SearchIcon size={18} color="currentColor" />}
            />
            {!hasQuery ? <p className="muted page-lead">输入关键字后，会在家人、回忆和资料里一起找。</p> : null}
            {hasQuery && empty ? <EmptyState title="没有找到相关内容" /> : null}
            {result.members.length > 0 ? (
                <div className="stack">
                    <h2 className="section-label">家人</h2>
                    {result.members.map((member) => (
                        <Card key={member.id} hoverable onClick={() => navigate(`/app/members/${member.id}`)}>
                            <strong>{member.name}</strong>
                            {member.bio ? <p className="muted">{member.bio}</p> : null}
                        </Card>
                    ))}
                </div>
            ) : null}
            {result.events.length > 0 ? (
                <div className="stack">
                    <h2 className="section-label">回忆</h2>
                    {result.events.map((event) => (
                        <Card key={event.id}>
                            <div className="event-card-top">
                                <strong>{event.title}</strong>
                                <Tag color={EVENT_TAG_COLOR[event.type]}>{eventTypeLabel(event.type)}</Tag>
                            </div>
                            <p className="muted">{formatDate(event.date)}</p>
                        </Card>
                    ))}
                </div>
            ) : null}
            {result.documents.length > 0 ? (
                <div className="stack">
                    <h2 className="section-label">资料</h2>
                    {result.documents.map((document) => (
                        <Card key={document.id}>
                            <div className="event-card-top">
                                <strong>{document.name}</strong>
                                <Tag color={DOCUMENT_TAG_COLOR[document.type]}>{documentTypeLabel(document.type)}</Tag>
                            </div>
                            {document.note ? <p className="muted">{document.note}</p> : null}
                        </Card>
                    ))}
                </div>
            ) : null}
        </section>
    );
}
