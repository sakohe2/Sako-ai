import React, { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Laptop,
  Package,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { sakoCrownLogo } from '../constants/brand';
import { getTranslation } from '../i18n/translations';
import type { Language } from '../types/chat';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'sidebar' | 'primary' | 'hero';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({
  lang,
  variant = 'sidebar',
}) => {
  const {
    isInstallable,
    isInstalled,
    isIOS,
    isMobile,
    isInIframe,
    install,
    downloadDesktopShortcut,
    publicSiteUrl,
    pwaBuilderUrl,
  } = usePWAInstall();
  const [showGuide, setShowGuide] = useState(false);
  const [platformTab, setPlatformTab] = useState<'desktop' | 'mobile'>('desktop');
  const [urlCopied, setUrlCopied] = useState(false);
  const t = getTranslation(lang);

  useEffect(() => {
    setPlatformTab(isMobile ? 'mobile' : 'desktop');
  }, [isMobile]);

  if (isInstalled) {
    if (variant === 'primary') {
      return (
        <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
          <Check className="w-4 h-4 shrink-0" />
          {t.installedLabel}
        </span>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const outcome = await install();
      if (outcome === 'accepted' || outcome === 'dismissed') {
        return;
      }
    }
    setPlatformTab(isMobile ? 'mobile' : 'desktop');
    setShowGuide(true);
  };

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(publicSiteUrl);
      setUrlCopied(true);
      setTimeout(() => setUrlCopied(false), 1800);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const buttonClasses =
    variant === 'primary'
      ? 'inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-semibold hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
      : variant === 'hero'
        ? 'inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#111114] text-zinc-900 dark:text-zinc-100 text-sm font-medium hover:border-indigo-500/60 hover:bg-zinc-50 dark:hover:bg-zinc-900 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500'
        : 'w-full flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 rounded-xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-[#16161A] text-zinc-900 dark:text-zinc-100 text-xs font-semibold hover:border-indigo-500/60 hover:bg-zinc-50 dark:hover:bg-zinc-800/80 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500';

  const currentHref = typeof window !== 'undefined' ? window.location.href : publicSiteUrl;

  return (
    <>
      <button type="button" onClick={() => void handleClick()} className={buttonClasses}>
        {isIOS ? (
          <Smartphone className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
        ) : (
          <Laptop className="w-4 h-4 shrink-0 text-indigo-600 dark:text-indigo-400" />
        )}
        <span>{isIOS ? t.installIos : t.installApp}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-md rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111114] p-5 sm:p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={sakoCrownLogo}
                  alt="SAKO AI"
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-xl object-cover shrink-0 border border-zinc-200 dark:border-zinc-800"
                />
                <h3
                  id="pwa-guide-title"
                  className="text-base font-semibold text-zinc-900 dark:text-zinc-50 leading-snug"
                >
                  {t.installGuideTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                aria-label={t.close}
                className="min-h-[40px] min-w-[40px] -mt-1 -mr-2 flex items-center justify-center rounded-xl text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {isInIframe && (
              <div className="rounded-xl border border-indigo-200 dark:border-indigo-500/30 bg-indigo-50/70 dark:bg-indigo-950/35 p-3.5 space-y-3">
                <p className="text-xs text-zinc-700 dark:text-zinc-200 leading-relaxed">
                  {t.installIframeHint}
                </p>
                <a
                  href={currentHref}
                  target="_top"
                  rel="noopener noreferrer"
                  className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <ExternalLink className="w-4 h-4 shrink-0" />
                  <span>{t.installOpenFullWindow}</span>
                </a>
              </div>
            )}

            {/* Platform Switcher: Computer / Laptop vs Phone */}
            <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => setPlatformTab('desktop')}
                className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                  platformTab === 'desktop'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Laptop className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.installTabDesktop}</span>
              </button>
              <button
                type="button"
                onClick={() => setPlatformTab('mobile')}
                className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
                  platformTab === 'mobile'
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-2xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-200'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{t.installTabMobile}</span>
              </button>
            </div>

            <ol className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-300 list-decimal pl-5">
              {(platformTab === 'desktop' ? t.installDesktopSteps : t.installMobileSteps).map(
                (step, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {step}
                  </li>
                )
              )}
            </ol>

            <div className="pt-1 space-y-2">
              {isInstallable && (
                <button
                  type="button"
                  onClick={() => void install()}
                  className="w-full min-h-[44px] px-4 rounded-xl bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-400 text-white text-sm font-semibold transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t.installNowButton}</span>
                </button>
              )}

              {platformTab === 'desktop' && (
                <button
                  type="button"
                  onClick={downloadDesktopShortcut}
                  className="w-full min-h-[42px] px-4 rounded-xl border border-indigo-200 dark:border-indigo-500/35 bg-indigo-50/70 dark:bg-indigo-950/35 text-indigo-700 dark:text-indigo-300 text-xs sm:text-sm font-semibold hover:bg-indigo-100 dark:hover:bg-indigo-900/45 transition-colors flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 shrink-0" />
                  <span>{t.installDownloadShortcut}</span>
                </button>
              )}

              <div className="grid grid-cols-1 gap-2">
                <a
                  href={pwaBuilderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[42px] px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-xs sm:text-sm font-medium hover:border-indigo-500/50 transition-colors flex items-center justify-center gap-2"
                >
                  <Package className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span>{t.installDownloadLauncher}</span>
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyUrl()}
                  className="w-full min-h-[40px] px-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-zinc-700 dark:text-zinc-200 text-xs font-medium hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors flex items-center justify-center gap-2"
                >
                  {urlCopied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 shrink-0" />
                  )}
                  <span>{urlCopied ? t.installCopiedUrl : `${t.installCopyUrl} · sako-ai.ai.studio`}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="w-full min-h-[42px] rounded-xl bg-zinc-950 dark:bg-white text-white dark:text-zinc-950 text-sm font-semibold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
