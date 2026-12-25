import type { ReactNode } from 'react';
import { Card } from 'animal-island-ui';

interface EmptyStateProps {
    title: string;
    action?: ReactNode;
}

export function EmptyState({ title, action }: EmptyStateProps) {
    return (
        <Card type="dashed">
            <div className="empty-state">
                <p>{title}</p>
                {action}
            </div>
        </Card>
    );
}
