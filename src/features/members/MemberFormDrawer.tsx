import { Button, DatePicker, Drawer, Form, FormItem, Input, Radio, useForm } from 'animal-island-ui';
import { FieldSelect } from '../../components/FieldSelect';
import { GENDER_OPTIONS, RELATION_OPTIONS, THEME_OPTIONS } from '../../domain/labels';
import type { Member, MemberInput, MemberRelation, MemberThemeColor } from '../../domain/types';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { readEnum, readOptionalDate, readString } from '../../utils/form-values';

interface MemberFormDrawerProps {
    open: boolean;
    member?: Member | null;
    suggestedColor: MemberThemeColor;
    onClose: () => void;
    onSubmit: (value: MemberInput) => void;
}

export function MemberFormDrawer(props: MemberFormDrawerProps) {
    const isMobile = useIsMobile();
    return (
        <Drawer
            open={props.open}
            title={props.member ? '编辑家人' : '添加家人'}
            placement={isMobile ? 'bottom' : 'right'}
            height={isMobile ? '86%' : undefined}
            width={isMobile ? undefined : 420}
            pushBackground={false}
            onClose={props.onClose}
        >
            {props.open ? <MemberFormBody {...props} /> : null}
        </Drawer>
    );
}

function MemberFormBody({ member, suggestedColor, onClose, onSubmit }: MemberFormDrawerProps) {
    const initialValues: Record<string, unknown> = {
        name: member?.name ?? '',
        relation: member?.relation ?? 'other',
        birthday: member?.birthday ?? null,
        gender: member?.gender ?? 'unset',
        bio: member?.bio ?? '',
        themeColor: member?.themeColor ?? suggestedColor,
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
                onSubmit({
                    name: readString(values.name),
                    relation: readEnum(values.relation, RELATION_OPTIONS.map((item) => item.key), 'other' satisfies MemberRelation),
                    birthday: readOptionalDate(values.birthday),
                    gender: readEnum(values.gender, GENDER_OPTIONS.map((item) => item.value), 'unset'),
                    bio: readString(values.bio) || undefined,
                    themeColor: readEnum(values.themeColor, THEME_OPTIONS.map((item) => item.key), suggestedColor satisfies MemberThemeColor),
                });
                onClose();
            }}
        >
            <div className="drawer-scroll">
                <FormItem name="name" label="称呼" rules={[{ required: true, whitespace: true, message: '先写上称呼' }]}>
                    <Input placeholder="例如：妈妈" allowClear />
                </FormItem>
                <FormItem name="relation" label="关系">
                    <FieldSelect options={RELATION_OPTIONS} />
                </FormItem>
                <FormItem name="themeColor" label="卡片颜色">
                    <FieldSelect options={THEME_OPTIONS} />
                </FormItem>
                <FormItem name="birthday" label="生日">
                    <DatePicker allowClear placeholder="选择生日" />
                </FormItem>
                <FormItem name="gender" label="性别">
                    <Radio options={GENDER_OPTIONS} direction="vertical" />
                </FormItem>
                <FormItem name="bio" label="简介">
                    <Input placeholder="一句话就好" allowClear />
                </FormItem>
            </div>
            <div className="drawer-actions">
                <Button onClick={onClose}>取消</Button>
                <Button type="primary" htmlType="submit">保存</Button>
            </div>
        </Form>
    );
}
