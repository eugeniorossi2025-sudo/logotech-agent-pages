import type {
  ActivityItem,
  Agent,
  AiMessage,
  Attachment,
  BudgetSummary,
  Client,
  NotificationItem,
  Order,
  Product,
  VisitNote
} from '../types/models';

const gallery = (slug: string) => [
  `https://images.unsplash.com/photo-1514361892635-6f5b6d5f5d31?auto=format&fit=crop&w=900&q=80&sig=${slug}1`,
  `https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80&sig=${slug}2`
];

const visitNotes = (clientId: string, noteA: string, noteB: string): VisitNote[] => [
  {
    id: `${clientId}-visit-1`,
    clientId,
    createdAt: '2026-03-10T10:20:00Z',
    title: 'Visita commerciale',
    content: noteA,
    nextStep: 'Inviare proposta personalizzata entro 48 ore'
  },
  {
    id: `${clientId}-visit-2`,
    clientId,
    createdAt: '2026-03-22T15:15:00Z',
    title: 'Follow-up assortimento',
    content: noteB,
    nextStep: 'Verificare campioni e priorita budget'
  }
];

export const agentSeed: Agent = {
  id: 'agent-1',
  fullName: 'Marco Bianchi',
  email: 'marco.bianchi@logotec.it',
  role: 'Agente commerciale senior',
  salesZone: 'Lombardia e Piemonte',
  monthlyBudget: 185000,
  quarterlyTarget: 540000,
  lastSyncAt: '2026-04-01T08:42:00Z',
  notificationsEnabled: true,
  offlineDataReady: true
};

