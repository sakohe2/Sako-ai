import React, { useMemo, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  Gamepad2,
  Globe,
  MessageSquare,
  Search,
  Send,
  Terminal,
  Wifi,
  X,
} from 'lucide-react';
import {
  CODE_QUICK_IDEAS,
  CODES_LIBRARY,
  type CodeCategory,
  type CodeSnippetItem,
} from '../constants/codesLibrary';
import { getTranslation } from '../i18n/translations';
import type { AssistantMode, Language } from '../types/chat';

interface CodesModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  onSendPromptToChat: (prompt: string, mode?: AssistantMode) => void;
}

type BuilderTarget = 'auto' | 'games' | 'html' | 'wifi';

const CATEGORIES: CodeCategory[] = ['all', 'games', 'apps', 'wifi', 'network', 'connect', 'scripts'];

function pickLangText(
  map: { ru: string; kk: string; en: string },
  lang: Language
): string {
  if (lang === 'kk') return map.kk;
  if (lang === 'en') return map.en;
  return map.ru;
}

function buildTargetedPrompt(target: BuilderTarget, raw: string, lang: Language): { prompt: string; mode?: AssistantMode } {
  const clean = raw.trim();
  if (target === 'games') {
    const prompt =
      lang === 'kk'
        ? `Осы сипаттама бойынша тікелей ойнауға болатын дайын ойынды бір \`\`\`html файлда жасап бер (барлық стиль, графика және басқару ішінде болсын): ${clean}`
        : lang === 'en'
          ? `Create a complete playable game in a single \`\`\`html file based on this description (with visuals, controls, score, and mobile support): ${clean}`
          : `Создай готовую рабочую игру по этому описанию в одном \`\`\`html файле (с графикой, счётом, управлением и запуском прямо в предпросмотре), плюс коротко объясни словами как играть: ${clean}`;
    return { prompt, mode: 'games' };
  }
  if (target === 'html') {
    const prompt =
      lang === 'kk'
        ? `Осы сипаттама бойынша заманауи дайын қолданба немесе сайтты бір \`\`\`html файлда жасап бер: ${clean}`
        : lang === 'en'
          ? `Build a complete modern interactive web app or website in a single \`\`\`html file based on this description: ${clean}`
          : `Создай готовую интерактивную вещь (приложение, инструмент или сайт) по этому описанию в одном \`\`\`html файле, чтобы сразу открыть и пользоваться в предпросмотре: ${clean}`;
    return { prompt, mode: 'html' };
  }
  if (target === 'wifi') {
    const prompt =
      lang === 'kk'
        ? `Wi-Fi және желіге қатысты мына тапсырма үшін қауіпсіз код/командалар мен қарапайым түсіндірме бер: ${clean}`
        : lang === 'en'
          ? `Give me safe working commands/code and plain-language step-by-step instructions for this Wi-Fi/network task: ${clean}`
          : `Дай рабочие и безопасные команды/код с понятными комментариями внутри и простым объяснением словами для этой задачи по Wi-Fi/сети: ${clean}`;
    return { prompt, mode: 'general' };
  }
  return { prompt: `/code ${clean}` };
}

