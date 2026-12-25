import type { ReactNode } from 'react';
import { Title } from 'animal-island-ui';

interface PageHeaderProps {
    title: string;
    description?: string;
    extra?: ReactNode;
}

export function PageHeader({ title, description, extra }: PageHeaderProps) {
    return (
        <header className="page-header">
            <div>
                <Title size="middle">{title}</Title>
                {description ? <p className="muted page-lead">{description}</p> : null}
            </div>
            {extra ? <div className="row">{extra}</div> : null}
        </header>
    );
}
