export function readString(value: unknown): string {
    return typeof value === 'string' ? value.trim() : '';
}

export function readStringList(value: unknown): string[] {
    return Array.isArray(value) ? value.map((item) => String(item)) : [];
}

export function readOptionalDate(value: unknown): string | undefined {
    return typeof value === 'string' && value ? value : undefined;
}

export function readEnum<T extends string>(value: unknown, allowed: readonly T[], fallback: T): T {
    return typeof value === 'string' && allowed.includes(value as T) ? value as T : fallback;
}
