import { AnimatePresence } from 'framer-motion';
import { AppShell } from './layout/AppShell';
import { LoginScreen } from './screens/LoginScreen';
import { useAppStore } from './store/appStore';

export default function App() {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);

  return (
    <AnimatePresence mode="wait">
      {isAuthenticated ? <AppShell key="app" /> : <LoginScreen key="login" />}
    </AnimatePresence>
  );
}
