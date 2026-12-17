import {
  BarChart3,
  Compass,
  LayoutDashboard,
  Menu,
  Receipt,
  Upload,
  X,
} from 'lucide-react';
import { ComponentType, useEffect, useState } from 'react';
import { ChallengesScreen } from './components/ChallengesScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { ProfileAvatar } from './components/DemoNoticeBar';
import { ExpensesScreen } from './components/ExpensesScreen';
import { ProductivityScreen } from './components/ProductivityScreen';
import { UploadConceptModal } from './components/UploadConceptModal';
import { UploadScreen } from './components/UploadScreen';
import { SAMPLE_PROFILE, ScreenId } from './data/sampleYearData';

interface NavItem {
  id: ScreenId;
  label: string;
  icon: ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'overview', label: 'Yearly Overview', icon: LayoutDashboard },
  { id: 'productivity', label: 'Activity & Achievements', icon: BarChart3 },
  { id: 'expenses', label: 'Expense Summary', icon: Receipt },
  { id: 'challenges', label: 'Challenges & Plans', icon: Compass },
  { id: 'upload', label: 'Document Upload Demo', icon: Upload },
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState<ScreenId>('overview');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);

  const currentNav = NAV_ITEMS.find((item) => item.id === activeScreen) ?? NAV_ITEMS[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeScreen]);

  const handleSelectScreen = (screen: ScreenId) => {
    setActiveScreen(screen);
    setIsMobileNavOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {isMobileNavOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden"
          onClick={() => setIsMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-200 lg:translate-x-0 ${
          isMobileNavOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        aria-label="Primary Sidebar Navigation"
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-5">
          <button
            type="button"
            onClick={() => handleSelectScreen('overview')}
            className="text-left font-display text-sm font-bold tracking-tight text-slate-900 whitespace-nowrap truncate"
          >
            Year-in-Review Analyst
          </button>
          <button
            type="button"
            onClick={() => setIsMobileNavOpen(false)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="border-b border-slate-100 px-5 py-3">
          <p className="text-xs font-medium text-slate-500">
            Basic Edition · Static Sample Data
          </p>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.id === activeScreen;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectScreen(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-blue-50 text-blue-800'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive ? 'text-blue-700' : 'text-slate-400'
                  }`}
                  aria-hidden="true"
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <ProfileAvatar size="sm" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-900">
                {SAMPLE_PROFILE.name}
              </p>
              <p className="truncate text-xs text-slate-500">
                Fictional 2025 Sample Profile
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex min-h-screen flex-col lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 px-4 backdrop-blur-sm sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>

            <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-xs sm:text-sm">
              <span className="hidden truncate font-medium text-slate-500 sm:inline">
                Year-in-Review Analyst – Basic Edition
              </span>
              <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
                /
              </span>
              <span className="truncate font-semibold text-slate-900">
                {currentNav.label}
              </span>
            </nav>
          </div>

          <button
            type="button"
            onClick={() => setIsUploadModalOpen(true)}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Upload Demo
          </button>
        </header>

        <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 py-6 sm:px-8 sm:py-8">
          {activeScreen === 'overview' && (
            <DashboardScreen
              onNavigate={handleSelectScreen}
              onOpenUploadModal={() => setIsUploadModalOpen(true)}
            />
          )}
          {activeScreen === 'productivity' && <ProductivityScreen />}
          {activeScreen === 'expenses' && <ExpensesScreen />}
          {activeScreen === 'challenges' && <ChallengesScreen />}
          {activeScreen === 'upload' && <UploadScreen onNavigate={handleSelectScreen} />}
        </main>

        <footer className="border-t border-slate-200 bg-white px-4 py-4 sm:px-8">
          <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-2 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              Year-in-Review Analyst – Basic Edition · Static sample prototype for visual
              demonstration
            </p>
            <p>No AI API, real-time analysis, or document extraction is active</p>
          </div>
        </footer>
      </div>

      <UploadConceptModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
      />
    </div>
  );
}
