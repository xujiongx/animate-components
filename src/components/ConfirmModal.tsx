import { Button, Modal } from 'animal-island-ui';

interface ConfirmModalProps {
    open: boolean;
    title: string;
    description: string;
    confirmText: string;
    danger?: boolean;
    onClose: () => void;
    onConfirm: () => void;
}

export function ConfirmModal({
    open,
    title,
    description,
    confirmText,
    danger = false,
    onClose,
    onConfirm,
}: ConfirmModalProps) {
    return (
        <Modal
            open={open}
            title={title}
            typewriter={false}
            onClose={onClose}
            footer={(
                <>
                    <Button onClick={onClose}>再想想</Button>
                    <Button type="primary" danger={danger} onClick={onConfirm}>{confirmText}</Button>
                </>
            )}
        >
            {description}
        </Modal>
    );
}
