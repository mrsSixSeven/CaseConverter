/**
 * Разбивает исходный текст на отдельные слова.
 *
 * Параметры:
 *     text - исходный текст
 *
 * Возвращаемое значение:
 *     Массив слов, приведённых к нижнему регистру.
 */
export function splitWords(text: string): string[] {
    const words = text
        .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2')
        .split(/[^a-zA-Z0-9]+/)
        .filter(word => word.length > 0);

    return words.map(word => word.toLowerCase());
}