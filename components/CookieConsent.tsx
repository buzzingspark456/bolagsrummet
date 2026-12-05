'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'bolagsrummet-cookie-preference';
const MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
const GOOGLE_TAG_ID = 'GTM-TDNRXGTC';

type Preference = { statistics: boolean; savedAt: number };
type TrackedWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void; __bolagsrummetTagLoaded?: boolean };

function readPreference(): Preference | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Preference>;
    if (typeof parsed.statistics !== 'boolean' || typeof parsed.savedAt !== 'number') return null;
    if (Date.now() - parsed.savedAt > MAX_AGE_MS) {
      window.localStorage.removeItem(STORAGE_KEY);
      return null;
    }
    return { statistics: parsed.statistics, savedAt: parsed.savedAt };
  } catch {
    return null;
  }
}

function loadGoogleTag() {
  const trackedWindow = window as TrackedWindow;
  if (trackedWindow.__bolagsrummetTagLoaded) return;
  trackedWindow.__bolagsrummetTagLoaded = true;
  trackedWindow.dataLayer = trackedWindow.dataLayer || [];
  trackedWindow.gtag = (...args) => trackedWindow.dataLayer?.push(args);
  trackedWindow.gtag('js', new Date());

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GOOGLE_TAG_ID}`;
  script.dataset.cookieCategory = 'statistics';
  document.head.appendChild(script);
}

function removeAnalyticsCookies() {
  document.cookie.split(';').forEach((item) => {
    const name = item.split('=')[0]?.trim();
    if (name && (/^_ga(?:_|$)/.test(name) || /^_gcl_/.test(name))) {
      document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    }
  });
}

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [statistics, setStatistics] = useState(false);

  useEffect(() => {
    const openSettings = () => {
      setVisible(true);
      setSettingsOpen(true);
      setStatistics(readPreference()?.statistics ?? false);
    };
    const checkSettingsLink = () => {
      if (window.location.hash === '#cookieinstaellningar') openSettings();
    };
    window.addEventListener('open-cookie-settings', openSettings);
    window.addEventListener('hashchange', checkSettingsLink);
    const initFrame = window.requestAnimationFrame(() => {
      const saved = readPreference();
      if (saved) setStatistics(saved.statistics);
      else setVisible(true);
      checkSettingsLink();
    });
    return () => {
      window.cancelAnimationFrame(initFrame);
      window.removeEventListener('open-cookie-settings', openSettings);
      window.removeEventListener('hashchange', checkSettingsLink);
    };
  }, []);

  useEffect(() => {
    if (statistics) loadGoogleTag();
  }, [statistics]);

  const save = (allowStatistics: boolean) => {
    const preference: Preference = { statistics: allowStatistics, savedAt: Date.now() };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(preference));
    setStatistics(allowStatistics);
    setVisible(false);
    setSettingsOpen(false);
    if (!allowStatistics) {
      removeAnalyticsCookies();
      if ((window as TrackedWindow).__bolagsrummetTagLoaded) window.location.reload();
    }
  };

  if (!visible) return null;

  return (
    <aside aria-label="Cookieinställningar" className="fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-xl border border-[#D8E1E9] bg-white p-4 shadow-[0_16px_50px_-20px_rgba(16,43,63,.32)] sm:inset-x-5 sm:bottom-5 sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <p className="font-headline text-lg font-semibold text-[#102B3F]">Dina cookieval</p>
          <p className="mt-1 text-xs leading-5 text-[#526170]">Vi använder nödvändig lagring för att sajten ska fungera. Med ditt val kan vi även använda Google Analytics för besöksstatistik. Du kan ändra eller återkalla valet när som helst.</p>
          <a href="/cookiepolicy" className="mt-1 inline-block text-xs font-semibold text-[#225F9E] underline underline-offset-2">Läs vår cookiepolicy</a>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2 sm:justify-end">
          <button type="button" onClick={() => save(false)} className="min-h-10 rounded-md border border-[#CBD6E0] bg-white px-3 py-2 text-xs font-semibold text-[#334B5C] transition hover:bg-[#F4F7FA]">Bara nödvändiga</button>
          <button type="button" onClick={() => save(true)} className="min-h-10 rounded-md border border-[#CBD6E0] bg-white px-3 py-2 text-xs font-semibold text-[#334B5C] transition hover:bg-[#F4F7FA]">Tillåt statistik</button>
          <button type="button" onClick={() => setSettingsOpen((open) => !open)} className="min-h-10 rounded-md px-3 py-2 text-xs font-semibold text-[#225F9E] underline underline-offset-2">{settingsOpen ? 'Stäng inställningar' : 'Anpassa'}</button>
        </div>
      </div>
      {settingsOpen && (
        <div className="mt-4 border-t border-[#E5EBF0] pt-4">
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-5 text-[#425466]">
            <input type="checkbox" checked={statistics} onChange={(event) => setStatistics(event.target.checked)} className="mt-1 h-4 w-4 accent-[#1769D2]" />
            <span><strong className="block text-[#202A32]">Besöksstatistik</strong>Google Analytics via Google Tag. Hjälper oss förstå hur sajten används. Av när du inte har valt att tillåta statistik.</span>
          </label>
          <div className="mt-4 flex flex-wrap gap-2">
            <button type="button" onClick={() => save(statistics)} className="min-h-10 rounded-md bg-[#102B3F] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#183C54]">Spara mitt val</button>
            <button type="button" onClick={() => save(false)} className="min-h-10 rounded-md border border-[#CBD6E0] bg-white px-4 py-2 text-xs font-semibold text-[#334B5C] transition hover:bg-[#F4F7FA]">Bara nödvändiga</button>
          </div>
        </div>
      )}
    </aside>
  );
}
