import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  Monitor,
  RotateCw,
  Smartphone,
  Wand2,
  X,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import type { Language } from '../types/chat';
import { formatLineCount, type ArtifactItem } from '../utils/artifacts';

interface ArtifactsPanelProps {
  artifact: ArtifactItem | null;
  artifacts: ArtifactItem[];
  activeTab: 'preview' | 'code';
  onChangeTab: (tab: 'preview' | 'code') => void;
  onSelectArtifact: (id: string) => void;
  onChangeCode: (id: string, nextCode: string) => void;
  onClose: () => void;
  onOpenInStudio?: (html: string) => void;
  onAskImprove: (prompt: string, mode: 'html' | 'games' | 'general') => void;
  lang: Language;
  isEdited?: boolean;
  onResetEdits?: (id: string) => void;
}

export const ArtifactsPanel: React.FC<ArtifactsPanelProps> = ({
  artifact,
  artifacts,
  activeTab,
  onChangeTab,
  onSelectArtifact,
  onChangeCode,
  onClose,
  onOpenInStudio,
  onAskImprove,
  lang,
  isEdited = false,
  onResetEdits,
}) => {
  const t = getTranslation(lang);
  const [viewport, setViewport] = useState<'desktop' | 'mobile'>('desktop');
  const [copied, setCopied] = useState(false);
  const [reloadNonce, setReloadNonce] = useState(0);
  const gutterRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!artifact) return null;

  const lines = artifact.code.split('\n');
  const effectiveTab: 'preview' | 'code' = artifact.isRunnableHtml ? activeTab : 'code';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(artifact.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleDownload = () => {
    const blob = new Blob([artifact.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    const safeName = artifact.title
      .toLowerCase()
      .replace(/[^a-zа-яё0-9]+/gi, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 32);
    a.download = `${safeName || 'sako-artifact'}.${artifact.fileExt}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImproveAction = (kind: 'fix' | 'mobile' | 'design') => {
    const targetMode: 'html' | 'games' | 'general' = artifact.isRunnableHtml ? 'html' : 'general';
    const langTag = artifact.isRunnableHtml ? 'html' : artifact.language || 'text';
    const instruction =
      kind === 'fix'
        ? t.artifactImproveFixPrompt
        : kind === 'mobile'
          ? t.artifactImproveMobilePrompt
          : t.artifactImproveDesignPrompt;

    const fullPrompt = `${instruction}\n\n\`\`\`${langTag}\n${artifact.code}\n\`\`\``;
    onAskImprove(fullPrompt, targetMode);
  };

  return (
    <aside
      aria-label={artifact.title}
      className="fixed inset-0 z-40 lg:static lg:z-auto lg:w-[49%] xl:w-[50%] lg:min-w-[420px] lg:max-w-[760px] flex flex-col bg-white dark:bg-[#111114] border-l border-zinc-200 dark:border-zinc-800 shadow-2xl lg:shadow-none min-h-0"
    >
      {/* Panel Header */}
      <div className="px-4 py-3 border-b border-zinc-200/80 dark:border-zinc-800 flex items-center justify-between gap-3 shrink-0 bg-white dark:bg-[#111114]">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0">
            <Code2 className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-sm font-semibold text-zinc-950 dark:text-white truncate">
              {artifact.title}
            </h3>
            <div className="text-[11px] text-zinc-500 dark:text-zinc-400 flex items-center gap-1.5 font-mono tabular-nums truncate">
              <span className="uppercase">{artifact.language || 'code'}</span>
              <span aria-hidden="true">·</span>
              <span className="font-sans">{formatLineCount(artifact.lineCount, lang)}</span>
              {artifacts.length > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>v{artifact.version}</span>
                </>
              )}
              {isEdited && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-sans text-indigo-600 dark:text-indigo-400">
                    {t.artifactEdited}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.close}
          className="min-h-[36px] min-w-[36px] flex items-center justify-center rounded-lg text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Controls Bar: Preview/Code Switch + Actions */}
      <div className="px-4 py-2 border-b border-zinc-200/80 dark:border-zinc-800 flex flex-wrap items-center justify-between gap-2 shrink-0 bg-zinc-50/70 dark:bg-[#0D0E12]">
        <div className="flex items-center gap-2 flex-wrap">
          {artifact.isRunnableHtml && (
            <div className="flex items-center p-0.5 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => onChangeTab('preview')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  effectiveTab === 'preview'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{t.previewHtml}</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTab('code')}
                className={`px-2.5 py-1 rounded-md text-xs font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 ${
                  effectiveTab === 'code'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>{t.artifactCodeTab}</span>
              </button>
            </div>
          )}

          {artifacts.length > 1 && (
            <select
              value={artifact.id}
              onChange={(e) => onSelectArtifact(e.target.value)}
              aria-label={t.artifactVersionLabel}
              className="h-[30px] px-2 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-mono text-zinc-700 dark:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/35"
            >
              {artifacts.map((a) => (
                <option key={a.id} value={a.id}>
                  v{a.version} · {a.title.slice(0, 24)}
                </option>
              ))}
            </select>
          )}
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {effectiveTab === 'preview' && artifact.isRunnableHtml && (
            <>
              <div className="hidden sm:flex items-center p-0.5 rounded-lg bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                <button
                  type="button"
                  onClick={() => setViewport('desktop')}
                  title={t.viewportDesktop}
                  className={`p-1 rounded-md transition-colors ${
                    viewport === 'desktop'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-200'
                  }`}
                >
                  <Monitor className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewport('mobile')}
                  title={t.viewportMobile}
                  className={`p-1 rounded-md transition-colors ${
                    viewport === 'mobile'
                      ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white'
                      : 'text-zinc-500 hover:text-zinc-950 dark:hover:text-zinc-200'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => setReloadNonce((n) => n + 1)}
                title={t.artifactReload}
                aria-label={t.artifactReload}
                className="h-[30px] w-[30px] rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white flex items-center justify-center transition-colors"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          {isEdited && onResetEdits && (
            <button
              type="button"
              onClick={() => onResetEdits(artifact.id)}
              className="h-[30px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap"
            >
              {t.artifactReset}
            </button>
          )}

          {artifact.isRunnableHtml && onOpenInStudio && (
            <button
              type="button"
              onClick={() => onOpenInStudio(artifact.code)}
              title={t.openInStudio}
              className="h-[30px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-indigo-500/60 flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{t.openInStudio}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleDownload}
            title={t.downloadFile}
            className="h-[30px] px-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 flex items-center gap-1 transition-colors whitespace-nowrap"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.downloadFile}</span>
          </button>

          <button
            type="button"
            onClick={() => void handleCopy()}
            className="h-[30px] px-2.5 rounded-lg bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-xs font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 flex items-center gap-1.5 transition-colors whitespace-nowrap"
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
            <span>{copied ? t.copiedCode : t.copyCode}</span>
          </button>
        </div>
      </div>

      {/* Main Content Area: Preview OR Line-numbered Code Editor */}
      <div className="flex-1 min-h-0 overflow-hidden bg-[#0D0E12]">
        {effectiveTab === 'preview' && artifact.isRunnableHtml ? (
          <div className="w-full h-full flex items-center justify-center bg-zinc-100 dark:bg-[#09090C] p-0 sm:p-3 overflow-auto">
            <iframe
              key={`${artifact.id}-${reloadNonce}`}
              title={artifact.title}
              srcDoc={artifact.code}
              sandbox="allow-scripts"
              className={`bg-white h-full border-0 transition-all duration-150 ${
                viewport === 'mobile'
                  ? 'w-[375px] max-w-full rounded-xl shadow-lg border border-zinc-200 dark:border-zinc-800'
                  : 'w-full rounded-none sm:rounded-lg shadow-xs'
              }`}
            />
          </div>
        ) : (
          <div className="w-full h-full flex min-h-0 bg-[#0D0E12] text-zinc-100">
            {/* Line Numbers Gutter */}
            <div
              ref={gutterRef}
              aria-hidden="true"
              className="select-none overflow-hidden py-4 px-3 text-right font-mono text-xs leading-6 text-zinc-600 bg-[#0A0B0E] border-r border-zinc-800/80 tabular-nums shrink-0 min-w-[46px]"
            >
              {lines.map((_, idx) => (
                <div key={idx}>{idx + 1}</div>
              ))}
            </div>

            {/* Editable Code Surface */}
            <textarea
              value={artifact.code}
              onChange={(e) => onChangeCode(artifact.id, e.target.value)}
              onScroll={(e) => {
                if (gutterRef.current) {
                  gutterRef.current.scrollTop = e.currentTarget.scrollTop;
                }
              }}
              spellCheck={false}
              aria-label={artifact.title}
              className="flex-1 w-full h-full py-4 px-4 bg-transparent text-zinc-100 font-mono text-[13px] leading-6 resize-none focus:outline-none overflow-auto whitespace-pre"
            />
          </div>
        )}
      </div>

      {/* Quick Follow-Up Actions Footer */}
      <div className="px-4 py-2.5 border-t border-zinc-200/80 dark:border-zinc-800 bg-zinc-50/70 dark:bg-[#0D0E12] flex items-center gap-2 overflow-x-auto shrink-0 pb-safe">
        <Wand2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
        <button
          type="button"
          onClick={() => handleImproveAction('fix')}
          className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
        >
          {t.artifactImproveFix}
        </button>
        {artifact.isRunnableHtml && (
          <button
            type="button"
            onClick={() => handleImproveAction('mobile')}
            className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
          >
            {t.artifactImproveMobile}
          </button>
        )}
        <button
          type="button"
          onClick={() => handleImproveAction('design')}
          className="px-2.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-xs font-medium text-zinc-700 dark:text-zinc-200 hover:border-indigo-500/60 transition-colors whitespace-nowrap shrink-0"
        >
          {t.artifactImproveDesign}
        </button>
      </div>
    </aside>
  );
};
