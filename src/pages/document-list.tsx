import { useState } from 'react';
import { Button, Card, Tag } from 'animal-island-ui';
import { EditIcon, TrashIcon } from 'naive-icons';
import { ConfirmModal } from '../components/ConfirmModal';
import { EmptyState } from '../components/EmptyState';
import { documentTypeLabel } from '../domain/labels';
import { DOCUMENT_TAG_COLOR, type FamilyDocument, type Member } from '../domain/types';
import { formatDate, isExpired, isExpiringSoon } from '../utils/date';

interface DocumentListProps {
    documents: FamilyDocument[];
    members: Member[];
    onEdit: (document: FamilyDocument) => void;
    onDelete: (id: string) => void;
}

export function DocumentList({ documents, members, onEdit, onDelete }: DocumentListProps) {
    const [pending, setPending] = useState<FamilyDocument | null>(null);
    if (documents.length === 0) {
        return <EmptyState title="还没有资料条目。这里只记名称和备注，不上传文件。" />;
    }

    return (
        <div className="stack">
            {documents.map((document) => {
                const owner = members.find((member) => member.id === document.memberId);
                const warn = isExpiringSoon(document.expireOn) || isExpired(document.expireOn);
                return (
                    <Card key={document.id} color={warn ? 'app-yellow' : 'default'}>
                        <div className="event-card">
                            <div className="event-card-top">
                                <strong>{document.name}</strong>
                                <Tag color={DOCUMENT_TAG_COLOR[document.type]}>{documentTypeLabel(document.type)}</Tag>
                            </div>
                            <p className="muted">{owner ? `属于 ${owner.name}` : '未关联家人'}</p>
                            {document.expireOn ? <p className="muted">到期 {formatDate(document.expireOn)}{isExpired(document.expireOn) ? ' · 已过期' : ''}</p> : null}
                            {document.note ? <p className="event-body">{document.note}</p> : null}
                            <div className="row">
                                <Button size="small" type="text" icon={<EditIcon size={16} color="currentColor" />} onClick={() => onEdit(document)}>编辑</Button>
                                <Button size="small" type="text" danger icon={<TrashIcon size={16} color="currentColor" />} onClick={() => setPending(document)}>删除</Button>
                            </div>
                        </div>
                    </Card>
                );
            })}
            <ConfirmModal
                open={pending !== null}
                title="删除这条资料？"
                description={pending ? `「${pending.name}」删除后无法恢复。` : ''}
                confirmText="删除"
                danger
                onClose={() => setPending(null)}
                onConfirm={() => {
                    if (!pending) return;
                    onDelete(pending.id);
                    setPending(null);
                }}
            />
        </div>
    );
}
