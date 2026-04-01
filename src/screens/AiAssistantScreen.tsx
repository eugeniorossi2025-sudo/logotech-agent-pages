import { useState } from 'react';
import { AppCard } from '../components/AppCard';
import { useAppStore } from '../store/appStore';

const prompts = [
  'Suggerisci articolo per ristorante',
  'Riassumi visita cliente',
  'Controlla se l ordine e completo',
  'Prepara brief per grafica',
  'Prepara messaggio WhatsApp al cliente',
  'Spiega differenza tra laser e serigrafia',
  'Suggerisci upsell'
];

export function AiAssistantScreen() {
  const messages = useAppStore((state) => state.aiMessages);
  const clients = useAppStore((state) => state.clients);
  const orders = useAppStore((state) => state.orders);
  const products = useAppStore((state) => state.products);
  const selectedClientId = useAppStore((state) => state.ui.selectedClientId);
  const selectedOrderId = useAppStore((state) => state.ui.selectedOrderId);
  const selectedProductId = useAppStore((state) => state.ui.selectedProductId);
  const sendAiMessageMock = useAppStore((state) => state.sendAiMessageMock);
  const [value, setValue] = useState('');

  const selectedClient = clients.find((client) => client.id === selectedClientId);
  const selectedOrder = orders.find((order) => order.id === selectedOrderId);
  const selectedProduct = products.find((product) => product.id === selectedProductId);

  return (
    <div className="space-y-4">
      <AppCard title="Assistente AI" subtitle="operativo">
        <div className="flex gap-2 overflow-x-auto pb-1">
          {prompts.map((prompt) => (
            <button key={prompt} type="button" className="chip whitespace-nowrap" onClick={() => sendAiMessageMock(prompt)}>{prompt}</button>
          ))}
        </div>
      </AppCard>
      <AppCard title="Contesto attuale" subtitle="pratica">
        <div className="space-y-2 text-sm text-slate-600">
          <div>Cliente attuale: {selectedClient?.companyName ?? 'Nessuno selezionato'}</div>
          <div>Ordine attuale: {selectedOrder?.orderNumber ?? 'Nessuno selezionato'}</div>
          <div>Articolo selezionato: {selectedProduct?.name ?? 'Nessuno selezionato'}</div>
        </div>
      </AppCard>
      <AppCard title="Chat" subtitle="messaggi">
        <div className="space-y-3">
          {messages.map((message) => (
            <div key={message.id} className={`max-w-[88%] rounded-3xl px-4 py-3 text-sm leading-6 ${message.role === 'assistant' ? 'bg-slate-100 text-slate-700' : 'ml-auto bg-ink text-white'}`}>
              {message.content}
            </div>
          ))}
          <div className="grid grid-cols-[1fr_auto] gap-2 pt-2">
            <input className="field" value={value} onChange={(event) => setValue(event.target.value)} placeholder="Scrivi richiesta operativa" />
            <button type="button" className="btn-primary" onClick={() => { sendAiMessageMock(value); setValue(''); }}>Invia</button>
          </div>
        </div>
      </AppCard>
    </div>
  );
}
