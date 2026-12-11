import * as vscode from 'vscode';
import { convertCase } from './CaseConverter';

/**
 * Активирует расширение и регистрирует команды преобразования текста.
 *
 * Параметры:
 *     context - контекст расширения VS Code, используемый для хранения подписок.
 */
export function activate(context: vscode.ExtensionContext) {
    const formats = [
        'camelCase',
        'PascalCase',
        'snake_case',
        'UPPER_SNAKE_CASE',
        'kebab-case',
        'lowercase',
        'UPPERCASE'
    ];

    for (const format of formats) {
        const disposable = vscode.commands.registerCommand(
            `case-converter.${format}`,
            () => {
                const editor = vscode.window.activeTextEditor;

                if (!editor) {
                    vscode.window.showWarningMessage('Сначала откройте файл в редакторе.');
                    return;
                }

                const selection = editor.selection;

                if (selection.isEmpty) {
                    vscode.window.showWarningMessage('Сначала выделите текст для преобразования.');
                    return;
                }

                const selectedText = editor.document.getText(selection);
                const convertedText = convertCase(selectedText, format);

                editor.edit(editBuilder => {
                    editBuilder.replace(selection, convertedText);
                });
            }
        );

        context.subscriptions.push(disposable);
    }
}