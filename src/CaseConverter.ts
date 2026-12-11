import { splitWords } from './TextParser';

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

export function toPascalCase(words: string[]): string {
    return words
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join('');
}

export function toSnakeCase(words: string[]): string {
    return words.join('_');
}

export function toUpperSnakeCase(words: string[]): string {
    return words.join('_').toUpperCase();
}

export function toKebabCase(words: string[]): string {
    return words.join('-');
}

export function toLowerCase(words: string[]): string {
    return words.join('');
}

export function toUpperCase(words: string[]): string {
    return words.join('').toUpperCase();
}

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