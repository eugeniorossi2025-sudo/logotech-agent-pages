import type { ClientStatus, NotificationType, OrderStatus } from '../types/models';

type BadgeTone = ClientStatus | OrderStatus | NotificationType | 'sync';

const toneMap: Record<BadgeTone, string> = {
  Attivo: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Prospect: 'bg-amber-50 text-amber-700 border-amber-200',
  Sospeso: 'bg-rose-50 text-rose-700 border-rose-200',
  Bozza: 'bg-slate-100 text-slate-700 border-slate-200',
  'In verifica': 'bg-amber-50 text-amber-700 border-amber-200',
  'In approvazione': 'bg-orange-50 text-orange-700 border-orange-200',
  Confermato: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  'In produzione': 'bg-sky-50 text-sky-700 border-sky-200',
  Spedito: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  info: 'bg-slate-100 text-slate-700 border-slate-200',
  warning: 'bg-amber-50 text-amber-700 border-amber-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  sync: 'bg-emerald-50 text-emerald-700 border-emerald-200'
};

export function StatusBadge({ label }: { label: BadgeTone | string }) {
  const tone = toneMap[label as BadgeTone] ?? 'bg-slate-100 text-slate-700 border-slate-200';
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold ${tone}`}>{label}</span>;
}
