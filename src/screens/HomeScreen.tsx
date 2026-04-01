import { motion } from 'framer-motion';
import { AlertTriangle, ArrowRight, BriefcaseBusiness, ChartNoAxesColumn, CircleDollarSign, FileClock, PencilLine, Users } from 'lucide-react';
import { AppCard } from '../components/AppCard';
import { StatusBadge } from '../components/StatusBadge';
import { useAppStore } from '../store/appStore';
import { euro, shortDate } from '../utils/format';

const icons = [BriefcaseBusiness, PencilLine, Users, CircleDollarSign, ChartNoAxesColumn, CircleDollarSign, CircleDollarSign, FileClock];

export function HomeScreen() {
  const orders = useAppStore((state) => state.orders);
  const activities = useAppStore((state) => state.activities);
  const budget = useAppStore((state) => state.budget);
  const clients = useAppStore((state) => state.clients);
  const notifications = useAppStore((state) => state.notifications);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const setSelectedOrder = useAppStore((state) => state.setSelectedOrder);
  const setSelectedScreen = useAppStore((state) => state.setSelectedScreen);

  const openOrders = orders.filter((order) => ['Bozza', 'In verifica', 'In approvazione'].includes(order.status)).length;
  const drafts = orders.filter((order) => order.status === 'Bozza').length;
  const visitedClients = 9;
  const budgetProgress = Math.round((budget.monthlyUsed / budget.monthlyAssigned) * 100);
  const kpis = [
    ['Ordini aperti', String(openOrders)],
    ['Preventivi in bozza', String(drafts)],
    ['Clienti visitati', String(visitedClients)],
    ['Budget mensile', euro(budget.monthlyAssigned)],
    ['Budget utilizzato', euro(budget.monthlyUsed)],
    ['Pipeline attiva', euro(budget.activePipeline)],
    ['Margine stimato', `${budget.averageMargin}%`],
    ['Ticket grafica', String(orders.filter((item) => item.graphicCheckStatus !== 'Approvata').length)]
  ];

  return (
    <div className="space-y-4">
      <AppCard title="Quadro giornaliero" subtitle="home">
        <div className="grid grid-cols-2 gap-3">
          {kpis.map(([label, value], index) => {
            const Icon = icons[index];
            return (
              <motion.div key={label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.04 }} className="rounded-3xl border border-border bg-slate-50 p-3">
                <Icon className="mb-3 size-4 text-slate-500" />
                <div className="text-xs text-slate-500">{label}</div>
                <div className="mt-1 text-lg font-semibold text-slate-900">{value}</div>
              </motion.div>
            );
          })}
        </div>
        <div className="mt-4 rounded-3xl bg-blush p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">Budget mese</div>
              <div className="text-xs text-slate-500">{budgetProgress}% utilizzato</div>
            </div>
            <StatusBadge label="sync" />
          </div>
          <div className="mt-3 h-2 rounded-full bg-white/80">
            <motion.div initial={{ width: 0 }} animate={{ width: `${budgetProgress}%` }} className="h-2 rounded-full bg-ink" />
          </div>
        </div>
      </AppCard>

      <AppCard title="Ordini da completare" subtitle="riprendi bozza ordine" action={<button type="button" onClick={() => { setActiveTab('orders'); setSelectedScreen('list'); }} className="text-xs font-semibold text-slate-500">Vedi tutti</button>}>
        <div className="space-y-3">
          {orders.slice(0, 3).map((order) => (
            <button key={order.id} type="button" onClick={() => { setActiveTab('orders'); setSelectedOrder(order.id); setSelectedScreen('order-detail'); }} className="flex w-full items-center justify-between rounded-3xl border border-border p-3 text-left">
              <div>
                <div className="text-sm font-semibold text-slate-900">{order.orderNumber}</div>
                <div className="text-xs text-slate-500">Aggiornato {shortDate(order.updatedAt)}</div>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge label={order.status} />
                <ArrowRight className="size-4 text-slate-400" />
              </div>
            </button>
          ))}
        </div>
      </AppCard>

      <AppCard title="Clienti visitati oggi" subtitle="visite">
        <div className="space-y-3">
          {clients.slice(0, 3).map((client) => (
            <div key={client.id} className="flex items-center justify-between rounded-3xl border border-border p-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">{client.companyName}</div>
                <div className="text-xs text-slate-500">{client.city} · {client.activityType}</div>
              </div>
              <StatusBadge label={client.status} />
            </div>
          ))}
        </div>
      </AppCard>

      <AppCard title="Attivita recenti" subtitle="timeline">
        <div className="space-y-3">
          {activities.slice(0, 4).map((activity) => (
            <div key={activity.id} className="rounded-3xl border border-border p-3">
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-slate-900">{activity.title}</div>
                {activity.status ? <StatusBadge label={activity.status} /> : null}
              </div>
              <div className="mt-1 text-xs text-slate-500">{activity.description}</div>
            </div>
          ))}
        </div>
      </AppCard>

      <AppCard title="Alert dati mancanti" subtitle="azioni">
        <div className="space-y-3">
          {notifications.filter((item) => item.type === 'warning').slice(0, 3).map((item) => (
            <div key={item.id} className="flex items-start gap-3 rounded-3xl border border-amber-200 bg-amber-50 p-3">
              <AlertTriangle className="mt-0.5 size-4 text-amber-600" />
              <div>
                <div className="text-sm font-semibold text-amber-900">{item.title}</div>
                <div className="text-xs text-amber-700">{item.description}</div>
              </div>
            </div>
          ))}
        </div>
      </AppCard>
    </div>
  );
}
