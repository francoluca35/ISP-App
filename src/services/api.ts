// API Mock Service - Simula llamadas al backend
// En producción, esto se reemplazaría con llamadas reales a la API

import type {
  Client,
  Service,
  ServicePlan,
  Invoice,
  Payment,
  Ticket,
  RouterConfig,
  TrafficLog,
  ScheduledJob,
  Notification,
} from '../types';

// Simulación de delay de red
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Storage simulado (en producción sería una base de datos)
let clients: Client[] = [];
let services: Service[] = [];
let servicePlans: ServicePlan[] = [];
let invoices: Invoice[] = [];
let payments: Payment[] = [];
let tickets: Ticket[] = [];
let routerConfigs: RouterConfig[] = [];
let trafficLogs: TrafficLog[] = [];
let scheduledJobs: ScheduledJob[] = [];
let notifications: Notification[] = [];

// Inicializar datos mock
const initializeMockData = () => {
  // Service Plans
  servicePlans = [
    {
      id: '1',
      name: 'Internet 100MB',
      type: 'internet',
      downloadSpeed: 100,
      uploadSpeed: 50,
      price: 5000,
      features: ['100 Mbps descarga', '50 Mbps subida', 'Sin límite de datos'],
      isActive: true,
    },
    {
      id: '2',
      name: 'Internet 200MB',
      type: 'internet',
      downloadSpeed: 200,
      uploadSpeed: 100,
      price: 8000,
      features: ['200 Mbps descarga', '100 Mbps subida', 'Sin límite de datos'],
      isActive: true,
    },
    {
      id: '3',
      name: 'Internet 500MB',
      type: 'internet',
      downloadSpeed: 500,
      uploadSpeed: 250,
      price: 12000,
      features: ['500 Mbps descarga', '250 Mbps subida', 'Sin límite de datos'],
      isActive: true,
    },
  ];

  // Clients
  clients = [
    {
      id: '1',
      code: 'CLI001',
      name: 'Juan Pérez',
      email: 'juan@email.com',
      phone: '+54 11 2345-6789',
      address: 'Av. Libertador 1234, CABA',
      status: 'active',
      registeredDate: new Date('2024-01-15').toISOString(),
      servicesCount: 2,
      balance: 0,
      lastPaymentDate: new Date().toISOString(),
      routerId: '1',
      pppoeUsername: 'cliente001',
      pppoePassword: 'pass123',
    },
    {
      id: '2',
      code: 'CLI002',
      name: 'María González',
      email: 'maria@email.com',
      phone: '+54 11 3456-7890',
      address: 'Calle Falsa 123, Buenos Aires',
      status: 'active',
      registeredDate: new Date('2024-02-20').toISOString(),
      servicesCount: 1,
      balance: 0,
      routerId: '1',
      pppoeUsername: 'cliente002',
      pppoePassword: 'pass456',
    },
  ];

  // Router Configs
  routerConfigs = [
    {
      id: '1',
      name: 'Router Principal',
      ip: '192.168.1.1',
      username: 'admin',
      password: 'admin',
      type: 'mikrotik',
      isActive: true,
    },
  ];

  // Scheduled Jobs
  scheduledJobs = [
    {
      id: '1',
      type: 'billing',
      schedule: '0 0 1 * *', // Primer día de cada mes
      nextRun: getNextMonthlyDate(),
      isActive: true,
      config: {},
    },
    {
      id: '2',
      type: 'suspension',
      schedule: '0 9 * * *', // Todos los días a las 9am
      nextRun: getNextDailyDate(),
      isActive: true,
      config: { daysOverdue: 7 },
    },
  ];
};

// Helper functions
function getNextMonthlyDate(): string {
  const now = new Date();
  const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return next.toISOString();
}

function getNextDailyDate(): string {
  const now = new Date();
  now.setHours(9, 0, 0, 0);
  if (now < new Date()) {
    now.setDate(now.getDate() + 1);
  }
  return now.toISOString();
}

// Initialize on load
if (typeof window !== 'undefined') {
  initializeMockData();
}

// ==================== CLIENTS API ====================

