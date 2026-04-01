import { useMemo, useState } from 'react';
import { AppCard } from '../components/AppCard';
import { FilterChips } from '../components/FilterChips';
import { SearchInput } from '../components/SearchInput';
import { StatusBadge } from '../components/StatusBadge';
import { useAppStore } from '../store/appStore';
import type { Client, ClientActivityType } from '../types/models';
import { euro, shortDate } from '../utils/format';

const activityFilters: Array<ClientActivityType | 'Tutti'> = ['Tutti', 'Bar', 'Ristorante', 'Hotel', 'Birreria', 'Enoteca', 'Altro'];
const statusFilters = ['Tutti', 'Attivo', 'Prospect', 'Sospeso'] as const;

const blankClient = (): Client => ({
  id: `client-${Math.random().toString(36).slice(2, 8)}`,
  vatNumber: '',
  companyName: '',
  activityType: 'Bar',
  status: 'Prospect',
  email: '',
  phone: '',
  pec: '',
  sdi: '',
  commercialNotes: '',
  city: '',
  budgetAllocated: 8000,
  budgetUsed: 0,
  contacts: [{ id: `contact-${Math.random().toString(36).slice(2, 8)}`, firstName: '', lastName: '', role: 'Referente principale', phone: '', email: '', isPrimary: true }],
  addresses: [{ id: `address-${Math.random().toString(36).slice(2, 8)}`, label: 'Sede principale', addressLine: '', postalCode: '', city: '', province: '', country: 'Italia', isPrimary: true }],
  attachments: [],
  visitNotes: []
});