export const CodesModal: React.FC<CodesModalProps> = ({
  isOpen,
  onClose,
  lang,
  onSendPromptToChat,
}) => {
  const t = getTranslation(lang);
  const [target, setTarget] = useState<BuilderTarget>('auto');
  const [category, setCategory] = useState<CodeCategory>('all');
  const [query, setQuery] = useState('');
  const [customRequest, setCustomRequest] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const filteredCodes = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CODES_LIBRARY.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (!q) return true;
      const title = pickLangText(item.title, lang).toLowerCase();
      const desc = pickLangText(item.description, lang).toLowerCase();
      return (
        title.includes(q) ||
        desc.includes(q) ||
        item.code.toLowerCase().includes(q) ||
        item.platform.toLowerCase().includes(q)
      );
    });
  }, [category, query, lang]);

  if (!isOpen) return null;

  const handleCopy = async (item: CodeSnippetItem) => {
    try {
      await navigator.clipboard.writeText(item.code);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((curr) => (curr === item.id ? null : curr)), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownload = (item: CodeSnippetItem) => {
    const blob = new Blob([item.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sako-${item.id}.${item.fileExt}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const submitCustom = () => {
    const trimmed = customRequest.trim();
    if (!trimmed) return;
    const { prompt, mode } = buildTargetedPrompt(target, trimmed, lang);
    setCustomRequest('');
    onClose();
    onSendPromptToChat(prompt, mode);
  };

  const handleAskCustom = (e: React.FormEvent) => {
    e.preventDefault();
    submitCustom();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      e.preventDefault();
      submitCustom();
    }
  };

  const targetOptions: Array<{
    id: BuilderTarget;
    label: string;
    hint: string;
    icon: React.FC<{ className?: string }>;
  }> = [
    { id: 'auto', label: t.codesTabAuto, hint: t.codesModeHintAuto, icon: Code2 },
    { id: 'games', label: t.codesTabGame, hint: t.codesModeHintGame, icon: Gamepad2 },
    { id: 'html', label: t.codesTabApp, hint: t.codesModeHintApp, icon: Globe },
    { id: 'wifi', label: t.codesTabWifi, hint: t.codesModeHintWifi, icon: Wifi },
  ];

  const activeTargetHint = targetOptions.find((o) => o.id === target)?.hint || t.codesModeHintAuto;

  const categoryLabels: Record<CodeCategory, string> = {
    all: t.codesCatAll,
    games: t.codesCatGames,
    apps: t.codesCatApps,
    wifi: t.codesCatWifi,
    network: t.codesCatNetwork,
    connect: t.codesCatConnect,
    scripts: t.codesCatScripts,
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-2.5 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="codes-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-3.5 border-b border-zinc-200/80 dark:border-zinc-800 flex items-start justify-between gap-4 shrink-0">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-indigo-600/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3
                id="codes-modal-title"
                className="font-display text-base sm:text-lg font-bold text-zinc-950 dark:text-white"
              >
                {t.codesModalTitle}
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
                {t.codesModalSubtitle}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="min-h-[40px] min-w-[40px] -mt-1 -mr-2 flex items-center justify-center rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-950 dark:hover:text-white transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable body containing Hero Builder + Ready Library */}
        <div className="flex-1 overflow-y-auto">
          {/* Hero Word-based Code / Game / App Builder */}
          <form
            onSubmit={handleAskCustom}
            className="px-5 py-4 bg-indigo-50/60 dark:bg-indigo-950/20 border-b border-zinc-200/80 dark:border-zinc-800 space-y-3"
          >
            {/* Target mode selector */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {targetOptions.map((opt) => {
                const Icon = opt.icon;
                const active = target === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setTarget(opt.id)}
                    className={`min-h-[38px] px-2.5 py-1.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-colors ${
                      active
                        ? 'bg-indigo-600 border-indigo-600 text-white dark:bg-indigo-500 dark:border-indigo-500 shadow-sm'
                        : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:border-indigo-400/60'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-xl border border-zinc-300/90 dark:border-zinc-700 bg-white dark:bg-[#0D0E12] focus-within:ring-2 focus-within:ring-indigo-500/40 focus-within:border-indigo-500 overflow-hidden transition-shadow">
              <textarea
                ref={textareaRef}
                value={customRequest}
                onChange={(e) => setCustomRequest(e.target.value)}
                onKeyDown={handleKeyDown}
                rows={3}
                placeholder={t.codesCustomPlaceholder}
                className="w-full px-3.5 py-2.5 bg-transparent text-sm text-zinc-950 dark:text-zinc-100 placeholder:text-zinc-400 resize-none focus:outline-none leading-relaxed"
              />
              <div className="px-3 py-2 border-t border-zinc-200/70 dark:border-zinc-800/90 flex items-center justify-between gap-2 bg-zinc-50/70 dark:bg-zinc-900/50">
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-snug">
                  {activeTargetHint}
                </p>
                <button
                  type="submit"
                  disabled={!customRequest.trim()}
                  className="min-h-[38px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-45 disabled:pointer-events-none transition-colors whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.codesAskAi}</span>
                </button>
              </div>
            </div>

            {/* Quick word-based ideas */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400">
                {t.codesQuickExamplesTitle}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {CODE_QUICK_IDEAS.map((idea) => (
                  <button
                    key={idea.id}
                    type="button"
                    onClick={() => {
                      setTarget(idea.target);
                      setCustomRequest(pickLangText(idea.prompt, lang));
                      textareaRef.current?.focus();
                    }}
                    className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs text-zinc-700 dark:text-zinc-200 hover:border-indigo-500/70 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                  >
                    {pickLangText(idea.label, lang)}
                  </button>
                ))}
              </div>
            </div>
          </form>

          {/* Ready-made Library Section */}
          <div className="px-5 pt-4 pb-2 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
                {t.codesLibraryTitle}
              </h4>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.codesSearchPlaceholder}
                className="w-full min-h-[38px] pl-9 pr-3 py-1.5 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/70 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/35"
              />
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {CATEGORIES.map((cat) => {
                const active = category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-zinc-950 text-white dark:bg-white dark:text-zinc-950'
                        : 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                    }`}
                  >
                    {categoryLabels[cat]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="px-5 pb-5 space-y-3">
            {filteredCodes.length === 0 ? (
              <div className="py-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                {t.noSearchResults}
              </div>
            ) : (
              filteredCodes.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#16161B] p-3.5 space-y-2.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5 min-w-0">
                        <div className="text-sm font-semibold text-zinc-950 dark:text-white">
                          {pickLangText(item.title, lang)}
                        </div>
                        <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
                          {pickLangText(item.description, lang)}
                        </p>
                      </div>
                      <span className="px-2 py-0.5 rounded-md bg-zinc-200/80 dark:bg-zinc-800 text-[11px] font-mono text-zinc-700 dark:text-zinc-300 whitespace-nowrap shrink-0">
                        {item.platform}
                      </span>
                    </div>

                    <div className="rounded-xl bg-[#0D0E12] border border-zinc-800 text-zinc-100 overflow-hidden">
                      <pre className="p-3 overflow-x-auto text-xs sm:text-[13px] font-mono leading-relaxed max-h-48">
                        <code>{item.code}</code>
                      </pre>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSendPromptToChat(pickLangText(item.askPrompt, lang), item.mode);
                        }}
                        className="min-h-[34px] px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-indigo-500/60 flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>{t.codesAskInChat}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownload(item)}
                        className="min-h-[34px] px-3 py-1 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t.downloadFile}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleCopy(item)}
                        className="min-h-[34px] px-3 py-1 rounded-lg bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        {isCopied ? (
                          <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{isCopied ? t.copiedCode : t.copyCode}</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Safety Hint */}
        <div className="px-5 py-2.5 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50 dark:bg-[#0D0D10] text-[11px] text-zinc-500 dark:text-zinc-400 shrink-0">
          {t.codesSafetyNote}
        </div>
      </div>
    </div>
  );
};
