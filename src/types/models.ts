export type AppTab = 'home' | 'clients' | 'catalog' | 'orders' | 'ai' | 'budget' | 'profile';

export type ClientStatus = 'Attivo' | 'Prospect' | 'Sospeso';
export type ClientActivityType = 'Bar' | 'Ristorante' | 'Hotel' | 'Birreria' | 'Enoteca' | 'Altro';
export type ProductCategory =
  | 'Calici e Flute'
  | 'Bicchieri e Tumblers'
  | 'Coppe'
  | 'Boccali da Birra'
  | 'Bicchieri da Birra'
  | 'Tazzine'
  | 'Bottiglie'
  | 'Caraffe'
  | 'Decanter'
  | 'Accessori';
export type ProductTechnique = 'Incisione laser' | 'Serigrafia' | 'MID' | 'Conto terzi';
export type AvailabilityStatus = 'Disponibile' | 'Su richiesta' | 'Riassortimento';
export type OrderStatus = 'Bozza' | 'In verifica' | 'In approvazione' | 'Confermato' | 'In produzione' | 'Spedito';
export type OrderPriority = 'Bassa' | 'Media' | 'Alta';
export type AttachmentTag = 'Logo principale' | 'Variante' | 'Esempio' | 'Foto locale' | 'Brief grafico';
export type AttachmentType = 'pdf' | 'png' | 'jpg' | 'svg' | 'voice';
export type NotificationType = 'warning' | 'info' | 'success';
export type AiRole = 'assistant' | 'user';

export interface Address {
  id: string;
  label: string;
  addressLine: string;
  postalCode: string;
  city: string;
  province: string;
  country: string;
  isPrimary?: boolean;
}

export interface Contact {
  id: string;
  firstName: string;
  lastName: string;
  role: string;
  phone: string;
  email: string;
  isPrimary?: boolean;
}

export interface VisitNote {
  id: string;
  clientId: string;
  createdAt: string;
  title: string;
  content: string;
  nextStep: string;
}

export interface Client {
  id: string;
  vatNumber: string;
  companyName: string;
  activityType: ClientActivityType;
  status: ClientStatus;
  email: string;
  phone: string;
  pec: string;
  sdi: string;
  commercialNotes: string;
  lastOrderAt?: string;
  city: string;
  budgetAllocated: number;
  budgetUsed: number;
  contacts: Contact[];
  addresses: Address[];
  attachments: string[];
  visitNotes: VisitNote[];
}

export interface Agent {
  id: string;
  fullName: string;
  email: string;
  role: string;
  salesZone: string;
  monthlyBudget: number;
  quarterlyTarget: number;
  lastSyncAt: string;
  notificationsEnabled: boolean;
  offlineDataReady: boolean;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  category: ProductCategory;
  capacity: string;
  material: string;
  height: string;
  diameter: string;
  customizableArea: string;
  techniques: ProductTechnique[];
  moq: number;
  availability: AvailabilityStatus;
  indicativePrice: number | null;
  technicalNotes: string;
  idealFor: string[];
  suggestions: string[];
  gallery: string[];
}

export interface Attachment {
  id: string;
  orderId?: string;
  clientId?: string;
  name: string;
  type: AttachmentType;
  tag: AttachmentTag;
  url: string;
  previewUrl: string;
  needsReview: boolean;
  consentGranted: boolean;
  createdAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  productCode: string;
  quantity: number;
  unitPrice: number;
  technique: ProductTechnique;
  colorCount?: number;
  printColors?: string[];
  printSide?: string;
  firingNotes?: string;
  engravingArea?: string;
  engravingNotes?: string;
  midRequired?: boolean;
  complianceNotes?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  clientId: string;
  contactId: string;
  status: OrderStatus;
  priority: OrderPriority;
  requestedDeliveryDate: string;
  shippingAddressId: string;
  urgent: boolean;
  budgetExpected: number;
  agentDiscount: number;
  estimatedMargin: number;
  officeOwner: string;
  graphicCheckStatus: 'Non avviata' | 'Richiesta' | 'In corso' | 'Approvata';
  notes: string;
  graphicNotes: string;
  items: OrderItem[];
  attachmentIds: string[];
  updatedAt: string;
  createdAt: string;
}

export interface BudgetSummary {
  monthLabel: string;
  quarterLabel: string;
  monthlyAssigned: number;
  monthlyUsed: number;
  quarterlyTarget: number;
  quarterlyConfirmed: number;
  averageDiscount: number;
  averageMargin: number;
  activePipeline: number;
  pendingQuotes: number;
  topClients: Array<{ clientId: string; amount: number }>;
  highValueOrders: Array<{ orderId: string; amount: number }>;
  opportunities: Array<{ clientId: string; amount: number; label: string }>;
  trend: Array<{ label: string; value: number }>;
}

export interface ActivityItem {
  id: string;
  type: 'ordine' | 'visita' | 'alert' | 'grafica';
  title: string;
  description: string;
  createdAt: string;
  clientId?: string;
  orderId?: string;
  status?: string;
}

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  description: string;
  createdAt: string;
  read: boolean;
  orderId?: string;
  clientId?: string;
}

export interface AiMessage {
  id: string;
  role: AiRole;
  content: string;
  createdAt: string;
  clientId?: string;
  orderId?: string;
  productId?: string;
}

export interface LoginFormState {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface UiToast {
  id: string;
  title: string;
  description: string;
}
