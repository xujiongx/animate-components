import type { MemberThemeColor } from './types';
import type { DocumentType, EventType, Gender, MemberRelation } from './types';

export const RELATION_OPTIONS: { key: MemberRelation; label: string }[] = [
    { key: 'self', label: '本人' },
    { key: 'spouse', label: '配偶' },
    { key: 'child', label: '子女' },
    { key: 'parent', label: '父母' },
    { key: 'grandparent', label: '祖辈' },
    { key: 'other', label: '其他' },
];

export const GENDER_OPTIONS: { label: string; value: Gender }[] = [
    { label: '男', value: 'male' },
    { label: '女', value: 'female' },
    { label: '未设置', value: 'unset' },
];

export const EVENT_TYPE_OPTIONS: { key: EventType; label: string }[] = [
    { key: 'birthday', label: '生日' },
    { key: 'festival', label: '节日' },
    { key: 'travel', label: '旅行' },
    { key: 'study', label: '学业' },
    { key: 'work', label: '工作' },
    { key: 'health', label: '健康' },
    { key: 'other', label: '其他' },
];

export const DOCUMENT_TYPE_OPTIONS: { key: DocumentType; label: string }[] = [
    { key: 'id', label: '证件' },
    { key: 'certificate', label: '证明' },
    { key: 'medical', label: '医疗' },
    { key: 'education', label: '教育' },
    { key: 'other', label: '其他' },
];

export const MOOD_OPTIONS: { key: string; label: string }[] = [
    { key: 'none', label: '不设置' },
    { key: 'happy', label: '开心' },
    { key: 'moved', label: '感动' },
    { key: 'memorable', label: '难忘' },
    { key: 'calm', label: '平静' },
];

export const THEME_OPTIONS: { key: MemberThemeColor; label: string }[] = [
    { key: 'app-teal', label: '薄荷' },
    { key: 'app-yellow', label: '暖黄' },
    { key: 'app-pink', label: '粉' },
    { key: 'app-orange', label: '橘' },
    { key: 'app-green', label: '绿' },
    { key: 'app-blue', label: '蓝' },
    { key: 'warm-peach-pink', label: '桃' },
    { key: 'lime-green', label: '青柠' },
    { key: 'purple', label: '紫' },
    { key: 'app-red', label: '珊瑚' },
    { key: 'yellow-green', label: '黄绿' },
    { key: 'brown', label: '棕' },
    { key: 'default', label: '羊皮纸' },
];

export const MEMBER_COLORS: MemberThemeColor[] = THEME_OPTIONS
    .map((item) => item.key)
    .filter((key) => key !== 'default');

const labelOf = <T extends string>(options: { key: T; label: string }[], key: T) =>
    options.find((item) => item.key === key)?.label ?? key;

export const relationLabel = (key: MemberRelation) => labelOf(RELATION_OPTIONS, key);
export const eventTypeLabel = (key: EventType) => labelOf(EVENT_TYPE_OPTIONS, key);
export const documentTypeLabel = (key: DocumentType) => labelOf(DOCUMENT_TYPE_OPTIONS, key);
export const moodLabel = (key?: string) =>
    key ? MOOD_OPTIONS.find((item) => item.key === key)?.label ?? key : '';
export const genderLabel = (key?: Gender) =>
    GENDER_OPTIONS.find((item) => item.value === key)?.label ?? '未设置';

export function nextTheme(memberCount: number): MemberThemeColor {
    return MEMBER_COLORS[memberCount % MEMBER_COLORS.length] ?? 'app-teal';
}
