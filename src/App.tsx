import { useEffect } from 'react';
import { AppShell } from './components/Layout';
import { TranslateProvider } from './components/Translate';
import { Mascot, Toasts } from './components/ui';
import type { PracticeMode } from './engine/generate';
import { BadgesPage } from './pages/Badges';
import { DashboardPage } from './pages/Dashboard';
import { ExamPage } from './pages/Exam';
import { HomePage } from './pages/Home';
import { LearningPathPage } from './pages/LearningPath';
import { LeaderboardPage } from './pages/Leaderboard';
import { LessonPage, PracticePage } from './pages/Lesson';
import { OnboardingPage } from './pages/Onboarding';
import { PracticeHubPage } from './pages/Practice';
import { ProfilePage } from './pages/Profile';
import { VocabularyPage } from './pages/Vocabulary';
import { navigate, useRoute } from './router';
import { AppProvider, useApp } from './state/AppState';

const PRACTICE_MODES: PracticeMode[] = ['mistakes', 'vocab', 'listening', 'speaking'];

function NotFound() {
  return (
    <div className="page center">
      <Mascot mood="think" size={170} />
      <h1>Halaman tidak ditemukan</h1>
      <button className="btn btn-primary" onClick={() => navigate('/dashboard')}>
        Ke beranda
      </button>
    </div>
  );
}

function Splash() {
  return (
    <div className="splash">
      <Mascot mood="happy" size={150} />
      <p className="muted">Memuat Deutsch Journey…</p>
    </div>
  );
}

function Routes() {
  const { path, segments, query } = useRoute();
  const { ready, user } = useApp();
  const [a, b] = segments;
  const needsUser = !!a && a !== 'start';

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [path]);

  useEffect(() => {
    if (ready && needsUser && !user) navigate('/start');
  }, [ready, needsUser, user]);

  if (!ready) return <Splash />;
  if (!a) return <HomePage />;
  if (a === 'start' || !user) return <OnboardingPage />;
  if (a === 'lesson' && b) return <LessonPage partId={b} jump={query.get('jump') === '1'} />;
  if (a === 'practice' && b) {
    return PRACTICE_MODES.includes(b as PracticeMode) ? <PracticePage mode={b as PracticeMode} /> : <NotFound />;
  }

  let page;
  switch (a) {
    case 'dashboard':
      page = <DashboardPage />;
      break;
    case 'path':
      page = <LearningPathPage level={b ? Number(b) : undefined} />;
      break;
    case 'practice':
      page = <PracticeHubPage />;
      break;
    case 'vocab':
      page = <VocabularyPage />;
      break;
    case 'exam':
      page = <ExamPage />;
      break;
    case 'badges':
      page = <BadgesPage />;
      break;
    case 'leaderboard':
      page = <LeaderboardPage />;
      break;
    case 'profile':
      page = <ProfilePage />;
      break;
    default:
      page = <NotFound />;
  }
  return <AppShell path={path}>{page}</AppShell>;
}

export default function App() {
  return (
    <AppProvider>
      <TranslateProvider>
        <Routes />
        <Toasts />
      </TranslateProvider>
    </AppProvider>
  );
}
