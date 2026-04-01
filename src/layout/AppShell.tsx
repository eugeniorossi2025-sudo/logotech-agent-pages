import { AnimatePresence, motion } from 'framer-motion';
import { Bell, Bot, ChartColumn, House, Package, UserRound, Users } from 'lucide-react';
import { HomeScreen } from '../screens/HomeScreen';
import { ClientsScreen } from '../screens/ClientsScreen';
import { CatalogScreen } from '../screens/CatalogScreen';
import { OrdersScreen } from '../screens/OrdersScreen';
import { AiAssistantScreen } from '../screens/AiAssistantScreen';
import { BudgetScreen } from '../screens/BudgetScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { ToastViewport } from '../components/ToastViewport';
import { StatusBadge } from '../components/StatusBadge';
import { useAppStore } from '../store/appStore';
import type { AppTab } from '../types/models';

const tabs: Array<{ id: AppTab; label: string; icon: typeof House }> = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'clients', label: 'Clienti', icon: Users },
  { id: 'catalog', label: 'Catalogo', icon: Package },
  { id: 'orders', label: 'Ordini', icon: ChartColumn },
  { id: 'ai', label: 'Assistente', icon: Bot }
];

const titles: Record<AppTab, string> = {
  home: 'Dashboard operativa',
  clients: 'Clienti e anagrafiche',
  catalog: 'Catalogo commerciale',
  orders: 'Ordini e configuratore',
  ai: 'Assistente AI',
  budget: 'Budget e performance',
  profile: 'Profilo agente'
};

function CurrentScreen() {
  const activeTab = useAppStore((state) => state.ui.activeTab);
  const selectedScreen = useAppStore((state) => state.ui.selectedScreen);

  if (selectedScreen === 'new-client') return <ClientsScreen mode="new" />;
  if (selectedScreen === 'client-detail') return <ClientsScreen mode="detail" />;
  if (selectedScreen === 'product-detail') return <CatalogScreen mode="detail" />;
  if (selectedScreen === 'new-order') return <OrdersScreen mode="new" />;
  if (selectedScreen === 'order-detail') return <OrdersScreen mode="detail" />;
  if (activeTab === 'clients') return <ClientsScreen mode="list" />;
  if (activeTab === 'catalog') return <CatalogScreen mode="list" />;
  if (activeTab === 'orders') return <OrdersScreen mode="list" />;
  if (activeTab === 'ai') return <AiAssistantScreen />;
  if (activeTab === 'budget') return <BudgetScreen />;
  if (activeTab === 'profile') return <ProfileScreen />;
  return <HomeScreen />;
}

export function AppShell() {
  const activeTab = useAppStore((state) => state.ui.activeTab);
  const notifications = useAppStore((state) => state.notifications);
  const agent = useAppStore((state) => state.agent);
  const syncStatus = useAppStore((state) => state.ui.syncStatus);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const setSelectedScreen = useAppStore((state) => state.setSelectedScreen);
  const markNotificationRead = useAppStore((state) => state.markNotificationRead);
  const pushToast = useAppStore((state) => state.pushToast);
  const unread = notifications.filter((item) => !item.read).length;

  const goProfile = () => {
    setActiveTab('profile');
    setSelectedScreen('profile');
  };

  return (
    <>
      <ToastViewport />
      <div className="mx-auto min-h-screen w-full max-w-md bg-[#f8f6f2] text-ink">
        <div className="app-shell relative overflow-hidden bg-transparent shadow-none">
          <div className="sticky top-0 z-20 border-b border-white/70 bg-[#f8f6f2]/95 px-4 pb-3 pt-4 backdrop-blur">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <div className="label-sm">Logotec Agent App</div>
                <div className="mt-1 text-lg font-semibold text-slate-900">{titles[activeTab]}</div>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={goProfile} className="rounded-2xl border border-border bg-white p-2.5 text-slate-600">
                  <UserRound className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    notifications.filter((item) => !item.read).slice(0, 3).forEach((item) => markNotificationRead(item.id));
                    pushToast('Notifiche aggiornate', 'Le notifiche piu recenti sono state segnate come lette.');
                  }}
                  className="relative rounded-2xl border border-border bg-white p-2.5 text-slate-600"
                >
                  <Bell className="size-4" />
                  {unread > 0 ? <span className="absolute -right-1 -top-1 rounded-full bg-rose-500 px-1.5 text-[10px] font-semibold text-white">{unread}</span> : null}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3 rounded-3xl border border-border bg-white px-3 py-2 shadow-soft">
              <div>
                <div className="text-sm font-semibold text-slate-900">{agent.fullName}</div>
                <div className="text-xs text-slate-500">{agent.salesZone}</div>
              </div>
              <StatusBadge label={syncStatus === 'Sincronizzato' ? 'sync' : 'warning'} />
            </div>
          </div>

          <div className="min-h-[calc(100vh-172px)] px-4 pb-28 pt-4">
            <AnimatePresence mode="wait">
              <motion.div key={`${activeTab}-${useAppStore.getState().ui.selectedScreen}`} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }}>
                <CurrentScreen />
              </motion.div>
            </AnimatePresence>
          </div>

          <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md border-t border-border bg-white/95 px-3 pb-[calc(env(safe-area-inset-bottom)+12px)] pt-3 backdrop-blur">
            <div className="grid grid-cols-5 gap-2">
              {tabs.map(({ id, label, icon: Icon }) => {
                const active = activeTab === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => {
                      setActiveTab(id);
                      setSelectedScreen(id);
                    }}
                    className={`flex flex-col items-center justify-center rounded-2xl px-2 py-2 text-[11px] font-semibold transition ${active ? 'bg-ink text-white shadow-soft' : 'text-slate-500'}`}
                  >
                    <Icon className="mb-1 size-4" />
                    {label}
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </div>
    </>
  );
}
