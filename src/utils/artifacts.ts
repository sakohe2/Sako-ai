import type { ChatMessage, Language } from '../types/chat';

export interface ArtifactItem {
  id: string;
  messageId: string;
  blockIndex: number;
  title: string;
  language: string;
  code: string;
  lineCount: number;
  isRunnableHtml: boolean;
  version: number;
  fileExt: string;
}

const CODE_EXT_MAP: Record<string, string> = {
  html: 'html',
  htm: 'html',
  javascript: 'js',
  js: 'js',
  typescript: 'ts',
  ts: 'ts',
  tsx: 'tsx',
  jsx: 'jsx',
  css: 'css',
  python: 'py',
  py: 'py',
  json: 'json',
  sql: 'sql',
  bash: 'sh',
  sh: 'sh',
  shell: 'sh',
  zsh: 'sh',
  cmd: 'bat',
  bat: 'bat',
  batch: 'bat',
  powershell: 'ps1',
  ps1: 'ps1',
  cpp: 'cpp',
  c: 'c',
  csharp: 'cs',
  cs: 'cs',
  java: 'java',
  go: 'go',
  rust: 'rs',
  php: 'php',
  ruby: 'rb',
  xml: 'xml',
  svg: 'svg',
  yaml: 'yml',
  yml: 'yml',
  wifi: 'txt',
};

export function getCodeFileExt(language: string, isHtml: boolean): string {
  if (isHtml) return 'html';
  return CODE_EXT_MAP[language.toLowerCase()] || 'txt';
}

export function isHtmlCode(language: string, code: string): boolean {
  const lang = language.toLowerCase();
  if (lang === 'html' || lang === 'htm' || lang === 'svg') return true;
  const trimmed = code.trimStart().toLowerCase();
  return trimmed.startsWith('<!doctype html') || trimmed.startsWith('<html');
}

export function countCodeLines(code: string): number {
  if (!code) return 0;
  return code.split('\n').length;
}

export function isArtifactWorthy(language: string, code: string): boolean {
  if (isHtmlCode(language, code)) return true;
  return countCodeLines(code) >= 12;
}

export function makeArtifactId(messageId: string, blockIndex: number): string {
  return `${messageId}::code-${blockIndex}`;
}

function getFriendlyLanguageTitle(language: string, uiLang: Language): string {
  const l = language.toLowerCase();
  const isKk = uiLang === 'kk';
  const isEn = uiLang === 'en';
  if (l === 'html' || l === 'htm') {
    return isKk ? 'HTML-қосымша' : isEn ? 'HTML App' : 'HTML-приложение';
  }
  if (l === 'python' || l === 'py') {
    return isKk ? 'Python скрипті' : isEn ? 'Python Script' : 'Python скрипт';
  }
  if (l === 'javascript' || l === 'js' || l === 'ts' || l === 'typescript') {
    return isKk ? 'JavaScript коды' : isEn ? 'JavaScript Code' : 'JavaScript код';
  }
  if (l === 'tsx' || l === 'jsx') {
    return isKk ? 'React компоненті' : isEn ? 'React Component' : 'React компонент';
  }
  if (l === 'bat' || l === 'cmd' || l === 'batch') {
    return isKk ? 'Windows скрипті' : isEn ? 'Windows Script' : 'Скрипт Windows';
  }
  if (l === 'powershell' || l === 'ps1') {
    return isKk ? 'PowerShell командалары' : isEn ? 'PowerShell Script' : 'PowerShell скрипт';
  }
  if (l === 'bash' || l === 'sh' || l === 'shell' || l === 'zsh') {
    return isKk ? 'Терминал скрипті' : isEn ? 'Shell Script' : 'Скрипт терминала';
  }
  if (l === 'css') {
    return isKk ? 'CSS стильдері' : isEn ? 'CSS Styles' : 'Стили CSS';
  }
  if (l === 'sql') {
    return isKk ? 'SQL сұрауы' : isEn ? 'SQL Query' : 'SQL запрос';
  }
  return isKk ? 'Код артефакты' : isEn ? 'Code Artifact' : 'Артефакт кода';
}

export function inferArtifactTitle(
  language: string,
  code: string,
  precedingText: string,
  uiLang: Language
): string {
  // 1. Try <title> for HTML documents
  const htmlTitleMatch = /<title[^>]*>([^<]{2,64})<\/title>/i.exec(code);
  if (htmlTitleMatch && htmlTitleMatch[1]) {
    const cleaned = htmlTitleMatch[1].replace(/\s+/g, ' ').trim();
    if (cleaned) return cleaned;
  }

  // 2. Try closest Markdown heading right before the code fence
  const headingMatches = [...precedingText.matchAll(/(?:^|\n)#{1,3}\s+([^\n]{2,56})/g)];
  if (headingMatches.length > 0) {
    const raw = headingMatches[headingMatches.length - 1][1]
      .replace(/[*`#]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (raw) return raw;
  }

  return getFriendlyLanguageTitle(language, uiLang);
}

export function formatLineCount(count: number, uiLang: Language): string {
  if (uiLang === 'kk') return `${count} жол`;
  if (uiLang === 'en') return `${count} ${count === 1 ? 'line' : 'lines'}`;
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return `${count} строка`;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} строки`;
  return `${count} строк`;
}

export function extractSessionArtifacts(
  messages: ChatMessage[],
  uiLang: Language,
  edits: Record<string, string> = {}
): ArtifactItem[] {
  const result: ArtifactItem[] = [];
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let version = 1;

  for (const msg of messages) {
    if (msg.role !== 'model' || !msg.text) continue;
    fenceRegex.lastIndex = 0;
    let match: RegExpExecArray | null;
    let blockIndex = 0;

    while ((match = fenceRegex.exec(msg.text)) !== null) {
      const language = (match[1] || 'text').toLowerCase();
      const rawCode = match[2].replace(/\n$/, '');
      const currentBlockIndex = blockIndex++;

      if (!isArtifactWorthy(language, rawCode)) {
        continue;
      }

      const id = makeArtifactId(msg.id, currentBlockIndex);
      const effectiveCode = edits[id] !== undefined ? edits[id] : rawCode;
      const html = isHtmlCode(language, effectiveCode);
      const precedingText = msg.text.slice(0, match.index);
      const title = inferArtifactTitle(language, effectiveCode, precedingText, uiLang);

      result.push({
        id,
        messageId: msg.id,
        blockIndex: currentBlockIndex,
        title,
        language,
        code: effectiveCode,
        lineCount: countCodeLines(effectiveCode),
        isRunnableHtml: html,
        version: version++,
        fileExt: getCodeFileExt(language, html),
      });
    }
  }

  return result;
}
