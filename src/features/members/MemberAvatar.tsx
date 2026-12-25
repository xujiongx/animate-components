import { Card } from 'animal-island-ui';
import type { Member } from '../../domain/types';

export function MemberAvatar({ member, size = 'md' }: { member: Pick<Member, 'name' | 'themeColor'>; size?: 'md' | 'lg' }) {
    return (
        <Card color={member.themeColor} className={size === 'lg' ? 'avatar-tile avatar-tile-lg' : 'avatar-tile'}>
            <span>{member.name.slice(0, 1)}</span>
        </Card>
    );
}
