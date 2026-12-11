import { splitWords } from './TextParser';

/**
 * Преобразует массив слов в формат camelCase.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в формате camelCase.
 */
export function toCamelCase(words: string[]): string {
    return words
        .map((word, index) => {
            if (index === 0) {
                return word;
            }

            return word[0].toUpperCase() + word.slice(1);
        })
        .join('');
}

/**
 * Преобразует массив слов в формат PascalCase.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в формате PascalCase.
 */
export function toPascalCase(words: string[]): string {
    return words
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join('');
}

/**
 * Преобразует массив слов в формат snake_case.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в формате snake_case.
 */
export function toSnakeCase(words: string[]): string {
    return words.join('_');
}

/**
 * Преобразует массив слов в формат UPPER_SNAKE_CASE.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в формате UPPER_SNAKE_CASE.
 */
export function toUpperSnakeCase(words: string[]): string {
    return words.join('_').toUpperCase();
}

/**
 * Преобразует массив слов в формат kebab-case.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в формате kebab-case.
 */
export function toKebabCase(words: string[]): string {
    return words.join('-');
}

/**
 * Преобразует массив слов в нижний регистр без разделителей.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в нижнем регистре.
 */
export function toLowerCase(words: string[]): string {
    return words.join('');
}

/**
 * Преобразует массив слов в верхний регистр без разделителей.
 *
 * Параметры:
 *     words - массив слов для преобразования
 *
 * Возвращаемое значение:
 *     Строка в верхнем регистре.
 */
export function toUpperCase(words: string[]): string {
    return words.join('').toUpperCase();
}

/**
 * Преобразует исходный текст в выбранный формат именования.
 *
 * Параметры:
 *     text - исходный текст для преобразования
 *     format - название целевого формата
 *
 * Возвращаемое значение:
 *     Строка, преобразованная в выбранный формат.
 */
export function convertCase(text: string, format: string): string {
    const words = splitWords(text);

    switch (format) {
        case 'camelCase':
            return toCamelCase(words);
        case 'PascalCase':
            return toPascalCase(words);
        case 'snake_case':
            return toSnakeCase(words);
        case 'UPPER_SNAKE_CASE':
            return toUpperSnakeCase(words);
        case 'kebab-case':
            return toKebabCase(words);
        case 'lowercase':
            return toLowerCase(words);
        case 'UPPERCASE':
            return toUpperCase(words);
        default:
            return text;
    }
}