export function ClientsScreen({ mode }: { mode: 'list' | 'new' | 'detail' }) {
  const clients = useAppStore((state) => state.clients);
  const selectedClientId = useAppStore((state) => state.ui.selectedClientId);
  const setSelectedClient = useAppStore((state) => state.setSelectedClient);
  const setSelectedScreen = useAppStore((state) => state.setSelectedScreen);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const addClient = useAppStore((state) => state.addClient);
  const updateClient = useAppStore((state) => state.updateClient);
  const lookupVat = useAppStore((state) => state.lookupVat);
  const [search, setSearch] = useState('');
  const [activityFilter, setActivityFilter] = useState<string>('Tutti');
  const [statusFilter, setStatusFilter] = useState<string>('Tutti');
  const [loadingVat, setLoadingVat] = useState(false);
  const [vatFound, setVatFound] = useState(false);
  const [form, setForm] = useState<Client>(blankClient());

  const selectedClient = clients.find((client) => client.id === selectedClientId) ?? clients[0];

  const filtered = useMemo(() => clients.filter((client) => {
    const haystack = `${client.companyName} ${client.vatNumber} ${client.city} ${client.contacts.map((contact) => `${contact.firstName} ${contact.lastName}`).join(' ')}`.toLowerCase();
    const matchSearch = haystack.includes(search.toLowerCase());
    const matchActivity = activityFilter === 'Tutti' || client.activityType === activityFilter;
    const matchStatus = statusFilter === 'Tutti' || client.status === statusFilter;
    return matchSearch && matchActivity && matchStatus;
  }), [clients, search, activityFilter, statusFilter]);

  if (mode === 'new') {
    const primaryAddress = form.addresses[0];
    const primaryContact = form.contacts[0];
    return (
      <div className="space-y-4">
        <AppCard title="Nuovo cliente" subtitle="onboarding P.IVA" action={<button type="button" className="text-xs font-semibold text-slate-500" onClick={() => setSelectedScreen('clients')}>Chiudi</button>}>
          <div className="space-y-4">
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <input className="field" value={form.vatNumber} onChange={(event) => setForm({ ...form, vatNumber: event.target.value })} placeholder="Partita IVA" />
              <button type="button" className="btn-secondary" onClick={async () => {
                setLoadingVat(true);
                setVatFound(false);
                const result = await lookupVat(form.vatNumber);
                setLoadingVat(false);
                if (result) {
                  setForm((current) => ({
                    ...current,
                    companyName: result.companyName ?? current.companyName,
                    email: result.email ?? current.email,
                    phone: result.phone ?? current.phone,
                    pec: result.pec ?? current.pec,
                    sdi: result.sdi ?? current.sdi,
                    city: result.city ?? current.city,
                    addresses: [{ ...current.addresses[0], city: result.city ?? current.addresses[0].city }]
                  }));
                  setVatFound(true);
                }
              }}>{loadingVat ? 'Ricerca...' : 'Cerca da P.IVA'}</button>
            </div>
            {vatFound ? <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700">Dati recuperati correttamente dal mock locale.</div> : null}
            <button type="button" className="btn-secondary w-full" onClick={() => setForm({
              ...form,
              vatNumber: '55566778899',
              companyName: 'Enoteca San Lorenzo',
              email: 'c.sala@enotecaslorenzo.it',
              phone: '045 332211',
              pec: 'slorenzo@pec.it',
              sdi: 'ENS4455',
              activityType: 'Enoteca',
              city: 'Verona',
              commercialNotes: 'Lead caldo da chiudere entro il mese.',
              addresses: [{ ...primaryAddress, city: 'Verona', province: 'VR', postalCode: '37121', addressLine: 'Piazza Erbe 4' }],
              contacts: [{ ...primaryContact, firstName: 'Carlo', lastName: 'Sala', phone: '349 2211443', email: 'c.sala@enotecaslorenzo.it' }]
            })}>Compila dati demo</button>
            <input className="field" value={form.companyName} onChange={(event) => setForm({ ...form, companyName: event.target.value })} placeholder="Ragione sociale" />
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={primaryAddress.addressLine} onChange={(event) => setForm({ ...form, addresses: [{ ...primaryAddress, addressLine: event.target.value }] })} placeholder="Indirizzo" />
              <input className="field" value={primaryAddress.postalCode} onChange={(event) => setForm({ ...form, addresses: [{ ...primaryAddress, postalCode: event.target.value }] })} placeholder="CAP" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={primaryAddress.city} onChange={(event) => setForm({ ...form, city: event.target.value, addresses: [{ ...primaryAddress, city: event.target.value }] })} placeholder="Citta" />
              <input className="field" value={primaryAddress.province} onChange={(event) => setForm({ ...form, addresses: [{ ...primaryAddress, province: event.target.value }] })} placeholder="Provincia" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={form.phone} onChange={(event) => setForm({ ...form, phone: event.target.value })} placeholder="Telefono" />
              <input className="field" value={form.email} onChange={(event) => setForm({ ...form, email: event.target.value })} placeholder="Email" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={form.pec} onChange={(event) => setForm({ ...form, pec: event.target.value })} placeholder="PEC" />
              <input className="field" value={form.sdi} onChange={(event) => setForm({ ...form, sdi: event.target.value })} placeholder="SDI" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={primaryContact.firstName} onChange={(event) => setForm({ ...form, contacts: [{ ...primaryContact, firstName: event.target.value }] })} placeholder="Referente nome" />
              <input className="field" value={primaryContact.lastName} onChange={(event) => setForm({ ...form, contacts: [{ ...primaryContact, lastName: event.target.value }] })} placeholder="Referente cognome" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input className="field" value={primaryContact.phone} onChange={(event) => setForm({ ...form, contacts: [{ ...primaryContact, phone: event.target.value }] })} placeholder="Cellulare referente" />
              <input className="field" value={primaryContact.email} onChange={(event) => setForm({ ...form, contacts: [{ ...primaryContact, email: event.target.value }] })} placeholder="Email referente" />
            </div>
            <select className="field" value={form.activityType} onChange={(event) => setForm({ ...form, activityType: event.target.value as ClientActivityType })}>
              {activityFilters.filter((item) => item !== 'Tutti').map((item) => <option key={item} value={item}>{item}</option>)}
            </select>
            <textarea className="field min-h-28" value={form.commercialNotes} onChange={(event) => setForm({ ...form, commercialNotes: event.target.value })} placeholder="Note commerciali" />
            <button type="button" className="btn-primary w-full" onClick={() => {
              if (!form.companyName || !form.vatNumber) return;
              addClient(form);
            }}>Salva cliente</button>
          </div>
        </AppCard>
      </div>
    );
  }

  if (mode === 'detail' && selectedClient) {
    return (
      <div className="space-y-4">
        <AppCard title={selectedClient.companyName} subtitle="scheda cliente" action={<StatusBadge label={selectedClient.status} />}>
          <div className="space-y-3 text-sm text-slate-600">
            <div>{selectedClient.activityType} · {selectedClient.city} · P.IVA {selectedClient.vatNumber}</div>
            <div>{selectedClient.email} · {selectedClient.phone}</div>
            <div className="rounded-3xl bg-slate-50 p-3">Budget cliente {euro(selectedClient.budgetAllocated)} · utilizzato {euro(selectedClient.budgetUsed)}</div>
            <div className="flex gap-2">
              <button type="button" className="btn-primary flex-1" onClick={() => { setActiveTab('orders'); setSelectedScreen('new-order'); }}>Nuovo ordine</button>
              <button type="button" className="btn-secondary flex-1" onClick={() => { setActiveTab('ai'); setSelectedScreen('ai'); }}>Avvia assistente AI</button>
            </div>
          </div>
        </AppCard>
        <AppCard title="Referenti" subtitle="contatti">
          <div className="space-y-3">{selectedClient.contacts.map((contact) => <div key={contact.id} className="rounded-3xl border border-border p-3"><div className="text-sm font-semibold text-slate-900">{contact.firstName} {contact.lastName}</div><div className="text-xs text-slate-500">{contact.role} · {contact.phone} · {contact.email}</div></div>)}</div>
        </AppCard>
        <AppCard title="Storico e timeline" subtitle="attivita">
          <div className="space-y-3">{selectedClient.visitNotes.map((note) => <div key={note.id} className="rounded-3xl border border-border p-3"><div className="text-sm font-semibold text-slate-900">{note.title}</div><div className="mt-1 text-xs text-slate-500">{shortDate(note.createdAt)} · {note.content}</div><div className="mt-2 text-xs font-medium text-slate-700">Prossimo step: {note.nextStep}</div></div>)}</div>
        </AppCard>
        <button type="button" className="btn-secondary w-full" onClick={() => setSelectedScreen('clients')}>Torna alla lista</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AppCard title="Clienti" subtitle="anagrafica" action={<button type="button" className="btn-secondary" onClick={() => setSelectedScreen('new-client')}>Nuovo cliente</button>}>
        <div className="space-y-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Cerca per ragione sociale, P.IVA, citta o referente" />
          <FilterChips options={activityFilters} value={activityFilter} onChange={setActivityFilter} />
          <FilterChips options={[...statusFilters]} value={statusFilter} onChange={setStatusFilter} />
        </div>
      </AppCard>
      <div className="space-y-3">
        {filtered.map((client) => (
          <button key={client.id} type="button" onClick={() => { setSelectedClient(client.id); setSelectedScreen('client-detail'); }} className="surface w-full p-4 text-left">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">{client.companyName}</div>
                <div className="mt-1 text-xs text-slate-500">{client.activityType} · {client.city} · P.IVA {client.vatNumber}</div>
                <div className="mt-2 text-xs text-slate-500">Ultimo ordine {client.lastOrderAt ? shortDate(client.lastOrderAt) : 'Nessuno'} </div>
              </div>
              <StatusBadge label={client.status} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
