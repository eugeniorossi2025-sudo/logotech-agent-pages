import { create } from 'zustand';
import {
  activitiesSeed,
  agentSeed,
  aiConversationSeed,
  attachmentsSeed,
  budgetSeed,
  clientsSeed,
  notificationsSeed,
  ordersSeed,
  productsSeed,
  vatLookupSeed
} from '../data/seed';
import type {
  ActivityItem,
  Agent,
  AiMessage,
  AppTab,
  Attachment,
  BudgetSummary,
  Client,
  LoginFormState,
  NotificationItem,
  Order,
  Product,
  UiToast
} from '../types/models';

interface UiState {
  activeTab: AppTab;
  selectedClientId?: string;
  selectedProductId?: string;
  selectedOrderId?: string;
  selectedScreen: string;
  syncStatus: 'Sincronizzato' | 'In attesa';
  toasts: UiToast[];
}

interface AppState {
  isAuthenticated: boolean;
  authForm: LoginFormState;
  agent: Agent;
  clients: Client[];
  products: Product[];
  orders: Order[];
  attachments: Attachment[];
  notifications: NotificationItem[];
  budget: BudgetSummary;
  aiMessages: AiMessage[];
  activities: ActivityItem[];
  ui: UiState;
  loginDemo: () => void;
  logout: () => void;
  setAuthForm: (payload: Partial<LoginFormState>) => void;
  addClient: (payload: Client) => void;
  updateClient: (payload: Client) => void;
  addOrder: (payload: Order) => void;
  updateOrder: (payload: Order) => void;
  saveDraftOrder: (payload: Order) => void;
  addAttachmentToOrder: (orderId: string, attachment: Attachment) => void;
  setActiveTab: (tab: AppTab) => void;
  setSelectedClient: (clientId?: string) => void;
  setSelectedProduct: (productId?: string) => void;
  setSelectedOrder: (orderId?: string) => void;
  setSelectedScreen: (screen: string) => void;
  sendAiMessageMock: (content: string) => void;
  markNotificationRead: (notificationId: string) => void;
  pushToast: (title: string, description: string) => void;
  dismissToast: (toastId: string) => void;
  lookupVat: (vatNumber: string) => Promise<Partial<Client> | null>;
}

