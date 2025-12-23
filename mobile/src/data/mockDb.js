const now = () => new Date().toISOString();

let apartments = [
  { id: 'a1', name: 'Sunset Apartments', unit: 'A-12', bedrooms: 2, rent: 1250, status: 'occupied' },
  { id: 'a2', name: 'Riverside Towers', unit: 'B-08', bedrooms: 1, rent: 950, status: 'vacant' },
  { id: 'a3', name: 'Maple Residency', unit: 'C-03', bedrooms: 3, rent: 1650, status: 'occupied' },
];

let tenants = [
  { id: 't1', apartmentId: 'a1', name: 'Amina Yusuf', phone: '+1 555 0101', balance: 0 },
  { id: 't2', apartmentId: 'a3', name: 'Daniel Kim', phone: '+1 555 0102', balance: 200 },
];

let maintenance = [
  {
    id: 'm1',
    apartmentId: 'a1',
    title: 'Leaking faucet',
    priority: 'medium',
    status: 'open',
    createdAt: now(),
    notes: 'Kitchen sink dripping continuously.',
  },
  {
    id: 'm2',
    apartmentId: 'a3',
    title: 'AC not cooling',
    priority: 'high',
    status: 'in_progress',
    createdAt: now(),
    notes: 'Bedroom unit blows warm air.',
  },
];

let messages = [
  {
    id: 'c1',
    apartmentId: 'a1',
    title: 'A-12 (Amina)',
    lastMessage: 'Thanks, will be home after 6pm.',
    updatedAt: now(),
    items: [
      { id: 'c1-1', from: 'tenant', text: 'Can you send the plumber tomorrow?', at: now() },
      { id: 'c1-2', from: 'manager', text: 'Yes — morning or afternoon?', at: now() },
      { id: 'c1-3', from: 'tenant', text: 'Thanks, will be home after 6pm.', at: now() },
    ],
  },
];

function id(prefix) {
  return `${prefix}${Math.random().toString(16).slice(2, 10)}`;
}

export function listApartments() {
  return [...apartments].sort((a, b) => a.name.localeCompare(b.name));
}

export function getApartment(apartmentId) {
  return apartments.find((a) => a.id === apartmentId) || null;
}

export function addApartment(input) {
  const apt = {
    id: id('a'),
    name: input.name?.trim() || 'New Apartment',
    unit: input.unit?.trim() || '',
    bedrooms: Number(input.bedrooms) || 1,
    rent: Number(input.rent) || 0,
    status: input.status || 'vacant',
  };
  apartments = [apt, ...apartments];
  return apt;
}

export function listTenantsByApartment(apartmentId) {
  return tenants.filter((t) => t.apartmentId === apartmentId);
}

export function listMaintenance() {
  return [...maintenance].sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export function getMaintenance(requestId) {
  return maintenance.find((m) => m.id === requestId) || null;
}

export function addMaintenance(input) {
  const req = {
    id: id('m'),
    apartmentId: input.apartmentId,
    title: input.title?.trim() || 'Maintenance request',
    priority: input.priority || 'low',
    status: 'open',
    createdAt: now(),
    notes: input.notes?.trim() || '',
  };
  maintenance = [req, ...maintenance];
  return req;
}

export function setMaintenanceStatus(requestId, status) {
  maintenance = maintenance.map((m) => (m.id === requestId ? { ...m, status } : m));
  return getMaintenance(requestId);
}

export function listConversations() {
  return [...messages].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : -1));
}

export function getConversation(conversationId) {
  return messages.find((c) => c.id === conversationId) || null;
}

export function sendMessage(conversationId, text) {
  const msg = { id: id('msg'), from: 'manager', text: text.trim(), at: now() };
  messages = messages.map((c) =>
    c.id === conversationId
      ? { ...c, items: [...c.items, msg], lastMessage: msg.text, updatedAt: now() }
      : c
  );
  return msg;
}

