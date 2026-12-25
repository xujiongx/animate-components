import { Button, Divider, Form, FormItem, Input, Notification, Title, Typewriter, useForm } from 'animal-island-ui';
import { FlowerIcon } from 'naive-icons';
import { sampleArchive } from '../domain/sample';
import { useArchive } from '../store/archive-context';
import { readString } from '../utils/form-values';

export function OnboardingPage() {
    const { dispatch } = useArchive();
    const initialValues: Record<string, unknown> = { familyName: '', ownerName: '' };
    const [form] = useForm({ initialValues });

    return (
        <main className="hero page-enter">
            <div className="hero-mark">
                <FlowerIcon size={40} color="currentColor" />
            </div>
            <Title size="large" color="app-teal">家庭档案</Title>
            <Typewriter speed={42}>
                <p className="hero-copy">把家人的故事，轻轻收进小岛里。</p>
            </Typewriter>
            <Divider type="squiggle" />
            <Form
                form={form}
                layout="vertical"
                colon={false}
                requiredMark
                initialValues={initialValues}
                onFinish={(values) => {
                    dispatch({
                        type: 'CREATE_FAMILY',
                        payload: { name: readString(values.familyName), ownerName: readString(values.ownerName) },
                    });
                    Notification.success('小岛已经准备好了');
                }}
            >
                <FormItem name="familyName" label="家庭名称" rules={[{ required: true, whitespace: true, message: '先给小岛起个名字' }]}>
                    <Input placeholder="例如：王家小岛" allowClear />
                </FormItem>
                <FormItem name="ownerName" label="你的称呼" rules={[{ required: true, whitespace: true, message: '写上你的名字或称呼' }]}>
                    <Input placeholder="例如：小王" allowClear />
                </FormItem>
                <div className="hero-actions">
                    <Button type="primary" htmlType="submit">创建我的家庭</Button>
                    <Button
                        onClick={() => {
                            dispatch({ type: 'IMPORT_ALL', payload: sampleArchive });
                            Notification.success('已载入示例家庭');
                        }}
                    >
                        载入示例
                    </Button>
                </div>
            </Form>
        </main>
    );
}
