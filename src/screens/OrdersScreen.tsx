import { useMemo, useState } from 'react';
import { AppCard } from '../components/AppCard';
import { FilterChips } from '../components/FilterChips';
import { SearchInput } from '../components/SearchInput';
import { StatusBadge } from '../components/StatusBadge';
import { useAppStore } from '../store/appStore';
import type { Attachment, Order, OrderItem, OrderPriority, OrderStatus, ProductTechnique } from '../types/models';
import { euro, shortDate } from '../utils/format';

const statusOptions: Array<OrderStatus | 'Tutti'> = ['Tutti', 'Bozza', 'In verifica', 'In approvazione', 'Confermato', 'In produzione', 'Spedito'];

const createDraft = (clientId: string, contactId: string, shippingAddressId: string, productId: string, productCode: string): Order => ({
  id: `order-${Math.random().toString(36).slice(2, 8)}`,
  orderNumber: `LG-2026-${Math.floor(Math.random() * 900 + 100)}`,
  clientId,
  contactId,
  status: 'Bozza',
  priority: 'Media',
  requestedDeliveryDate: '2026-04-30',
  shippingAddressId,
  urgent: false,
  budgetExpected: 0,
  agentDiscount: 0,
  estimatedMargin: 30,
  officeOwner: 'Backoffice interno',
  graphicCheckStatus: 'Non avviata',
  notes: '',
  graphicNotes: '',
  items: [{ id: `item-${Math.random().toString(36).slice(2, 8)}`, productId, productCode, quantity: 240, unitPrice: 0, technique: 'Serigrafia', colorCount: 1, printColors: ['Nero'] }],
  attachmentIds: [],
  updatedAt: new Date().toISOString(),
  createdAt: new Date().toISOString()
});

