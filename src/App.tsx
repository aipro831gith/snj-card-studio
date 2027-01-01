import { useEffect, useState } from 'react';
import { Building2, ChevronDown, Home, Moon, Sun } from 'lucide-react';
import {
  BUILTIN_XRF_TEMPLATE_ID,
  type AppScreen,
  type BusinessProfile,
  type TemplateRecord,
  type ThemeMode,
} from '@/shared/contracts';
import { db, profilesRepo, templatesRepo } from '@/db/dexieDb';
import { DEFAULT_SNJ_PROFILE, seedDefaultsIfNeeded } from '@/db/seedDefaults';
import { HomeTemplateLibrary } from '@/modules/template-library/HomeTemplateLibrary';
import { BusinessProfileSwitcher } from '@/modules/business-profiles/BusinessProfileSwitcher';
import { FabImporter } from '@/modules/fab-importer/FabImporter';
import { SandboxedTemplateFrame } from '@/modules/template-runtime/SandboxedTemplateFrame';
import { XrfStudio } from '@/modules/xrf-studio/XrfStudio';

export function App() {
  const [ready, setReady] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [screen, setScreen] = useState<AppScreen>('studio');
  const [profiles, setProfiles] = useState<BusinessProfile[]>([DEFAULT_SNJ_PROFILE]);
  const [activeProfileId, setActiveProfileId] = useState<string>(DEFAULT_SNJ_PROFILE.id);
  const [templates, setTemplates] = useState<TemplateRecord[]>([]);
  const [activeTemplateId, setActiveTemplateId] = useState<string>(BUILTIN_XRF_TEMPLATE_ID);
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? null : cur)), 2800);
  };

  const refreshData = async () => {
    const [pList, tList, savedProfileId] = await Promise.all([
      profilesRepo.list(),
      templatesRepo.list(),
      profilesRepo.getActiveId(),
    ]);
    setProfiles(pList.length > 0 ? pList : [DEFAULT_SNJ_PROFILE]);
    setTemplates(tList);
    if (savedProfileId && pList.some((p) => p.id === savedProfileId)) {
      setActiveProfileId(savedProfileId);
    } else if (pList[0]) {
      setActiveProfileId(pList[0].id);
    }
    return tList;
  };

  useEffect(() => {
    (async () => {
      await seedDefaultsIfNeeded();
      const savedTheme = await db.appSettings.get('theme_mode');
      if (savedTheme?.value === 'dark' || savedTheme?.value === 'light') {
        setTheme(savedTheme.value);
        document.documentElement.setAttribute('data-theme', savedTheme.value);
      }
      const tList = await refreshData();
      const defaultTpl = tList.find((t) => t.isDefaultLaunch);
      if (defaultTpl) {
        setActiveTemplateId(defaultTpl.id);
        setScreen('studio');
      } else {
        setScreen('home');
      }
      setReady(true);
    })();
    const onKeyUpper = (e: Event) => {
      const target = e.target as HTMLInputElement | null;
      if (!target || target.tagName !== 'INPUT') return;
      const t = (target.getAttribute('type') || 'text').toLowerCase();
      if (t !== 'text' && t !== 'search') return;
      const upper = target.value.toUpperCase();
      if (target.value !== upper) {
        const s = target.selectionStart;
        const en = target.selectionEnd;
        target.value = upper;
        if (s !== null && en !== null) {
          try { target.setSelectionRange(s, en); } catch { /* ignore */ }
        }
      }
    };
    document.addEventListener('input', onKeyUpper, true);
    return () => document.removeEventListener('input', onKeyUpper, true);
  }, []);

  const toggleTheme = async () => {
    const next: ThemeMode = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    await db.appSettings.put({ key: 'theme_mode', value: next });
  };

  const activeProfile =
    profiles.find((p) => p.id === activeProfileId) ?? profiles[0] ?? DEFAULT_SNJ_PROFILE;
  const activeTemplate =
    templates.find((t) => t.id === activeTemplateId) ?? templates[0] ?? null;

  if (!ready) {
    return (
      <div className="flex min-h-screen items-center justify-center" style={{ backgroundColor: 'var(--bg-canvas)' }}>
        <p className="font-display text-2xl" style={{ color: 'var(--text-primary)' }}>
          Loading SNJ Card Studio...
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col" style={{ backgroundColor: 'var(--bg-canvas)' }}>
      {/* Sticky 60px Top Taskbar */}
      <header
        className="sticky top-0 z-30 flex h-[60px] items-center justify-between gap-2 px-3 sm:px-6"
        style={{ backgroundColor: 'var(--bg-topbar)', color: 'var(--text-on-topbar)' }}
      >
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => setScreen('home')}
            aria-label="Open Template Library Home"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 transition-colors hover:bg-white/10"
          >
            <Home className="h-4 w-4" strokeWidth={1.75} />
          </button>

          <button
            type="button"
            onClick={() => setScreen('home')}
            className="hidden items-center gap-2 sm:flex"
          >
            <img
              src="./assets/snj_logo_24k.png"
              alt="SNJ Logo"
              className="h-7 w-7 rounded-full object-contain"
            />
            <span className="font-display text-xl font-bold tracking-tight">SNJ Card Studio</span>
          </button>

          <button
            type="button"
            onClick={() => setSwitcherOpen((v) => !v)}
            className="inline-flex min-h-[40px] min-w-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 text-xs font-semibold transition-colors hover:bg-white/15"
            aria-expanded={switcherOpen}
            aria-label="Switch business profile"
          >
            <Building2 className="h-3.5 w-3.5 shrink-0" strokeWidth={1.75} style={{ color: 'var(--accent-gold)' }} />
            <span className="max-w-[140px] truncate sm:max-w-[200px]">{activeProfile.name}</span>
            <ChevronDown className="h-3.5 w-3.5 shrink-0 opacity-80" strokeWidth={1.75} />
          </button>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 transition-colors hover:bg-white/10"
          >
            {theme === 'light' ? (
              <Moon className="h-4 w-4" strokeWidth={1.75} />
            ) : (
              <Sun className="h-4 w-4" strokeWidth={1.75} style={{ color: 'var(--accent-gold)' }} />
            )}
          </button>
        </div>
      </header>

      {/* S-02 Slide-Down Business Profile Switcher */}
      <BusinessProfileSwitcher
        isOpen={switcherOpen}
        profiles={profiles}
        activeProfileId={activeProfile.id}
        onClose={() => setSwitcherOpen(false)}
        onSelect={async (p) => {
          setActiveProfileId(p.id);
          await profilesRepo.setActive(p.id);
          showToast(`Switched to ${p.name}`);
        }}
        onSave={async (p) => {
          await profilesRepo.upsert(p);
          setActiveProfileId(p.id);
          await profilesRepo.setActive(p.id);
          await refreshData();
          showToast(`Saved ${p.name}`);
        }}
        onDelete={async (id) => {
          await profilesRepo.remove(id);
          await refreshData();
          showToast('Business profile removed.');
        }}
      />

      {/* Active Screen */}
      {screen === 'home' ? (
        <HomeTemplateLibrary
          templates={templates}
          onOpenTemplate={(tpl) => {
            setActiveTemplateId(tpl.id);
            setScreen('studio');
          }}
          onToggleDefault={async (id) => {
            await templatesRepo.setDefault(id);
            await refreshData();
            showToast('Default launch template updated.');
          }}
          onDeleteTemplate={async (id) => {
            await templatesRepo.remove(id);
            await refreshData();
            showToast('Template deleted.');
          }}
        />
      ) : activeTemplate && activeTemplate.kind !== 'BUILTIN_XRF' ? (
        <main className="flex w-full flex-1 flex-col">
          <SandboxedTemplateFrame
            template={activeTemplate}
            activeProfile={activeProfile}
            theme={theme}
          />
        </main>
      ) : activeTemplate ? (
        <main className="flex w-full flex-1 flex-col">
          <SandboxedTemplateFrame
            template={activeTemplate}
            activeProfile={activeProfile}
            theme={theme}
            srcUrl="./templates/snj_default_xrf_studio.html"
          />
        </main>
      ) : (
        <XrfStudio activeProfile={activeProfile} onToast={showToast} />
      )}

      {/* S-03 Satin Gold Floating '+' FAB */}
      <FabImporter
        onToast={showToast}
        onImportTemplate={async (input) => {
          const created = await templatesRepo.importHtml(input);
          await refreshData();
          setActiveTemplateId(created.id);
          setScreen('studio');
        }}
      />

      {/* Toast Notification */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-5 py-2.5 text-xs font-semibold shadow-lg"
          style={{
            backgroundColor: 'var(--bg-topbar)',
            color: 'var(--text-on-topbar)',
            border: '1px solid var(--accent-gold)',
          }}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
