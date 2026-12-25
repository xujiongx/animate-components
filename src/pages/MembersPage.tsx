import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Notification } from 'animal-island-ui';
import { PlusIcon } from 'naive-icons';
import { PageHeader } from '../components/PageHeader';
import { nextTheme } from '../domain/labels';
import type { MemberInput } from '../domain/types';
import { MemberCard } from '../features/members/MemberCard';
import { MemberFormDrawer } from '../features/members/MemberFormDrawer';
import { useArchive } from '../store/archive-context';

export function MembersPage() {
    const { state, dispatch } = useArchive();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);

    return (
        <section className="page-enter">
            <PageHeader
                title="家人们"
                description="每个人一张卡片，关系用标签轻轻标上。"
                extra={(
                    <Button type="primary" icon={<PlusIcon size={18} color="currentColor" />} onClick={() => setOpen(true)}>
                        添加成员
                    </Button>
                )}
            />
            <div className="member-grid">
                {state.members.map((member) => (
                    <MemberCard
                        key={member.id}
                        member={member}
                        onClick={() => navigate(`/app/members/${member.id}`)}
                    />
                ))}
            </div>
            <MemberFormDrawer
                open={open}
                suggestedColor={nextTheme(state.members.length)}
                onClose={() => setOpen(false)}
                onSubmit={(value: MemberInput) => {
                    dispatch({ type: 'ADD_MEMBER', payload: value });
                    Notification.success('新家人已加入');
                }}
            />
        </section>
    );
}
