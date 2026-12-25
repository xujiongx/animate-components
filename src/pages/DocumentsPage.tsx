import { useState } from 'react';
import { Button, Notification } from 'animal-island-ui';
import { PlusIcon } from 'naive-icons';
import { PageHeader } from '../components/PageHeader';
import type { DocumentInput, FamilyDocument } from '../domain/types';
import { DocumentFormDrawer } from '../features/documents/DocumentFormDrawer';
import { useArchive } from '../store/archive-context';
import { DocumentList } from './document-list';

export function DocumentsPage() {
    const { state, dispatch } = useArchive();
    const [open, setOpen] = useState(false);
    const [editing, setEditing] = useState<FamilyDocument | null>(null);

    return (
        <section className="page-enter">
            <PageHeader
                title="资料"
                description="记下证件和证明放在哪里。首期不上传文件。"
                extra={(
                    <Button type="primary" icon={<PlusIcon size={18} color="currentColor" />} onClick={() => { setEditing(null); setOpen(true); }}>
                        添加资料
                    </Button>
                )}
            />
            <DocumentList
                documents={state.documents}
                members={state.members}
                onEdit={(document) => { setEditing(document); setOpen(true); }}
                onDelete={(id) => {
                    dispatch({ type: 'REMOVE_DOCUMENT', payload: { id } });
                    Notification.success('资料已删除');
                }}
            />
            <DocumentFormDrawer
                open={open}
                document={editing}
                members={state.members}
                onClose={() => { setOpen(false); setEditing(null); }}
                onSubmit={(value: DocumentInput) => {
                    if (editing) {
                        dispatch({ type: 'UPDATE_DOCUMENT', payload: { id: editing.id, patch: value } });
                        Notification.success('资料已更新');
                    } else {
                        dispatch({ type: 'ADD_DOCUMENT', payload: value });
                        Notification.success('资料已记下');
                    }
                    setEditing(null);
                }}
            />
        </section>
    );
}