export const clientsApi = {
  getAll: async (): Promise<Client[]> => {
    await delay(300);
    return [...clients];
  },

  getById: async (id: string): Promise<Client | null> => {
    await delay(200);
    return clients.find(c => c.id === id) || null;
  },

  create: async (clientData: Omit<Client, 'id' | 'code' | 'registeredDate' | 'servicesCount'>): Promise<Client> => {
    await delay(500);
    const newClient: Client = {
      ...clientData,
      id: String(Date.now()),
      code: `CLI${String(clients.length + 1).padStart(3, '0')}`,
      registeredDate: new Date().toISOString(),
      servicesCount: 0,
    };
    clients.push(newClient);
    return newClient;
  },

  update: async (id: string, clientData: Partial<Client>): Promise<Client> => {
    await delay(400);
    const index = clients.findIndex(c => c.id === id);
    if (index === -1) throw new Error('Client not found');
    clients[index] = { ...clients[index], ...clientData };
    return clients[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    clients = clients.filter(c => c.id !== id);
  },

  suspend: async (id: string): Promise<Client> => {
    await delay(400);
    return clientsApi.update(id, { status: 'suspended' });
  },

  activate: async (id: string): Promise<Client> => {
    await delay(400);
    return clientsApi.update(id, { status: 'active' });
  },
};

// ==================== SERVICES API ====================

export const servicesApi = {
  getAll: async (): Promise<Service[]> => {
    await delay(300);
    return [...services];
  },

  getByClientId: async (clientId: string): Promise<Service[]> => {
    await delay(200);
    return services.filter(s => s.clientId === clientId);
  },

  getPlans: async (): Promise<ServicePlan[]> => {
    await delay(200);
    return [...servicePlans];
  },

  create: async (serviceData: Omit<Service, 'id' | 'startDate'>): Promise<Service> => {
    await delay(500);
    const plan = servicePlans.find(p => p.id === serviceData.planId);
    if (!plan) throw new Error('Plan not found');
    
    const newService: Service = {
      ...serviceData,
      id: String(Date.now()),
      startDate: new Date().toISOString(),
      plan,
    };
    services.push(newService);
    
    // Actualizar contador de servicios del cliente
    const client = clients.find(c => c.id === serviceData.clientId);
    if (client) {
      client.servicesCount = services.filter(s => s.clientId === client.id).length;
    }
    
    return newService;
  },

  update: async (id: string, serviceData: Partial<Service>): Promise<Service> => {
    await delay(400);
    const index = services.findIndex(s => s.id === id);
    if (index === -1) throw new Error('Service not found');
    services[index] = { ...services[index], ...serviceData };
    return services[index];
  },

  delete: async (id: string): Promise<void> => {
    await delay(300);
    services = services.filter(s => s.id !== id);
  },

  suspend: async (id: string): Promise<Service> => {
    await delay(400);
    return servicesApi.update(id, { status: 'suspended' });
  },

  activate: async (id: string): Promise<Service> => {
    await delay(400);
    return servicesApi.update(id, { status: 'active' });
  },
};

// ==================== INVOICES API ====================

export const invoicesApi = {
  getAll: async (): Promise<Invoice[]> => {
    await delay(300);
    return [...invoices];
  },

  getByClientId: async (clientId: string): Promise<Invoice[]> => {
    await delay(200);
    return invoices.filter(i => i.clientId === clientId);
  },

  getById: async (id: string): Promise<Invoice | null> => {
    await delay(200);
    return invoices.find(i => i.id === id) || null;
  },

  create: async (invoiceData: Omit<Invoice, 'id' | 'number' | 'date'>): Promise<Invoice> => {
    await delay(500);
    const newInvoice: Invoice = {
      ...invoiceData,
      id: String(Date.now()),
      number: `INV-${String(invoices.length + 1).padStart(6, '0')}`,
      date: new Date().toISOString(),
    };
    invoices.push(newInvoice);
    return newInvoice;
  },

  markAsPaid: async (id: string, paymentMethod: string): Promise<Invoice> => {
    await delay(400);
    const invoice = invoices.find(i => i.id === id);
    if (!invoice) throw new Error('Invoice not found');
    invoice.status = 'paid';
    invoice.paymentDate = new Date().toISOString();
    invoice.paymentMethod = paymentMethod;
    return invoice;
  },
};

// ==================== PAYMENTS API ====================

export const paymentsApi = {
  getAll: async (): Promise<Payment[]> => {
    await delay(300);
    return [...payments];
  },

  getByClientId: async (clientId: string): Promise<Payment[]> => {
    await delay(200);
    return payments.filter(p => p.clientId === clientId);
  },

  create: async (paymentData: Omit<Payment, 'id' | 'date'>): Promise<Payment> => {
    await delay(500);
    const newPayment: Payment = {
      ...paymentData,
      id: String(Date.now()),
      date: new Date().toISOString(),
      status: 'completed',
    };
    payments.push(newPayment);
    
    // Marcar factura como pagada
    if (paymentData.invoiceId) {
      await invoicesApi.markAsPaid(paymentData.invoiceId, paymentData.method);
    }
    
    return newPayment;
  },
};

// ==================== TICKETS API ====================

export const ticketsApi = {
  getAll: async (): Promise<Ticket[]> => {
    await delay(300);
    return [...tickets];
  },

  getByClientId: async (clientId: string): Promise<Ticket[]> => {
    await delay(200);
    return tickets.filter(t => t.clientId === clientId);
  },

  getById: async (id: string): Promise<Ticket | null> => {
    await delay(200);
    return tickets.find(t => t.id === id) || null;
  },

  create: async (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'updatedAt' | 'comments'>): Promise<Ticket> => {
    await delay(500);
    const newTicket: Ticket = {
      ...ticketData,
      id: String(Date.now()),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      comments: [],
    };
    tickets.push(newTicket);
    return newTicket;
  },

  update: async (id: string, ticketData: Partial<Ticket>): Promise<Ticket> => {
    await delay(400);
    const index = tickets.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Ticket not found');
    tickets[index] = {
      ...tickets[index],
      ...ticketData,
      updatedAt: new Date().toISOString(),
    };
    return tickets[index];
  },

  addComment: async (ticketId: string, comment: Omit<TicketComment, 'id' | 'ticketId' | 'createdAt'>): Promise<Ticket> => {
    await delay(400);
    const ticket = tickets.find(t => t.id === ticketId);
    if (!ticket) throw new Error('Ticket not found');
    const newComment = {
      ...comment,
      id: String(Date.now()),
      ticketId,
      createdAt: new Date().toISOString(),
    };
    ticket.comments.push(newComment);
    ticket.updatedAt = new Date().toISOString();
    return ticket;
  },
};

// ==================== ROUTER API ====================

export const routerApi = {
  getConfigs: async (): Promise<RouterConfig[]> => {
    await delay(300);
    return [...routerConfigs];
  },

  createConfig: async (config: Omit<RouterConfig, 'id'>): Promise<RouterConfig> => {
    await delay(500);
    const newConfig: RouterConfig = {
      ...config,
      id: String(Date.now()),
    };
    routerConfigs.push(newConfig);
    return newConfig;
  },

  updateConfig: async (id: string, config: Partial<RouterConfig>): Promise<RouterConfig> => {
    await delay(400);
    const index = routerConfigs.findIndex(r => r.id === id);
    if (index === -1) throw new Error('Router config not found');
    routerConfigs[index] = { ...routerConfigs[index], ...config };
    return routerConfigs[index];
  },

  suspendClientService: async (routerId: string, pppoeUsername: string): Promise<boolean> => {
    await delay(1000); // Simula llamada al router
    console.log(`[MikroTik API Mock] Suspending PPPoE user: ${pppoeUsername} on router ${routerId}`);
    return true;
  },

  activateClientService: async (routerId: string, pppoeUsername: string): Promise<boolean> => {
    await delay(1000);
    console.log(`[MikroTik API Mock] Activating PPPoE user: ${pppoeUsername} on router ${routerId}`);
    return true;
  },

  getTrafficStats: async (routerId: string, interfaceName: string): Promise<{ download: number; upload: number }> => {
    await delay(500);
    // Simula estadísticas de tráfico
    return {
      download: Math.floor(Math.random() * 1000000000), // bytes
      upload: Math.floor(Math.random() * 500000000),
    };
  },
};

// ==================== TRAFFIC LOGS API ====================

export const trafficLogsApi = {
  getByClientId: async (clientId: string, days: number = 30): Promise<TrafficLog[]> => {
    await delay(300);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return trafficLogs.filter(
      log => log.clientId === clientId && new Date(log.date) >= cutoffDate
    );
  },

  getByServiceId: async (serviceId: string, days: number = 30): Promise<TrafficLog[]> => {
    await delay(300);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);
    return trafficLogs.filter(
      log => log.serviceId === serviceId && new Date(log.date) >= cutoffDate
    );
  },

  create: async (log: Omit<TrafficLog, 'id'>): Promise<TrafficLog> => {
    await delay(200);
    const newLog: TrafficLog = {
      ...log,
      id: String(Date.now()),
    };
    trafficLogs.push(newLog);
    return newLog;
  },
};

