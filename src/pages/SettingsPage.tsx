import { useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Collapse, Footer, Form, FormItem, Input, Notification, useForm } from 'animal-island-ui';
import { ConfirmModal } from '../components/ConfirmModal';
import { PageHeader } from '../components/PageHeader';
import { isArchiveState, downloadArchive } from '../store/persistence';
import { useArchive } from '../store/archive-context';
import { todayDate } from '../utils/date';
import { readString } from '../utils/form-values';

export function SettingsPage() {
    const { state, dispatch } = useArchive();
    const navigate = useNavigate();
    const fileRef = useRef<HTMLInputElement>(null);
    const [resetOpen, setResetOpen] = useState(false);
    const family = state.family;
    const initialValues: Record<string, unknown> = { name: family?.name ?? '' };
    const [form] = useForm({ initialValues });

    if (!family) return null;

    return (
        <section className="page-enter">
            <PageHeader title="设置" description="数据只留在这台设备的浏览器里。" />
            <div className="stack">
                <Collapse
                    defaultExpanded
                    question="家庭信息"
                    answer={(
                        <Form
                            form={form}
                            layout="vertical"
                            colon={false}
                            requiredMark
                            initialValues={initialValues}
                            onFinish={(values) => {
                                dispatch({ type: 'UPDATE_FAMILY', payload: { name: readString(values.name) } });
                                Notification.success('家庭名称已更新');
                            }}
                        >
                            <FormItem name="name" label="家庭名称" rules={[{ required: true, whitespace: true, message: '名称不能为空' }]}>
                                <Input allowClear />
                            </FormItem>
                            <Button type="primary" htmlType="submit">保存名称</Button>
                        </Form>
                    )}
                />
                <Collapse
                    question="数据管理"
                    answer={(
                        <div className="stack">
                            <p className="muted">导出文件包含明文家庭信息，请自行保管。换设备时用导入恢复。</p>
                            <div className="row">
                                <Button onClick={() => downloadArchive(state, todayDate().replaceAll('-', ''))}>导出 JSON</Button>
                                <Button onClick={() => fileRef.current?.click()}>导入 JSON</Button>
                                <Button danger onClick={() => setResetOpen(true)}>清空本地数据</Button>
                            </div>
                            <input
                                ref={fileRef}
                                className="sr-only"
                                type="file"
                                accept="application/json,.json"
                                onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    event.target.value = '';
                                    if (!file) return;
                                    const reader = new FileReader();
                                    reader.onload = () => {
                                        try {
                                            const parsed: unknown = JSON.parse(String(reader.result));
                                            if (!isArchiveState(parsed)) {
                                                Notification.error('这份档案格式不对，没有导入');
                                                return;
                                            }
                                            dispatch({ type: 'IMPORT_ALL', payload: parsed });
                                            Notification.success('档案已导入');
                                            if (parsed.family) navigate('/app');
                                        } catch {
                                            Notification.error('读不了这个文件');
                                        }
                                    };
                                    reader.readAsText(file);
                                }}
                            />
                        </div>
                    )}
                />
                <Collapse
                    question="关于"
                    answer={(
                        <p className="event-body">
                            家庭档案把成员、回忆和资料条目收在本地。界面使用 animal-island-ui，该组件库为 CC BY-NC 4.0，仅供非商业使用。
                        </p>
                    )}
                />
            </div>
            <Footer />
            <ConfirmModal
                open={resetOpen}
                title="清空这台设备上的档案？"
                description="清空后只剩空白小岛。如果还需要这些记录，请先导出。"
                confirmText="清空"
                danger
                onClose={() => setResetOpen(false)}
                onConfirm={() => {
                    dispatch({ type: 'RESET' });
                    setResetOpen(false);
                    navigate('/');
                }}
            />
        </section>
    );
}
