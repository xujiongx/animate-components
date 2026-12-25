import { Button, DatePicker, Drawer, Form, FormItem, Input, useForm } from 'animal-island-ui';
import { FieldSelect } from '../../components/FieldSelect';
import { DOCUMENT_TYPE_OPTIONS } from '../../domain/labels';
import type { DocumentInput, DocumentType, FamilyDocument, Member } from '../../domain/types';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { readEnum, readOptionalDate, readString } from '../../utils/form-values';

interface DocumentFormDrawerProps {
    open: boolean;
    document?: FamilyDocument | null;
    members: Member[];
    presetMemberId?: string;
    onClose: () => void;
    onSubmit: (value: DocumentInput) => void;
}

export function DocumentFormDrawer(props: DocumentFormDrawerProps) {
    const isMobile = useIsMobile();
    return (
        <Drawer
            open={props.open}
            title={props.document ? '编辑资料' : '添加资料'}
            placement={isMobile ? 'bottom' : 'right'}
            height={isMobile ? '86%' : undefined}
            width={isMobile ? undefined : 420}
            pushBackground={false}
            onClose={props.onClose}
        >
            {props.open ? <DocumentFormBody {...props} /> : null}
        </Drawer>
    );
}

function DocumentFormBody({ document, members, presetMemberId, onClose, onSubmit }: DocumentFormDrawerProps) {
    const memberOptions = [
        { key: 'none', label: '不关联家人' },
        ...members.map((member) => ({ key: member.id, label: member.name })),
    ];
    const initialValues: Record<string, unknown> = {
        name: document?.name ?? '',
        type: document?.type ?? 'other',
        memberId: document?.memberId ?? presetMemberId ?? 'none',
        expireOn: document?.expireOn ?? null,
        note: document?.note ?? '',
    };
    const [form] = useForm({ initialValues });

    return (
        <Form
            form={form}
            layout="vertical"
            colon={false}
            requiredMark
            initialValues={initialValues}
            onFinish={(values) => {
                const memberId = readString(values.memberId);
                onSubmit({
                    name: readString(values.name),
                    type: readEnum<DocumentType>(values.type, DOCUMENT_TYPE_OPTIONS.map((item) => item.key), 'other'),
                    memberId: memberId && memberId !== 'none' ? memberId : undefined,
                    expireOn: readOptionalDate(values.expireOn),
                    note: readString(values.note) || undefined,
                });
                onClose();
            }}
        >
            <div className="drawer-scroll">
                <FormItem name="name" label="名称" rules={[{ required: true, whitespace: true, message: '写上资料名称' }]}>
                    <Input placeholder="例如：户口本" allowClear />
                </FormItem>
                <FormItem name="type" label="类型">
                    <FieldSelect options={DOCUMENT_TYPE_OPTIONS} />
                </FormItem>
                <FormItem name="memberId" label="所属家人">
                    <FieldSelect options={memberOptions} />
                </FormItem>
                <FormItem name="expireOn" label="到期日">
                    <DatePicker allowClear placeholder="没有可以留空" />
                </FormItem>
                <FormItem name="note" label="备注">
                    <Input placeholder="存放位置、编号等" allowClear />
                </FormItem>
            </div>
            <div className="drawer-actions">
                <Button onClick={onClose}>取消</Button>
                <Button type="primary" htmlType="submit">保存</Button>
            </div>
        </Form>
    );
}
