import { Button, Checkbox, DatePicker, Drawer, Form, FormItem, Input, useForm } from 'animal-island-ui';
import { FieldSelect } from '../../components/FieldSelect';
import { EVENT_TYPE_OPTIONS, MOOD_OPTIONS } from '../../domain/labels';
import type { EventInput, EventType, LifeEvent, Member } from '../../domain/types';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { todayDate } from '../../utils/date';
import { readEnum, readOptionalDate, readString, readStringList } from '../../utils/form-values';

interface EventFormDrawerProps {
    open: boolean;
    event?: LifeEvent | null;
    members: Member[];
    presetMemberIds?: string[];
    onClose: () => void;
    onSubmit: (value: EventInput) => void;
}

export function EventFormDrawer(props: EventFormDrawerProps) {
    const isMobile = useIsMobile();
    return (
        <Drawer
            open={props.open}
            title={props.event ? '编辑回忆' : '记下大事'}
            placement={isMobile ? 'bottom' : 'right'}
            height={isMobile ? '86%' : undefined}
            width={isMobile ? undefined : 440}
            pushBackground={false}
            onClose={props.onClose}
        >
            {props.open ? <EventFormBody {...props} /> : null}
        </Drawer>
    );
}

function EventFormBody({ event, members, presetMemberIds, onClose, onSubmit }: EventFormDrawerProps) {
    const initialValues: Record<string, unknown> = {
        title: event?.title ?? '',
        date: event?.date ?? todayDate(),
        type: event?.type ?? 'other',
        memberIds: event?.memberIds ?? presetMemberIds ?? [],
        body: event?.body ?? '',
        place: event?.place ?? '',
        mood: event?.mood ?? 'none',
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
                const date = readOptionalDate(values.date);
                if (!date) return;
                onSubmit({
                    title: readString(values.title),
                    date,
                    type: readEnum<EventType>(values.type, EVENT_TYPE_OPTIONS.map((item) => item.key), 'other'),
                    memberIds: readStringList(values.memberIds),
                    body: readString(values.body) || undefined,
                    place: readString(values.place) || undefined,
                    mood: values.mood !== 'none' ? readString(values.mood) || undefined : undefined,
                });
                onClose();
            }}
        >
            <div className="drawer-scroll">
                <FormItem name="title" label="标题" rules={[{ required: true, whitespace: true, message: '给这件事起个名字' }]}>
                    <Input placeholder="例如：第一次全家旅行" allowClear />
                </FormItem>
                <FormItem name="date" label="日期" rules={[{ required: true, message: '选一个日期' }]}>
                    <DatePicker placeholder="选择日期" />
                </FormItem>
                <FormItem name="type" label="类型">
                    <FieldSelect options={EVENT_TYPE_OPTIONS} />
                </FormItem>
                <FormItem name="place" label="地点">
                    <Input placeholder="可留空" allowClear />
                </FormItem>
                <FormItem name="mood" label="心情">
                    <FieldSelect options={MOOD_OPTIONS} />
                </FormItem>
                {members.length > 0 ? (
                    <FormItem name="memberIds" label="相关家人">
                        <Checkbox
                            direction="vertical"
                            options={members.map((member) => ({ label: member.name, value: member.id }))}
                        />
                    </FormItem>
                ) : null}
                <FormItem name="body" label="正文">
                    <Input placeholder="想记住的那一句话" allowClear />
                </FormItem>
            </div>
            <div className="drawer-actions">
                <Button onClick={onClose}>取消</Button>
                <Button type="primary" htmlType="submit">保存</Button>
            </div>
        </Form>
    );
}
