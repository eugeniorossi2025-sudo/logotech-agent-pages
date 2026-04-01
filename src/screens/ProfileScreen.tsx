import { AppCard } from '../components/AppCard';
import { StatusBadge } from '../components/StatusBadge';
import { useAppStore } from '../store/appStore';
import { euro, shortDate } from '../utils/format';

export function ProfileScreen() {
  const agent = useAppStore((state) => state.agent);
  const logout = useAppStore((state) => state.logout);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const setSelectedScreen = useAppStore((state) => state.setSelectedScreen);
  const pushToast = useAppStore((state) => state.pushToast);
  return (
    <div className="space-y-4">
      <AppCard title={agent.fullName} subtitle="profilo agente" action={<StatusBadge label="sync" />}>
        <div className="space-y-2 text-sm text-slate-600">
          <div>{agent.email}</div>
          <div>{agent.role} · {agent.salesZone}</div>
          <div>Budget assegnato {euro(agent.monthlyBudget)}</div>
          <div>Ultima sincronizzazione {shortDate(agent.lastSyncAt)}</div>
        </div>
      </AppCard>
      <AppCard title="Impostazioni" subtitle="locale">
        <div className="space-y-3">
          <button type="button" className="btn-secondary w-full justify-start" onClick={() => { setActiveTab('budget'); setSelectedScreen('budget'); }}>Apri budget</button>
          <button type="button" className="btn-secondary w-full justify-start" onClick={() => pushToast('Tema chiaro attivo', 'Il mock e ottimizzato per visuale B2B luminosa.')}>Tema chiaro</button>
          <button type="button" className="btn-secondary w-full justify-start" onClick={() => pushToast('Download offline pronto', 'Pacchetto dati demo preparato in locale.')}>Download dati offline mock</button>
          <button type="button" className="btn-primary w-full" onClick={logout}>Logout</button>
        </div>
      </AppCard>
    </div>
  );
}