export const clientsSeed: Client[] = [
  {
    id: 'client-1',
    vatNumber: '12345678901',
    companyName: 'Hotel Aurora Lounge Bar',
    activityType: 'Hotel',
    status: 'Attivo',
    email: 'acquisti@hotelaurora.it',
    phone: '02 4455001',
    pec: 'aurora@pec.it',
    sdi: 'AUR1234',
    commercialNotes: 'Focus bollicine premium e bicchieri signature per rooftop.',
    lastOrderAt: '2026-03-19T12:00:00Z',
    city: 'Milano',
    budgetAllocated: 22000,
    budgetUsed: 15800,
    contacts: [
      { id: 'contact-1', firstName: 'Giulia', lastName: 'Serra', role: 'Food and Beverage Manager', phone: '347 2109988', email: 'g.serra@hotelaurora.it', isPrimary: true },
      { id: 'contact-2', firstName: 'Alberto', lastName: 'Righi', role: 'Direttore acquisti', phone: '348 2107654', email: 'a.righi@hotelaurora.it' }
    ],
    addresses: [
      { id: 'address-1', label: 'Sede principale', addressLine: 'Via Monte Napoleone 12', postalCode: '20121', city: 'Milano', province: 'MI', country: 'Italia', isPrimary: true },
      { id: 'address-2', label: 'Magazzino', addressLine: 'Via Stephenson 43', postalCode: '20157', city: 'Milano', province: 'MI', country: 'Italia' }
    ],
    attachments: ['attachment-1', 'attachment-2'],
    visitNotes: visitNotes('client-1', 'Il cliente vuole una linea coerente tra cocktail bar e banqueting.', 'Richiesta opzione logo oro satinato su calice 53 cl.')
  },
  {
    id: 'client-2',
    vatNumber: '01408010336',
    companyName: 'Logotec S.R.L.',
    activityType: 'Altro',
    status: 'Attivo',
    email: 'info@logotec.it',
    phone: '0523 778899',
    pec: 'logotec@legalmail.it',
    sdi: 'M5UXCR1',
    commercialNotes: 'Cliente demo interno per test catalogo e configurazione.',
    lastOrderAt: '2026-03-14T09:00:00Z',
    city: 'Piacenza',
    budgetAllocated: 12000,
    budgetUsed: 6200,
    contacts: [
      { id: 'contact-3', firstName: 'Chiara', lastName: 'Mele', role: 'Ufficio commerciale', phone: '339 3344556', email: 'chiara.mele@logotec.it', isPrimary: true }
    ],
    addresses: [
      { id: 'address-3', label: 'Headquarter', addressLine: 'Via Jacopino Reggi 1/3', postalCode: '29122', city: 'Piacenza', province: 'PC', country: 'Italia', isPrimary: true }
    ],
    attachments: ['attachment-3'],
    visitNotes: visitNotes('client-2', 'Usato come riferimento per materiali e prove tecniche.', 'Raccolta documentazione MID per dimostrazioni commerciali.')
  },
  {
    id: 'client-3', vatNumber: '09876543210', companyName: 'Birrificio Nord Ovest', activityType: 'Birreria', status: 'Attivo', email: 'ordini@birrificionordovest.it', phone: '011 3344556', pec: 'bno@pec.it', sdi: 'BNO8890', commercialNotes: 'Predilige boccali con logo monocromatico e tempi rapidi.', lastOrderAt: '2026-03-02T10:00:00Z', city: 'Torino', budgetAllocated: 18000, budgetUsed: 14200,
    contacts: [{ id: 'contact-4', firstName: 'Marta', lastName: 'Valli', role: 'Titolare', phone: '347 8899001', email: 'marta@birrificionordovest.it', isPrimary: true }],
    addresses: [{ id: 'address-4', label: 'Sede', addressLine: 'Corso Belgio 112', postalCode: '10153', city: 'Torino', province: 'TO', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-3', 'Interesse su boccali da birra 50 cl con laser.', 'Valutare linea bicchieri degustazione per eventi.') },
  { id: 'client-4', vatNumber: '11122334455', companyName: 'Ristorante La Darsena', activityType: 'Ristorante', status: 'Attivo', email: 'amministrazione@ladarsena.it', phone: '010 665544', pec: 'ladarsena@pec.it', sdi: 'LDR7788', commercialNotes: 'Ricerca mise en place elegante con caraffe personalizzate.', lastOrderAt: '2026-03-11T11:30:00Z', city: 'Genova', budgetAllocated: 16000, budgetUsed: 9200,
    contacts: [{ id: 'contact-5', firstName: 'Paolo', lastName: 'Ceri', role: 'Restaurant Manager', phone: '348 7711223', email: 'paolo.ceri@ladarsena.it', isPrimary: true }],
    addresses: [{ id: 'address-5', label: 'Sede', addressLine: 'Molo Ponte Morosini 8', postalCode: '16126', city: 'Genova', province: 'GE', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-4', 'Mostrato interesse per decanter e bottiglie tavolo.', 'Da inviare bozza completa per sala eventi.') },
  { id: 'client-5', vatNumber: '22233445566', companyName: 'Enoteca San Lorenzo', activityType: 'Enoteca', status: 'Prospect', email: 'c.sala@enotecaslorenzo.it', phone: '045 332211', pec: 'slorenzo@pec.it', sdi: 'ENS4455', commercialNotes: 'Prospect con forte attenzione a calici degustazione.', city: 'Verona', budgetAllocated: 9000, budgetUsed: 0,
    contacts: [{ id: 'contact-6', firstName: 'Carlo', lastName: 'Sala', role: 'Titolare', phone: '349 2211443', email: 'c.sala@enotecaslorenzo.it', isPrimary: true }],
    addresses: [{ id: 'address-6', label: 'Negozio', addressLine: 'Piazza Erbe 4', postalCode: '37121', city: 'Verona', province: 'VR', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-5', 'Primo contatto positivo, richiesta preventivo entry premium.', 'Follow-up previsto con campioni flute.') },
  { id: 'client-6', vatNumber: '33344556677', companyName: 'Bar Centrale 1952', activityType: 'Bar', status: 'Attivo', email: 'barcentrale1952@gmail.com', phone: '051 998877', pec: 'barcentrale1952@pec.it', sdi: 'BCN1952', commercialNotes: 'Cliente ricorrente, ordini piccoli ma frequenti.', lastOrderAt: '2026-02-28T17:45:00Z', city: 'Bologna', budgetAllocated: 7000, budgetUsed: 4300,
    contacts: [{ id: 'contact-7', firstName: 'Elena', lastName: 'Mori', role: 'Proprietaria', phone: '333 4400112', email: 'barcentrale1952@gmail.com', isPrimary: true }],
    addresses: [{ id: 'address-7', label: 'Bar', addressLine: 'Via Indipendenza 78', postalCode: '40121', city: 'Bologna', province: 'BO', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-6', 'Riordino tumbler acqua e caffetteria.', 'Proporre tazzine con serigrafia semplice.') },
  { id: 'client-7', vatNumber: '44455667788', companyName: 'Hotel Porto Blu', activityType: 'Hotel', status: 'Prospect', email: 'procurement@hotelportoblu.it', phone: '041 223344', pec: 'portoblu@pec.it', sdi: 'HPB7788', commercialNotes: 'Richiede proposta completa per beach club e colazioni.', city: 'Venezia', budgetAllocated: 26000, budgetUsed: 0,
    contacts: [{ id: 'contact-8', firstName: 'Sara', lastName: 'Ponti', role: 'Procurement Specialist', phone: '348 1122334', email: 'sara.ponti@hotelportoblu.it', isPrimary: true }],
    addresses: [{ id: 'address-8', label: 'Hotel', addressLine: 'Lungomare Adriatico 22', postalCode: '30126', city: 'Venezia', province: 'VE', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-7', 'Richiesta linea coordinata beach club.', 'Valutare coppe dessert e caraffe acqua.') },
  { id: 'client-8', vatNumber: '55566778899', companyName: 'Bistrot Officina 12', activityType: 'Ristorante', status: 'Attivo', email: 'ordini@officina12.it', phone: '02 6677880', pec: 'officina12@pec.it', sdi: 'OFF1212', commercialNotes: 'Alta attenzione al design, disponibile a lavorazioni premium.', lastOrderAt: '2026-03-18T13:30:00Z', city: 'Milano', budgetAllocated: 14500, budgetUsed: 9800,
    contacts: [{ id: 'contact-9', firstName: 'Luca', lastName: 'Melandri', role: 'Chef Patron', phone: '347 7766554', email: 'luca@officina12.it', isPrimary: true }],
    addresses: [{ id: 'address-9', label: 'Locale', addressLine: 'Via Tortona 12', postalCode: '20144', city: 'Milano', province: 'MI', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-8', 'Interesse su decanter e bicchieri acqua leggeri.', 'Inviare proposta con foto ambientata.') },
  { id: 'client-9', vatNumber: '66677889900', companyName: 'Trattoria Al Ponte', activityType: 'Ristorante', status: 'Sospeso', email: 'trattoria@alponte.it', phone: '049 778811', pec: 'alponte@pec.it', sdi: 'ALP2020', commercialNotes: 'Sospeso per revisione listino e insoluto minore.', lastOrderAt: '2025-12-14T10:00:00Z', city: 'Padova', budgetAllocated: 5000, budgetUsed: 1800,
    contacts: [{ id: 'contact-10', firstName: 'Anna', lastName: 'Gori', role: 'Amministrazione', phone: '333 6655443', email: 'anna@alponte.it', isPrimary: true }],
    addresses: [{ id: 'address-10', label: 'Sede', addressLine: 'Via Roma 21', postalCode: '35122', city: 'Padova', province: 'PD', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-9', 'Da recuperare situazione pagamenti.', 'Tenere in osservazione fino a giugno.') },
  { id: 'client-10', vatNumber: '77788990011', companyName: 'Skyline Mixology Club', activityType: 'Bar', status: 'Attivo', email: 'backoffice@skylineclub.it', phone: '02 1122445', pec: 'skyline@pec.it', sdi: 'SKY5544', commercialNotes: 'Predilige calici e coppe iconiche, branding forte.', lastOrderAt: '2026-03-27T18:10:00Z', city: 'Milano', budgetAllocated: 20000, budgetUsed: 17200,
    contacts: [{ id: 'contact-11', firstName: 'Tommaso', lastName: 'Neri', role: 'Bar Manager', phone: '349 1122556', email: 'tommaso.neri@skylineclub.it', isPrimary: true }],
    addresses: [{ id: 'address-11', label: 'Club', addressLine: 'Via Melchiorre Gioia 33', postalCode: '20124', city: 'Milano', province: 'MI', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-10', 'Ordine urgente per opening seasonal menu.', 'Proposta upsell su bottiglie tavolo.') },
  { id: 'client-11', vatNumber: '88899001122', companyName: 'Birra e Brace', activityType: 'Birreria', status: 'Attivo', email: 'eventi@birraebrace.it', phone: '030 665544', pec: 'birraebrace@pec.it', sdi: 'BEB8899', commercialNotes: 'Richieste frequenti su boccali robusti e bicchieri da birra.', lastOrderAt: '2026-03-06T08:50:00Z', city: 'Brescia', budgetAllocated: 11000, budgetUsed: 6400,
    contacts: [{ id: 'contact-12', firstName: 'Federica', lastName: 'Donati', role: 'Event Manager', phone: '338 4433221', email: 'federica@birraebrace.it', isPrimary: true }],
    addresses: [{ id: 'address-12', label: 'Sede', addressLine: 'Via Triumplina 31', postalCode: '25123', city: 'Brescia', province: 'BS', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-11', 'Interessati a bicchieri evento Oktoberfest.', 'Verificare possibilita magazzino dedicato.') },
  { id: 'client-12', vatNumber: '99900112233', companyName: 'Caffe Letterario Manzoni', activityType: 'Bar', status: 'Prospect', email: 'direzione@caffemanzoni.it', phone: '039 556677', pec: 'manzoni@pec.it', sdi: 'MAN2211', commercialNotes: 'Prospect per tazzine e bicchieri acqua con logo istituzionale.', city: 'Monza', budgetAllocated: 8000, budgetUsed: 0,
    contacts: [{ id: 'contact-13', firstName: 'Rita', lastName: 'Leoni', role: 'Direttrice', phone: '349 5566112', email: 'rita.leoni@caffemanzoni.it', isPrimary: true }],
    addresses: [{ id: 'address-13', label: 'Locale', addressLine: 'Piazza Duomo 6', postalCode: '20900', city: 'Monza', province: 'MB', country: 'Italia', isPrimary: true }], attachments: [], visitNotes: visitNotes('client-12', 'Richiesta primo set tazzine con file logo da verificare.', 'Inviare demo con due livelli di prezzo.') }
];

export const productsSeed: Product[] = [
  { id: 'product-1', name: 'Calice Signature 53 cl', code: 'LG-CAL-053', category: 'Calici e Flute', capacity: '53 cl', material: 'Vetro sonoro superiore', height: '228 mm', diameter: '94 mm', customizableArea: '45 x 28 mm', techniques: ['Serigrafia', 'Incisione laser', 'MID'], moq: 240, availability: 'Disponibile', indicativePrice: 2.85, technicalNotes: 'Ideale per vino e cocktail premium.', idealFor: ['Hotel', 'Rooftop bar'], suggestions: ['Servizio bollicine', 'Cocktail signature'], gallery: gallery('calice53') },
  { id: 'product-2', name: 'Flute Evento 21 cl', code: 'LG-FLU-021', category: 'Calici e Flute', capacity: '21 cl', material: 'Vetro cristallino', height: '240 mm', diameter: '54 mm', customizableArea: '32 x 22 mm', techniques: ['Serigrafia', 'Incisione laser'], moq: 360, availability: 'Disponibile', indicativePrice: 1.95, technicalNotes: 'Perfetto per banqueting e bollicine.', idealFor: ['Hotel', 'Eventi'], suggestions: ['Linea wedding', 'Brindisi aziendali'], gallery: gallery('flute21') },
  { id: 'product-3', name: 'Tumbler Lounge 39 cl', code: 'LG-TUM-039', category: 'Bicchieri e Tumblers', capacity: '39 cl', material: 'Vetro temperato', height: '98 mm', diameter: '82 mm', customizableArea: '52 x 35 mm', techniques: ['Serigrafia', 'Incisione laser'], moq: 288, availability: 'Disponibile', indicativePrice: 1.72, technicalNotes: 'Buon compromesso tra robustezza e design.', idealFor: ['Bar', 'Bistrot'], suggestions: ['Acqua premium', 'Long drink'], gallery: gallery('tumbler39') },
  { id: 'product-4', name: 'Tumbler Slim 31 cl', code: 'LG-TUM-031', category: 'Bicchieri e Tumblers', capacity: '31 cl', material: 'Vetro trasparente', height: '115 mm', diameter: '67 mm', customizableArea: '44 x 34 mm', techniques: ['Serigrafia'], moq: 360, availability: 'Disponibile', indicativePrice: 1.48, technicalNotes: 'Profilo slanciato per acqua tavola.', idealFor: ['Ristorante', 'Hotel'], suggestions: ['Mise en place minimale'], gallery: gallery('tumbler31') },
  { id: 'product-5', name: 'Coppa Martini 24 cl', code: 'LG-COP-024', category: 'Coppe', capacity: '24 cl', material: 'Vetro cristallino', height: '175 mm', diameter: '116 mm', customizableArea: '38 x 18 mm', techniques: ['Serigrafia', 'Incisione laser'], moq: 192, availability: 'Disponibile', indicativePrice: 3.4, technicalNotes: 'Coppa da cocktail con ampia coppa superiore.', idealFor: ['Cocktail bar'], suggestions: ['Martini list', 'Eventi lounge'], gallery: gallery('coppa24') },
  { id: 'product-6', name: 'Coppa Dessert 28 cl', code: 'LG-COP-028', category: 'Coppe', capacity: '28 cl', material: 'Vetro stampato', height: '142 mm', diameter: '101 mm', customizableArea: '35 x 25 mm', techniques: ['Serigrafia'], moq: 216, availability: 'Disponibile', indicativePrice: 2.9, technicalNotes: 'Ottima per dessert e signature serve.', idealFor: ['Ristoranti', 'Hotel'], suggestions: ['Dolci al cucchiaio'], gallery: gallery('coppa28') },
  { id: 'product-7', name: 'Boccale Heritage 50 cl', code: 'LG-BOC-050', category: 'Boccali da Birra', capacity: '50 cl', material: 'Vetro spesso', height: '155 mm', diameter: '83 mm', customizableArea: '55 x 42 mm', techniques: ['Incisione laser', 'Serigrafia', 'MID'], moq: 180, availability: 'Disponibile', indicativePrice: 3.1, technicalNotes: 'Robusto per uso intensivo in pub.', idealFor: ['Birreria'], suggestions: ['Linea taproom'], gallery: gallery('boccale50') },
  { id: 'product-8', name: 'Boccale Oktober 40 cl', code: 'LG-BOC-040', category: 'Boccali da Birra', capacity: '40 cl', material: 'Vetro rinforzato', height: '138 mm', diameter: '79 mm', customizableArea: '48 x 36 mm', techniques: ['Serigrafia', 'MID'], moq: 240, availability: 'Riassortimento', indicativePrice: 2.75, technicalNotes: 'Disponibile da meta aprile.', idealFor: ['Birrifici', 'Eventi'], suggestions: ['Festival birra'], gallery: gallery('boccale40') },
  { id: 'product-9', name: 'Pinta Craft 56 cl', code: 'LG-BIR-056', category: 'Bicchieri da Birra', capacity: '56 cl', material: 'Vetro trasparente', height: '160 mm', diameter: '88 mm', customizableArea: '58 x 30 mm', techniques: ['Serigrafia', 'Incisione laser'], moq: 240, availability: 'Disponibile', indicativePrice: 2.2, technicalNotes: 'Perfetta per birre IPA e lager.', idealFor: ['Birreria'], suggestions: ['Degustazione birre'], gallery: gallery('pinta56') },
  { id: 'product-10', name: 'Tulipano Birra 42 cl', code: 'LG-BIR-042', category: 'Bicchieri da Birra', capacity: '42 cl', material: 'Vetro cristallino', height: '170 mm', diameter: '77 mm', customizableArea: '40 x 28 mm', techniques: ['Serigrafia', 'Incisione laser'], moq: 216, availability: 'Disponibile', indicativePrice: 2.45, technicalNotes: 'Esalta aroma e schiuma.', idealFor: ['Beer tasting'], suggestions: ['Linea craft'], gallery: gallery('tulip42') },
  { id: 'product-11', name: 'Tazzina Espresso Linea 8 cl', code: 'LG-TAZ-008', category: 'Tazzine', capacity: '8 cl', material: 'Porcellana', height: '58 mm', diameter: '63 mm', customizableArea: '28 x 20 mm', techniques: ['Serigrafia', 'Conto terzi'], moq: 144, availability: 'Disponibile', indicativePrice: 2.1, technicalNotes: 'Completabile con piattino coordinato.', idealFor: ['Bar', 'Hotel'], suggestions: ['Breakfast line'], gallery: gallery('tazzina8') },
  { id: 'product-12', name: 'Tazzina Cappuccino 18 cl', code: 'LG-TAZ-018', category: 'Tazzine', capacity: '18 cl', material: 'Porcellana', height: '68 mm', diameter: '87 mm', customizableArea: '34 x 22 mm', techniques: ['Serigrafia'], moq: 120, availability: 'Disponibile', indicativePrice: 2.8, technicalNotes: 'Ottima per brunch e hotel breakfast.', idealFor: ['Hotel', 'Caffe'], suggestions: ['Linea breakfast'], gallery: gallery('tazzina18') },
  { id: 'product-13', name: 'Bottiglia Tavolo 75 cl', code: 'LG-BOT-075', category: 'Bottiglie', capacity: '75 cl', material: 'Vetro extra chiaro', height: '274 mm', diameter: '82 mm', customizableArea: '55 x 70 mm', techniques: ['Incisione laser', 'Serigrafia', 'MID'], moq: 96, availability: 'Disponibile', indicativePrice: 5.15, technicalNotes: 'Compatibile con tacca livello e logo frontale.', idealFor: ['Ristoranti', 'Hotel'], suggestions: ['Acqua tavola brandizzata'], gallery: gallery('bottiglia75') },
  { id: 'product-14', name: 'Bottiglia Slim 50 cl', code: 'LG-BOT-050', category: 'Bottiglie', capacity: '50 cl', material: 'Vetro trasparente', height: '248 mm', diameter: '70 mm', customizableArea: '46 x 62 mm', techniques: ['Incisione laser', 'MID'], moq: 120, availability: 'Disponibile', indicativePrice: 4.65, technicalNotes: 'Formato adatto a tavoli premium.', idealFor: ['Fine dining'], suggestions: ['Acqua microfiltrata'], gallery: gallery('bottiglia50') },
  { id: 'product-15', name: 'Caraffa Servizio 1 lt', code: 'LG-CAR-100', category: 'Caraffe', capacity: '100 cl', material: 'Vetro borosilicato', height: '265 mm', diameter: '92 mm', customizableArea: '60 x 58 mm', techniques: ['Serigrafia', 'Incisione laser'], moq: 96, availability: 'Disponibile', indicativePrice: 6.2, technicalNotes: 'Versatile per acqua, vino e servizio tavolo.', idealFor: ['Ristorante'], suggestions: ['Linea acqua'], gallery: gallery('caraffa100') },
  { id: 'product-16', name: 'Caraffa Colazione 75 cl', code: 'LG-CAR-075', category: 'Caraffe', capacity: '75 cl', material: 'Vetro leggero', height: '222 mm', diameter: '84 mm', customizableArea: '48 x 44 mm', techniques: ['Serigrafia'], moq: 120, availability: 'Su richiesta', indicativePrice: null, technicalNotes: 'Fornitura su programma.', idealFor: ['Hotel breakfast'], suggestions: ['Succhi e acqua'], gallery: gallery('caraffa75') },
  { id: 'product-17', name: 'Decanter Sommelier 1,2 lt', code: 'LG-DEC-120', category: 'Decanter', capacity: '120 cl', material: 'Vetro soffiato', height: '235 mm', diameter: '210 mm', customizableArea: '24 x 18 mm', techniques: ['Incisione laser'], moq: 24, availability: 'Su richiesta', indicativePrice: 24.5, technicalNotes: 'Prodotto premium per carta vini.', idealFor: ['Enoteche', 'Hotel'], suggestions: ['Servizio vino alto livello'], gallery: gallery('decanter120') },
  { id: 'product-18', name: 'Decanter Signature 85 cl', code: 'LG-DEC-085', category: 'Decanter', capacity: '85 cl', material: 'Vetro sonoro', height: '210 mm', diameter: '180 mm', customizableArea: '22 x 16 mm', techniques: ['Incisione laser'], moq: 36, availability: 'Disponibile', indicativePrice: 18.9, technicalNotes: 'Linea elegante per degustazione.', idealFor: ['Ristoranti premium'], suggestions: ['Wine pairing'], gallery: gallery('decanter85') },
  { id: 'product-19', name: 'Secchiello Ghiaccio Logotec', code: 'LG-ACC-ICE', category: 'Accessori', capacity: 'N/A', material: 'Acciaio e vetro', height: '210 mm', diameter: '190 mm', customizableArea: '50 x 40 mm', techniques: ['Incisione laser', 'Conto terzi'], moq: 24, availability: 'Su richiesta', indicativePrice: 32, technicalNotes: 'Accessorio per banqueting e bollicine.', idealFor: ['Hotel', 'Eventi'], suggestions: ['Champagne service'], gallery: gallery('icebucket') },
  { id: 'product-20', name: 'Porta Menu da Banco', code: 'LG-ACC-PMB', category: 'Accessori', capacity: 'N/A', material: 'Vetro acrilico', height: '150 mm', diameter: 'N/A', customizableArea: '70 x 90 mm', techniques: ['Serigrafia', 'Conto terzi'], moq: 50, availability: 'Disponibile', indicativePrice: 9.5, technicalNotes: 'Accessorio supporto branding da banco.', idealFor: ['Bar', 'Reception'], suggestions: ['Menu signature'], gallery: gallery('portamenu') }
];

export const attachmentsSeed: Attachment[] = [
  { id: 'attachment-1', clientId: 'client-1', name: 'aurora_monogram.svg', type: 'svg', tag: 'Logo principale', url: '#', previewUrl: '#', needsReview: false, consentGranted: true, createdAt: '2026-03-12T10:00:00Z' },
  { id: 'attachment-2', clientId: 'client-1', name: 'bancone-rooftop.jpg', type: 'jpg', tag: 'Foto locale', url: '#', previewUrl: '#', needsReview: false, consentGranted: true, createdAt: '2026-03-12T10:02:00Z' },
  { id: 'attachment-3', clientId: 'client-2', name: 'mid-demo.pdf', type: 'pdf', tag: 'Brief grafico', url: '#', previewUrl: '#', needsReview: false, consentGranted: true, createdAt: '2026-03-10T09:00:00Z' },
  { id: 'attachment-4', orderId: 'order-1', name: 'skyline-gold-logo.png', type: 'png', tag: 'Logo principale', url: '#', previewUrl: '#', needsReview: true, consentGranted: true, createdAt: '2026-03-27T18:15:00Z' },
  { id: 'attachment-5', orderId: 'order-3', name: 'birra-brace-brief.pdf', type: 'pdf', tag: 'Brief grafico', url: '#', previewUrl: '#', needsReview: false, consentGranted: true, createdAt: '2026-03-06T09:00:00Z' },
  { id: 'attachment-6', orderId: 'order-6', name: 'voice-note-ristorante.m4a', type: 'voice', tag: 'Brief grafico', url: '#', previewUrl: '#', needsReview: true, consentGranted: true, createdAt: '2026-03-11T12:00:00Z' }
];

export const ordersSeed: Order[] = [
  {
    id: 'order-1', orderNumber: 'LG-2026-041', clientId: 'client-10', contactId: 'contact-11', status: 'Bozza', priority: 'Alta', requestedDeliveryDate: '2026-04-18', shippingAddressId: 'address-11', urgent: true, budgetExpected: 5900, agentDiscount: 6, estimatedMargin: 34, officeOwner: 'Elisa Conti', graphicCheckStatus: 'Richiesta', notes: 'Aprire stagione terrace menu.', graphicNotes: 'Usare logo gold su coppa e calice.', items: [{ id: 'item-1', productId: 'product-1', productCode: 'LG-CAL-053', quantity: 720, unitPrice: 2.85, technique: 'Serigrafia', colorCount: 2, printColors: ['Oro', 'Bianco'], printSide: 'Frontale', firingNotes: 'Verificare coprenza oro satinato' }], attachmentIds: ['attachment-4'], updatedAt: '2026-03-27T18:10:00Z', createdAt: '2026-03-27T17:55:00Z'
  },
  {
    id: 'order-2', orderNumber: 'LG-2026-039', clientId: 'client-1', contactId: 'contact-1', status: 'In verifica', priority: 'Media', requestedDeliveryDate: '2026-04-24', shippingAddressId: 'address-2', urgent: false, budgetExpected: 6840, agentDiscount: 4, estimatedMargin: 31, officeOwner: 'Giada Fossi', graphicCheckStatus: 'In corso', notes: 'Linea banqueting e roof bar.', graphicNotes: 'Allineare logo a tratti sottili.', items: [{ id: 'item-2', productId: 'product-1', productCode: 'LG-CAL-053', quantity: 960, unitPrice: 2.85, technique: 'Serigrafia', colorCount: 2, printColors: ['Bianco', 'Oro'], printSide: 'Frontale', firingNotes: 'Curare prova su trasparenza' }], attachmentIds: ['attachment-1', 'attachment-2'], updatedAt: '2026-03-29T09:30:00Z', createdAt: '2026-03-19T11:00:00Z'
  },
  {
    id: 'order-3', orderNumber: 'LG-2026-033', clientId: 'client-11', contactId: 'contact-12', status: 'In approvazione', priority: 'Media', requestedDeliveryDate: '2026-04-14', shippingAddressId: 'address-12', urgent: false, budgetExpected: 3340, agentDiscount: 5, estimatedMargin: 29, officeOwner: 'Davide Riva', graphicCheckStatus: 'Approvata', notes: 'Materiale evento birra artigianale.', graphicNotes: 'Logo nero opaco, controllo centratura.', items: [{ id: 'item-3', productId: 'product-7', productCode: 'LG-BOC-050', quantity: 360, unitPrice: 3.1, technique: 'Incisione laser', engravingArea: 'Centro pancia', engravingNotes: 'Incisione medio profonda' }], attachmentIds: ['attachment-5'], updatedAt: '2026-03-25T16:40:00Z', createdAt: '2026-03-06T08:50:00Z'
  },
  {
    id: 'order-4', orderNumber: 'LG-2026-028', clientId: 'client-8', contactId: 'contact-9', status: 'Confermato', priority: 'Media', requestedDeliveryDate: '2026-04-10', shippingAddressId: 'address-9', urgent: false, budgetExpected: 4120, agentDiscount: 3, estimatedMargin: 36, officeOwner: 'Elisa Conti', graphicCheckStatus: 'Approvata', notes: 'Confermato set acqua e vino.', graphicNotes: 'Nessuna revisione ulteriore.', items: [{ id: 'item-4', productId: 'product-15', productCode: 'LG-CAR-100', quantity: 180, unitPrice: 6.2, technique: 'Incisione laser', engravingArea: 'Spalla alta', engravingNotes: 'Logo verticale minimale' }], attachmentIds: [], updatedAt: '2026-03-18T13:30:00Z', createdAt: '2026-03-14T09:10:00Z'
  },
  {
    id: 'order-5', orderNumber: 'LG-2026-026', clientId: 'client-3', contactId: 'contact-4', status: 'In produzione', priority: 'Alta', requestedDeliveryDate: '2026-04-08', shippingAddressId: 'address-4', urgent: true, budgetExpected: 5580, agentDiscount: 7, estimatedMargin: 27, officeOwner: 'Giada Fossi', graphicCheckStatus: 'Approvata', notes: 'Produrre primo lotto per opening tap room.', graphicNotes: 'Applicare logo frontale e tacca interna.', items: [{ id: 'item-5', productId: 'product-7', productCode: 'LG-BOC-050', quantity: 600, unitPrice: 3.1, technique: 'MID', midRequired: true, complianceNotes: 'Inserire tacca 0,4 l e marchio CE' }], attachmentIds: [], updatedAt: '2026-03-30T07:20:00Z', createdAt: '2026-03-02T10:00:00Z'
  },
  {
    id: 'order-6', orderNumber: 'LG-2026-021', clientId: 'client-4', contactId: 'contact-5', status: 'Spedito', priority: 'Bassa', requestedDeliveryDate: '2026-03-25', shippingAddressId: 'address-5', urgent: false, budgetExpected: 2860, agentDiscount: 2, estimatedMargin: 38, officeOwner: 'Davide Riva', graphicCheckStatus: 'Approvata', notes: 'Consegnato set caraffe e bottiglie.', graphicNotes: 'Confermato file finale.', items: [{ id: 'item-6', productId: 'product-13', productCode: 'LG-BOT-075', quantity: 120, unitPrice: 5.15, technique: 'Incisione laser', engravingArea: 'Centro alto', engravingNotes: 'Logo lineare' }], attachmentIds: ['attachment-6'], updatedAt: '2026-03-25T14:30:00Z', createdAt: '2026-03-11T11:30:00Z'
  },
  {
    id: 'order-7', orderNumber: 'LG-2026-043', clientId: 'client-7', contactId: 'contact-8', status: 'Bozza', priority: 'Media', requestedDeliveryDate: '2026-05-03', shippingAddressId: 'address-8', urgent: false, budgetExpected: 9280, agentDiscount: 5, estimatedMargin: 33, officeOwner: 'Elisa Conti', graphicCheckStatus: 'Non avviata', notes: 'Bozza per beach club e breakfast.', graphicNotes: 'Da definire visuale coordinata.', items: [{ id: 'item-7', productId: 'product-16', productCode: 'LG-CAR-075', quantity: 180, unitPrice: 0, technique: 'Serigrafia', colorCount: 1, printColors: ['Blu'], printSide: 'Frontale' }], attachmentIds: [], updatedAt: '2026-04-01T07:35:00Z', createdAt: '2026-03-28T10:00:00Z'
  },
  {
    id: 'order-8', orderNumber: 'LG-2026-035', clientId: 'client-6', contactId: 'contact-7', status: 'Confermato', priority: 'Bassa', requestedDeliveryDate: '2026-04-06', shippingAddressId: 'address-7', urgent: false, budgetExpected: 1320, agentDiscount: 1, estimatedMargin: 35, officeOwner: 'Giada Fossi', graphicCheckStatus: 'Approvata', notes: 'Riordino rapido tumbler e tazzine.', graphicNotes: 'Riprendere file gia approvato.', items: [{ id: 'item-8', productId: 'product-3', productCode: 'LG-TUM-039', quantity: 240, unitPrice: 1.72, technique: 'Serigrafia', colorCount: 1, printColors: ['Nero'], printSide: 'Frontale' }], attachmentIds: [], updatedAt: '2026-03-31T08:15:00Z', createdAt: '2026-03-28T08:00:00Z'
  }
];

export const notificationsSeed: NotificationItem[] = [
  { id: 'notification-1', type: 'warning', title: 'Verifica grafica richiesta', description: 'LG-2026-041 richiede conferma file logo gold.', createdAt: '2026-04-01T08:35:00Z', read: false, orderId: 'order-1' },
  { id: 'notification-2', type: 'info', title: 'Cliente visitato oggi', description: 'Hotel Porto Blu aggiunto al piano follow-up.', createdAt: '2026-04-01T07:55:00Z', read: false, clientId: 'client-7' },
  { id: 'notification-3', type: 'success', title: 'Ordine confermato', description: 'LG-2026-028 confermato da Bistrot Officina 12.', createdAt: '2026-03-31T17:20:00Z', read: true, orderId: 'order-4' },
  { id: 'notification-4', type: 'warning', title: 'Dati mancanti cliente', description: 'Enoteca San Lorenzo non ha PEC verificata.', createdAt: '2026-03-31T10:00:00Z', read: false, clientId: 'client-5' },
  { id: 'notification-5', type: 'info', title: 'Sync completata', description: 'Ultima sincronizzazione locale eseguita correttamente.', createdAt: '2026-03-31T09:10:00Z', read: true },
  { id: 'notification-6', type: 'warning', title: 'Budget oltre il 80%', description: 'Skyline Mixology Club ha quasi saturato il budget mensile.', createdAt: '2026-03-30T12:30:00Z', read: false, clientId: 'client-10' },
  { id: 'notification-7', type: 'info', title: 'Nuovo allegato ricevuto', description: 'Ricevuto PDF brief per LG-2026-033.', createdAt: '2026-03-30T08:25:00Z', read: true, orderId: 'order-3' },
  { id: 'notification-8', type: 'success', title: 'Produzione avviata', description: 'LG-2026-026 e passato in produzione.', createdAt: '2026-03-29T14:10:00Z', read: true, orderId: 'order-5' },
  { id: 'notification-9', type: 'warning', title: 'Follow-up da pianificare', description: 'Caffe Letterario Manzoni attende proposta.', createdAt: '2026-03-28T09:15:00Z', read: false, clientId: 'client-12' },
  { id: 'notification-10', type: 'info', title: 'Preventivo in bozza', description: 'LG-2026-043 salvato come bozza.', createdAt: '2026-03-28T10:05:00Z', read: false, orderId: 'order-7' }
];

export const activitiesSeed: ActivityItem[] = [
  { id: 'activity-1', type: 'ordine', title: 'Bozza ordine skyline', description: 'Aggiornata bozza LG-2026-041 con logo oro.', createdAt: '2026-04-01T08:40:00Z', clientId: 'client-10', orderId: 'order-1', status: 'Bozza' },
  { id: 'activity-2', type: 'visita', title: 'Visita Hotel Porto Blu', description: 'Raccolte esigenze beach club e breakfast.', createdAt: '2026-04-01T07:45:00Z', clientId: 'client-7', status: 'Prospect' },
  { id: 'activity-3', type: 'grafica', title: 'Brief grafico inviato', description: 'LG-2026-033 mandato in approvazione interna.', createdAt: '2026-03-31T16:30:00Z', orderId: 'order-3', clientId: 'client-11', status: 'In approvazione' },
  { id: 'activity-4', type: 'alert', title: 'PEC da verificare', description: 'Enoteca San Lorenzo richiede completamento dati.', createdAt: '2026-03-31T10:00:00Z', clientId: 'client-5', status: 'Alert' },
  { id: 'activity-5', type: 'ordine', title: 'Ordine confermato', description: 'Bistrot Officina 12 ha approvato il set acqua tavola.', createdAt: '2026-03-31T09:20:00Z', orderId: 'order-4', clientId: 'client-8', status: 'Confermato' },
  { id: 'activity-6', type: 'visita', title: 'Follow-up Bar Centrale', description: 'Proposto pacchetto tazzine e tumbler.', createdAt: '2026-03-30T14:10:00Z', clientId: 'client-6', status: 'Attivo' },
  { id: 'activity-7', type: 'grafica', title: 'Logo ricevuto', description: 'Hotel Aurora ha inviato monogramma vettoriale.', createdAt: '2026-03-29T11:00:00Z', clientId: 'client-1', orderId: 'order-2', status: 'In verifica' },
  { id: 'activity-8', type: 'ordine', title: 'Produzione avviata', description: 'Birrificio Nord Ovest entra in ciclo produttivo.', createdAt: '2026-03-29T08:00:00Z', orderId: 'order-5', clientId: 'client-3', status: 'In produzione' }
];

export const aiConversationSeed: AiMessage[] = [
  { id: 'ai-1', role: 'assistant', content: 'Per Hotel Aurora ti suggerisco Calice Signature 53 cl con serigrafia a due colori e un lotto iniziale da 720 pezzi.', createdAt: '2026-04-01T08:00:00Z', clientId: 'client-1', productId: 'product-1' },
  { id: 'ai-2', role: 'user', content: 'Prepara un brief grafico sintetico con logo oro satinato.', createdAt: '2026-04-01T08:01:00Z', clientId: 'client-1', orderId: 'order-2' },
  { id: 'ai-3', role: 'assistant', content: 'Brief pronto: logo frontale oro satinato, supporto bianco pieno, verifica leggibilita su trasparente e bozza entro 24 ore.', createdAt: '2026-04-01T08:01:30Z', clientId: 'client-1', orderId: 'order-2' },
  { id: 'ai-4', role: 'assistant', content: 'Per Skyline Mixology Club posso proporre upsell con coppa Martini 24 cl coordinata ai calici principali.', createdAt: '2026-04-01T08:03:00Z', clientId: 'client-10', productId: 'product-5' },
  { id: 'ai-5', role: 'user', content: 'Controlla se LG-2026-041 e completa prima dell invio al backoffice.', createdAt: '2026-04-01T08:03:25Z', orderId: 'order-1' },
  { id: 'ai-6', role: 'assistant', content: 'Mancano solo conferma finale allegato e nota forno per serigrafia. Il resto della pratica e consistente.', createdAt: '2026-04-01T08:03:55Z', orderId: 'order-1' }
];

export const budgetSeed: BudgetSummary = {
  monthLabel: 'Aprile 2026',
  quarterLabel: 'Q2 2026',
  monthlyAssigned: 185000,
  monthlyUsed: 124600,
  quarterlyTarget: 540000,
  quarterlyConfirmed: 382000,
  averageDiscount: 4.1,
  averageMargin: 33.4,
  activePipeline: 96800,
  pendingQuotes: 7,
  topClients: [
    { clientId: 'client-10', amount: 17200 },
    { clientId: 'client-1', amount: 15800 },
    { clientId: 'client-3', amount: 14200 }
  ],
  highValueOrders: [
    { orderId: 'order-2', amount: 6840 },
    { orderId: 'order-1', amount: 5900 },
    { orderId: 'order-5', amount: 5580 }
  ],
  opportunities: [
    { clientId: 'client-7', amount: 9200, label: 'Beach club estivo' },
    { clientId: 'client-5', amount: 4800, label: 'Degustazione enoteca' },
    { clientId: 'client-12', amount: 3600, label: 'Set caffetteria premium' }
  ],
  trend: [
    { label: 'Nov', value: 112000 },
    { label: 'Dic', value: 128000 },
    { label: 'Gen', value: 139000 },
    { label: 'Feb', value: 121000 },
    { label: 'Mar', value: 171000 },
    { label: 'Apr', value: 124600 }
  ]
};

export const vatLookupSeed: Record<string, Partial<Client>> = {
  '12345678901': {
    companyName: 'Hotel Aurora Lounge Bar',
    email: 'acquisti@hotelaurora.it',
    phone: '02 4455001',
    pec: 'aurora@pec.it',
    sdi: 'AUR1234',
    city: 'Milano'
  },
  '44455667788': {
    companyName: 'Hotel Porto Blu',
    email: 'procurement@hotelportoblu.it',
    phone: '041 223344',
    pec: 'portoblu@pec.it',
    sdi: 'HPB7788',
    city: 'Venezia'
  },
  '99900112233': {
    companyName: 'Caffe Letterario Manzoni',
    email: 'direzione@caffemanzoni.it',
    phone: '039 556677',
    pec: 'manzoni@pec.it',
    sdi: 'MAN2211',
    city: 'Monza'
  }
};
