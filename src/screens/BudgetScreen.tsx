import { AppCard } from '../components/AppCard';
import { useAppStore } from '../store/appStore';
import { euro } from '../utils/format';

export function BudgetScreen() {
  const budget = useAppStore((state) => state.budget);
  const clients = useAppStore((state) => state.clients);
  const orders = useAppStore((state) => state.orders);
  return (
    <div className="space-y-4">
      <AppCard title="Budget" subtitle={budget.monthLabel}>
        <div className="grid grid-cols-2 gap-3">
          <div className="rounded-3xl border border-border bg-slate-50 p-3"><div className="text-xs text-slate-500">Assegnato</div><div className="mt-1 text-lg font-semibold">{euro(budget.monthlyAssigned)}</div></div>
          <div className="rounded-3xl border border-border bg-slate-50 p-3"><div className="text-xs text-slate-500">Utilizzato</div><div className="mt-1 text-lg font-semibold">{euro(budget.monthlyUsed)}</div></div>
          <div className="rounded-3xl border border-border bg-slate-50 p-3"><div className="text-xs text-slate-500">Residuo</div><div className="mt-1 text-lg font-semibold">{euro(budget.monthlyAssigned - budget.monthlyUsed)}</div></div>
          <div className="rounded-3xl border border-border bg-slate-50 p-3"><div className="text-xs text-slate-500">Margine medio</div><div className="mt-1 text-lg font-semibold">{budget.averageMargin}%</div></div>
        </div>
      </AppCard>
      <AppCard title="Top clienti del mese" subtitle="ranking">
        <div className="space-y-3">{budget.topClients.map((item) => <div key={item.clientId} className="flex items-center justify-between rounded-3xl border border-border p-3"><span className="text-sm text-slate-700">{clients.find((client) => client.id === item.clientId)?.companyName}</span><strong className="text-sm text-slate-900">{euro(item.amount)}</strong></div>)}</div>
      </AppCard>
      <AppCard title="Ordini ad alto valore" subtitle="focus">
        <div className="space-y-3">{budget.highValueOrders.map((item) => <div key={item.orderId} className="flex items-center justify-between rounded-3xl border border-border p-3"><span className="text-sm text-slate-700">{orders.find((order) => order.id === item.orderId)?.orderNumber}</span><strong className="text-sm text-slate-900">{euro(item.amount)}</strong></div>)}</div>
      </AppCard>
    </div>
  );
}