// ==================== SCHEDULED JOBS API ====================

export const scheduledJobsApi = {
  getAll: async (): Promise<ScheduledJob[]> => {
    await delay(200);
    return [...scheduledJobs];
  },

  update: async (id: string, job: Partial<ScheduledJob>): Promise<ScheduledJob> => {
    await delay(300);
    const index = scheduledJobs.findIndex(j => j.id === id);
    if (index === -1) throw new Error('Job not found');
    scheduledJobs[index] = { ...scheduledJobs[index], ...job };
    return scheduledJobs[index];
  },
};

// ==================== NOTIFICATIONS API ====================

export const notificationsApi = {
  getByUserId: async (userId: string): Promise<Notification[]> => {
    await delay(200);
    return notifications.filter(n => n.userId === userId);
  },

  create: async (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>): Promise<Notification> => {
    await delay(200);
    const newNotification: Notification = {
      ...notification,
      id: String(Date.now()),
      read: false,
      createdAt: new Date().toISOString(),
    };
    notifications.push(newNotification);
    return newNotification;
  },

  markAsRead: async (id: string): Promise<Notification> => {
    await delay(200);
    const notification = notifications.find(n => n.id === id);
    if (!notification) throw new Error('Notification not found');
    notification.read = true;
    return notification;
  },
};