const createId = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 9)}`;

const initialUi: UiState = {
  activeTab: 'home',
  selectedClientId: clientsSeed[0]?.id,
  selectedProductId: productsSeed[0]?.id,
  selectedOrderId: ordersSeed[0]?.id,
  selectedScreen: 'home',
  syncStatus: 'Sincronizzato',
  toasts: []
};

export const useAppStore = create<AppState>((set, get) => ({
  isAuthenticated: false,
  authForm: {
    email: 'marco.bianchi@logotec.it',
    password: 'demo1234',
    rememberMe: true
  },
  agent: agentSeed,
  clients: clientsSeed,
  products: productsSeed,
  orders: ordersSeed,
  attachments: attachmentsSeed,
  notifications: notificationsSeed,
  budget: budgetSeed,
  aiMessages: aiConversationSeed,
  activities: activitiesSeed,
  ui: initialUi,
  loginDemo: () => {
    set((state) => ({
      isAuthenticated: true,
      ui: { ...state.ui, activeTab: 'home', selectedScreen: 'home' }
    }));
    get().pushToast('Accesso demo eseguito', 'Benvenuto nel pannello operativo Logotec.');
  },
  logout: () => {
    set({ isAuthenticated: false, ui: initialUi });
  },
  setAuthForm: (payload) => {
    set((state) => ({ authForm: { ...state.authForm, ...payload } }));
  },
  addClient: (payload) => {
    set((state) => ({
      clients: [payload, ...state.clients],
      ui: { ...state.ui, selectedClientId: payload.id, activeTab: 'clients', selectedScreen: 'client-detail' }
    }));
    get().pushToast('Cliente salvato', `${payload.companyName} e ora disponibile in anagrafica.`);
  },
  updateClient: (payload) => {
    set((state) => ({
      clients: state.clients.map((client) => (client.id === payload.id ? payload : client))
    }));
    get().pushToast('Cliente aggiornato', `${payload.companyName} aggiornato correttamente.`);
  },
  addOrder: (payload) => {
    set((state) => ({
      orders: [payload, ...state.orders],
      ui: { ...state.ui, selectedOrderId: payload.id, activeTab: 'orders', selectedScreen: 'order-detail' }
    }));
    get().pushToast('Ordine creato', `${payload.orderNumber} inserito correttamente.`);
  },
  updateOrder: (payload) => {
    set((state) => ({
      orders: state.orders.map((order) => (order.id === payload.id ? payload : order))
    }));
    get().pushToast('Ordine aggiornato', `${payload.orderNumber} salvato.`);
  },
  saveDraftOrder: (payload) => {
    const draft = { ...payload, status: 'Bozza' as const, updatedAt: new Date().toISOString() };
    const exists = get().orders.some((item) => item.id === draft.id);
    if (exists) {
      get().updateOrder(draft);
      return;
    }
    get().addOrder(draft);
  },
  addAttachmentToOrder: (orderId, attachment) => {
    set((state) => ({
      attachments: [attachment, ...state.attachments],
      orders: state.orders.map((order) =>
        order.id === orderId ? { ...order, attachmentIds: [attachment.id, ...order.attachmentIds] } : order
      )
    }));
    get().pushToast('Allegato aggiunto', `${attachment.name} collegato alla pratica.`);
  },
  setActiveTab: (tab) => {
    set((state) => ({ ui: { ...state.ui, activeTab: tab, selectedScreen: tab } }));
  },
  setSelectedClient: (clientId) => {
    set((state) => ({ ui: { ...state.ui, selectedClientId: clientId } }));
  },
  setSelectedProduct: (productId) => {
    set((state) => ({ ui: { ...state.ui, selectedProductId: productId } }));
  },
  setSelectedOrder: (orderId) => {
    set((state) => ({ ui: { ...state.ui, selectedOrderId: orderId } }));
  },
  setSelectedScreen: (screen) => {
    set((state) => ({ ui: { ...state.ui, selectedScreen: screen } }));
  },
  sendAiMessageMock: (content) => {
    const trimmed = content.trim();
    if (!trimmed) {
      return;
    }
    const state = get();
    const selectedClient = state.clients.find((client) => client.id === state.ui.selectedClientId);
    const selectedOrder = state.orders.find((order) => order.id === state.ui.selectedOrderId);
    const userMessage: AiMessage = {
      id: createId('ai'),
      role: 'user',
      content: trimmed,
      createdAt: new Date().toISOString(),
      clientId: selectedClient?.id,
      orderId: selectedOrder?.id
    };
    const assistantMessage: AiMessage = {
      id: createId('ai'),
      role: 'assistant',
      content: selectedOrder
        ? `Ho controllato ${selectedOrder.orderNumber}: cliente, articolo e stato sono coerenti. Ti suggerisco di verificare allegati e nota grafica finale prima dell invio.`
        : selectedClient
          ? `Per ${selectedClient.companyName} ti consiglio una proposta con valore medio ${selectedClient.budgetAllocated.toLocaleString('it-IT')} euro, puntando su prodotti a maggiore margine.`
          : 'Posso aiutarti con articolo, visita cliente, brief grafico o riepilogo ordine.',
      createdAt: new Date().toISOString(),
      clientId: selectedClient?.id,
      orderId: selectedOrder?.id
    };
    set((current) => ({ aiMessages: [...current.aiMessages, userMessage, assistantMessage] }));
  },
  markNotificationRead: (notificationId) => {
    set((state) => ({
      notifications: state.notifications.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification
      )
    }));
  },
  pushToast: (title, description) => {
    const toast: UiToast = { id: createId('toast'), title, description };
    set((state) => ({ ui: { ...state.ui, toasts: [...state.ui.toasts, toast] } }));
    setTimeout(() => get().dismissToast(toast.id), 2800);
  },
  dismissToast: (toastId) => {
    set((state) => ({ ui: { ...state.ui, toasts: state.ui.toasts.filter((toast) => toast.id !== toastId) } }));
  },
  lookupVat: async (vatNumber) => {
    const normalized = vatNumber.replace(/\D/g, '');
    await new Promise((resolve) => setTimeout(resolve, 900));
    return vatLookupSeed[normalized] ?? null;
  }
}));
