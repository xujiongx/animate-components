import { Card, Tag } from 'animal-island-ui';
import { relationLabel } from '../../domain/labels';
import type { Member } from '../../domain/types';
import { MemberAvatar } from './MemberAvatar';

export function MemberCard({ member, onClick }: { member: Member; onClick: () => void }) {
    return (
        <Card hoverable onClick={onClick}>
            <div className="member-card-body">
                <MemberAvatar member={member} />
                <strong>{member.name}</strong>
                <Tag color={member.themeColor === 'default' ? 'brown' : member.themeColor}>{relationLabel(member.relation)}</Tag>
            </div>
        </Card>
    );
}
