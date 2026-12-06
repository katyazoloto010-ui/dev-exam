import * as monaco from 'monaco-editor/editor/editor.api.js';
import 'monaco-editor/languages/definitions/html/register.js';
import 'monaco-editor/languages/definitions/css/register.js';
import 'monaco-editor/language/html/monaco.contribution.js';
import 'monaco-editor/language/css/monaco.contribution.js';
import 'monaco-editor/editor/contrib/find/browser/findController.js';
import 'monaco-editor/editor/contrib/format/browser/formatActions.js';
import 'monaco-editor/editor/contrib/folding/browser/folding.js';
import 'monaco-editor/editor/contrib/hover/browser/hoverContribution.js';
import 'monaco-editor/editor/contrib/suggest/browser/suggestController.js';
import 'monaco-editor/editor/contrib/bracketMatching/browser/bracketMatching.js';
import 'monaco-editor/editor/contrib/comment/browser/comment.js';
import 'monaco-editor/editor/contrib/linesOperations/browser/linesOperations.js';
import 'monaco-editor/editor/contrib/multicursor/browser/multicursor.js';
import { getLanguageService } from 'vscode-html-languageservice';
import { TextDocument } from 'vscode-languageserver-textdocument';

const assetRoot = new URL('./', document.currentScript.src);
self.MonacoEnvironment = {
  getWorker(_moduleId, label) {
    const file = label === 'html' ? 'html.worker.js' : label === 'css' ? 'css.worker.js' : 'editor.worker.js';
    return new Worker(new URL(file, assetRoot));
  }
};

const editors = new Map();
const htmlService = getLanguageService();
window.ExamEditor = {
  create(textarea, language, onChange) {
    const host = document.createElement('div');
    host.className = 'monaco-host';
    textarea.closest('.code-editor-box').append(host);
    const model = monaco.editor.createModel(textarea.value, language,
      monaco.Uri.parse(`inmemory://exam/${textarea.id}.${language === 'html' ? 'html' : 'css'}`));
    // Keep token data current before completion listeners inspect a replaced document.
    // This hook is covered by the full-selection replacement regression test.
    model.onDidChangeContent(() => model.tokenization.forceTokenization(model.getLineCount()));
    const editor = monaco.editor.create(host, {
      model, automaticLayout: true, minimap: { enabled: false },
      fontSize: 14, lineHeight: 22, tabSize: 2, insertSpaces: true,
      scrollBeyondLastLine: false, fixedOverflowWidgets: true,
      quickSuggestions: { other: true, comments: false, strings: true },
      suggestOnTriggerCharacters: true, autoClosingBrackets: 'always',
      autoClosingQuotes: 'always', autoIndent: 'full',
      bracketPairColorization: { enabled: true }, padding: { top: 12, bottom: 12 },
      ariaLabel: `Редактор ${language.toUpperCase()}`, theme: 'vs',
      accessibilitySupport: 'auto', readOnly: textarea.readOnly
    });
    let syncing = false;
    editor.onDidType((text) => {
      if (language !== 'html' || text !== '>' || editor.getSelections().length !== 1) return;
      const position = editor.getPosition();
      const document = TextDocument.create(model.uri.toString(), 'html', model.getVersionId(), model.getValue());
      const completion = htmlService.doTagComplete(document,
        { line: position.lineNumber - 1, character: position.column - 1 },
        htmlService.parseHTMLDocument(document));
      if (completion?.startsWith('$0')) {
        editor.executeEdits('auto-close-tag', [{
          range: new monaco.Range(position.lineNumber, position.column, position.lineNumber, position.column),
          text: completion.slice(2)
        }], [editor.getSelection()]);
      }
    });
    model.onDidChangeContent(() => {
      if (syncing) return;
      textarea.value = model.getValue();
      // Let Monaco finish updating its tokens before application UI synchronization.
      queueMicrotask(onChange);
    });
    const sync = () => {
      if (textarea.value !== model.getValue()) {
        syncing = true;
        model.setValue(textarea.value);
        syncing = false;
      }
      if (editor.getOption(monaco.editor.EditorOption.readOnly) !== textarea.readOnly) {
        editor.updateOptions({ readOnly: textarea.readOnly });
      }
    };
    editors.set(textarea.id, { editor, model, sync });
    textarea.closest('.code-editor-box').classList.add('monaco-ready');
    return editor;
  },
  sync(id) { editors.get(id)?.sync(); },
  layout() { requestAnimationFrame(() => editors.forEach(({ editor }) => editor.layout())); },
  async format(id) {
    const editor = editors.get(id)?.editor;
    if (editor) { await editor.getAction('editor.action.formatDocument')?.run(); editor.focus(); }
  }
};
