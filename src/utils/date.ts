export function todayDate(): string {
    const date = new Date();
    const pad = (value: number) => String(value).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function formatDate(isoDate?: string): string {
    if (!isoDate) return '未填写';
    const [year, month, day] = isoDate.split('-');
    if (!year || !month || !day) return isoDate;
    return `${year}年${Number(month)}月${Number(day)}日`;
}

export function isExpiringSoon(isoDate?: string): boolean {
    if (!isoDate) return false;
    const target = new Date(`${isoDate}T00:00:00`).getTime();
    const diff = target - Date.now();
    return diff >= 0 && diff < 1000 * 60 * 60 * 24 * 90;
}

export function isExpired(isoDate?: string): boolean {
    if (!isoDate) return false;
    return new Date(`${isoDate}T00:00:00`).getTime() < Date.now();
}