export function OrdersScreen({ mode }: { mode: 'list' | 'new' | 'detail' }) {
  const clients = useAppStore((state) => state.clients);
  const products = useAppStore((state) => state.products);
  const orders = useAppStore((state) => state.orders);
  const attachments = useAppStore((state) => state.attachments);
  const selectedClientId = useAppStore((state) => state.ui.selectedClientId);
  const selectedOrderId = useAppStore((state) => state.ui.selectedOrderId);
  const selectedProductId = useAppStore((state) => state.ui.selectedProductId);
  const setSelectedOrder = useAppStore((state) => state.setSelectedOrder);
  const setSelectedClient = useAppStore((state) => state.setSelectedClient);
  const setSelectedProduct = useAppStore((state) => state.setSelectedProduct);
  const setSelectedScreen = useAppStore((state) => state.setSelectedScreen);
  const addAttachmentToOrder = useAppStore((state) => state.addAttachmentToOrder);
  const saveDraftOrder = useAppStore((state) => state.saveDraftOrder);
  const updateOrder = useAppStore((state) => state.updateOrder);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Tutti');

  const firstClient = clients.find((client) => client.id === selectedClientId) ?? clients[0];
  const firstProduct = products.find((product) => product.id === selectedProductId) ?? products[0];
  const selectedOrder = orders.find((order) => order.id === selectedOrderId) ?? orders[0];
  const [draft, setDraft] = useState<Order>(() => createDraft(firstClient.id, firstClient.contacts[0].id, firstClient.addresses[0].id, firstProduct.id, firstProduct.code));

  const filtered = useMemo(() => orders.filter((order) => {
    const client = clients.find((item) => item.id === order.clientId);
    const matchSearch = `${order.orderNumber} ${client?.companyName ?? ''}`.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === 'Tutti' || order.status === statusFilter;
    return matchSearch && matchStatus;
  }), [clients, orders, search, statusFilter]);

  if (mode === 'new') {
    const currentClient = clients.find((client) => client.id === draft.clientId) ?? clients[0];
    const currentProduct = products.find((product) => product.id === draft.items[0]?.productId) ?? products[0];
    const currentItem = draft.items[0] as OrderItem;
    const dynamicTechnique = currentItem.technique;
    const draftAttachments = attachments.filter((attachment) => draft.attachmentIds.includes(attachment.id));

    return (
      <div className="space-y-4">
        <AppCard title="Nuovo ordine" subtitle="configuratore" action={<StatusBadge label={draft.status} />}>
          <div className="space-y-3">
            <select className="field" value={draft.clientId} onChange={(event) => {
              const client = clients.find((item) => item.id === event.target.value) ?? clients[0];
              setDraft({ ...draft, clientId: client.id, contactId: client.contacts[0].id, shippingAddressId: client.addresses[0].id });
              setSelectedClient(client.id);
            }}>
              {clients.map((client) => <option key={client.id} value={client.id}>{client.companyName}</option>)}
            </select>
            <select className="field" value={draft.contactId} onChange={(event) => setDraft({ ...draft, contactId: event.target.value })}>
              {currentClient.contacts.map((contact) => <option key={contact.id} value={contact.id}>{contact.firstName} {contact.lastName}</option>)}
            </select>
            <select className="field" value={currentItem.productId} onChange={(event) => {
              const product = products.find((item) => item.id === event.target.value) ?? products[0];
              setDraft({ ...draft, items: [{ ...currentItem, productId: product.id, productCode: product.code, unitPrice: product.indicativePrice ?? 0 }] });
              setSelectedProduct(product.id);
            }}>
              {products.map((product) => <option key={product.id} value={product.id}>{product.name}</option>)}
            </select>
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={currentItem.productCode} readOnly />
              <input className="field" type="number" value={currentItem.quantity} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, quantity: Number(event.target.value) || 0 }] })} placeholder="Quantita" />
            </div>
            <select className="field" value={currentItem.technique} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, technique: event.target.value as ProductTechnique }] })}>
              {currentProduct.techniques.map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            {dynamicTechnique === 'Serigrafia' ? (
              <div className="grid gap-3 rounded-3xl border border-border bg-slate-50 p-3">
                <div className="grid grid-cols-2 gap-3">
                  <input className="field" type="number" value={currentItem.colorCount ?? 1} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, colorCount: Number(event.target.value) || 1 }] })} placeholder="Numero colori" />
                  <input className="field" value={(currentItem.printColors ?? []).join(', ')} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, printColors: event.target.value.split(',').map((item) => item.trim()).filter(Boolean) }] })} placeholder="Colori stampa" />
                </div>
                <input className="field" value={currentItem.printSide ?? ''} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, printSide: event.target.value }] })} placeholder="Lato stampa" />
                <textarea className="field min-h-24" value={currentItem.firingNotes ?? ''} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, firingNotes: event.target.value }] })} placeholder="Note forno o vetrificazione" />
              </div>
            ) : null}
            {dynamicTechnique === 'Incisione laser' ? (
              <div className="grid gap-3 rounded-3xl border border-border bg-slate-50 p-3">
                <input className="field" value={currentItem.engravingArea ?? ''} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, engravingArea: event.target.value }] })} placeholder="Area incisione" />
                <textarea className="field min-h-24" value={currentItem.engravingNotes ?? ''} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, engravingNotes: event.target.value }] })} placeholder="Profondita o note incisione" />
              </div>
            ) : null}
            {dynamicTechnique === 'MID' ? (
              <div className="grid gap-3 rounded-3xl border border-border bg-slate-50 p-3">
                <label className="flex items-center gap-3 text-sm text-slate-600"><input type="checkbox" checked={Boolean(currentItem.midRequired)} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, midRequired: event.target.checked }] })} /> Richiesta stazza MID</label>
                <textarea className="field min-h-24" value={currentItem.complianceNotes ?? ''} onChange={(event) => setDraft({ ...draft, items: [{ ...currentItem, complianceNotes: event.target.value }] })} placeholder="Note conformita e stazza" />
              </div>
            ) : null}
            <div className="grid grid-cols-2 gap-3">
              <input className="field" type="number" value={draft.budgetExpected} onChange={(event) => setDraft({ ...draft, budgetExpected: Number(event.target.value) || 0 })} placeholder="Budget previsto" />
              <input className="field" type="number" value={draft.agentDiscount} onChange={(event) => setDraft({ ...draft, agentDiscount: Number(event.target.value) || 0 })} placeholder="Sconto agente" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <select className="field" value={draft.priority} onChange={(event) => setDraft({ ...draft, priority: event.target.value as OrderPriority })}>
                {['Bassa', 'Media', 'Alta'].map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <select className="field" value={draft.status} onChange={(event) => setDraft({ ...draft, status: event.target.value as OrderStatus })}>
                {statusOptions.filter((item) => item !== 'Tutti').map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <textarea className="field min-h-24" value={draft.notes} onChange={(event) => setDraft({ ...draft, notes: event.target.value })} placeholder="Note ordine" />
            <textarea className="field min-h-24" value={draft.graphicNotes} onChange={(event) => setDraft({ ...draft, graphicNotes: event.target.value })} placeholder="Note per grafica" />
            <AppCard title="Logo e media" subtitle="allegati" className="bg-slate-50">
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  {['Scatta foto logo', 'Carica file logo', 'Foto esempio concorrente', 'Note vocali simulate'].map((label) => (
                    <button key={label} type="button" className="btn-secondary" onClick={() => {
                      const attachment: Attachment = { id: `attachment-${Math.random().toString(36).slice(2, 8)}`, orderId: draft.id, name: `${label}.png`, type: label.includes('vocali') ? 'voice' : 'png', tag: label.includes('concorrente') ? 'Esempio' : label.includes('vocali') ? 'Brief grafico' : 'Logo principale', url: '#', previewUrl: '#', needsReview: label.includes('logo'), consentGranted: true, createdAt: new Date().toISOString() };
                      addAttachmentToOrder(draft.id, attachment);
                      setDraft((current) => ({ ...current, attachmentIds: [...current.attachmentIds, attachment.id] }));
                    }}>{label}</button>
                  ))}
                </div>
                <div className="space-y-2">
                  {draftAttachments.length === 0 ? <div className="rounded-2xl border border-dashed border-border p-4 text-sm text-slate-500">Nessun allegato ancora inserito.</div> : draftAttachments.map((attachment) => <div key={attachment.id} className="rounded-2xl border border-border bg-white p-3 text-sm text-slate-600">{attachment.name} · {attachment.tag}</div>)}
                </div>
              </div>
            </AppCard>
          </div>
        </AppCard>
        <div className="fixed inset-x-0 bottom-20 mx-auto flex max-w-md gap-3 px-4">
          <button type="button" className="btn-secondary flex-1" onClick={() => saveDraftOrder({ ...draft, items: [{ ...currentItem, unitPrice: currentProduct.indicativePrice ?? 0 }], updatedAt: new Date().toISOString() })}>Salva bozza</button>
          <button type="button" className="btn-primary flex-1" onClick={() => {
            const readyOrder = { ...draft, items: [{ ...currentItem, unitPrice: currentProduct.indicativePrice ?? 0 }], updatedAt: new Date().toISOString() };
            updateOrder(readyOrder);
            setSelectedOrder(readyOrder.id);
            setSelectedScreen('order-detail');
          }}>Genera riepilogo</button>
        </div>
      </div>
    );
  }

  if (mode === 'detail' && selectedOrder) {
    const client = clients.find((item) => item.id === selectedOrder.clientId);
    const item = selectedOrder.items[0];
    const product = products.find((entry) => entry.id === item?.productId);
    const orderAttachments = attachments.filter((attachment) => selectedOrder.attachmentIds.includes(attachment.id));
    return (
      <div className="space-y-4">
        <AppCard title={selectedOrder.orderNumber} subtitle="dettaglio ordine" action={<StatusBadge label={selectedOrder.status} />}>
          <div className="space-y-2 text-sm text-slate-600">
            <div>Cliente: {client?.companyName}</div>
            <div>Articolo: {product?.name}</div>
            <div>Lavorazione: {item?.technique}</div>
            <div>Budget: {euro(selectedOrder.budgetExpected)} · Sconto {selectedOrder.agentDiscount}% · Margine {selectedOrder.estimatedMargin}%</div>
            <div>Referente interno: {selectedOrder.officeOwner}</div>
            <div>Verifica grafica: {selectedOrder.graphicCheckStatus}</div>
          </div>
        </AppCard>
        <AppCard title="Timeline stato" subtitle="progressione">
          <div className="space-y-3">{['Bozza', 'In verifica', 'In approvazione', 'Confermato', 'In produzione', 'Spedito'].map((status) => <div key={status} className="flex items-center justify-between rounded-3xl border border-border p-3"><span className="text-sm text-slate-700">{status}</span><StatusBadge label={status} /></div>)}</div>
        </AppCard>
        <AppCard title="Allegati" subtitle="ordine">
          <div className="space-y-2">{orderAttachments.length === 0 ? <div className="text-sm text-slate-500">Nessun allegato collegato.</div> : orderAttachments.map((attachment) => <div key={attachment.id} className="rounded-2xl border border-border p-3 text-sm text-slate-600">{attachment.name} · {attachment.tag}</div>)}</div>
        </AppCard>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="btn-secondary" onClick={() => setSelectedScreen('new-order')}>Modifica</button>
          <button type="button" className="btn-primary" onClick={() => { setActiveTab('ai'); setSelectedScreen('ai'); }}>Apri assistente AI</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AppCard title="Ordini" subtitle="pipeline" action={<button type="button" className="btn-secondary" onClick={() => setSelectedScreen('new-order')}>Nuovo ordine</button>}>
        <div className="space-y-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Cerca per numero ordine o cliente" />
          <FilterChips options={statusOptions} value={statusFilter} onChange={setStatusFilter} />
        </div>
      </AppCard>
      <div className="space-y-3">
        {filtered.map((order) => {
          const client = clients.find((item) => item.id === order.clientId);
          return (
            <button key={order.id} type="button" onClick={() => { setSelectedOrder(order.id); setSelectedScreen('order-detail'); }} className="surface w-full p-4 text-left">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-slate-900">{order.orderNumber}</div>
                  <div className="mt-1 text-xs text-slate-500">{client?.companyName} · {order.items[0]?.quantity} pz · {euro(order.budgetExpected)}</div>
                  <div className="mt-2 text-xs text-slate-500">Ultima modifica {shortDate(order.updatedAt)}</div>
                </div>
                <StatusBadge label={order.status} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
