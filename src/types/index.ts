// Tipos principales de la aplicación ISP

export type UserRole = 'admin' | 'client' | 'technician';

export interface User {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  clientCode?: string;
}

export type ClientStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface Client {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  status: ClientStatus;
  registeredDate: string;
  servicesCount: number;
  balance?: number;
  lastPaymentDate?: string;
  routerId?: string; // ID del router asociado
  pppoeUsername?: string;
  pppoePassword?: string;
}

export type ServiceStatus = 'active' | 'suspended' | 'cancelled' | 'pending';
export type ServiceType = 'internet' | 'tv' | 'phone' | 'bundle';

export interface ServicePlan {
  id: string;
  name: string;
  type: ServiceType;
  downloadSpeed: number; // Mbps
  uploadSpeed: number; // Mbps
  price: number;
  features: string[];
  isActive: boolean;
}

export interface Service {
  id: string;
  clientId: string;
  planId: string;
  plan: ServicePlan;
  status: ServiceStatus;
  startDate: string;
  endDate?: string;
  ipAddress?: string;
  macAddress?: string;
  routerInterface?: string;
  monthlyTrafficLimit?: number; // GB
  currentTrafficUsed?: number; // GB
}

export type InvoiceStatus = 'pending' | 'paid' | 'overdue' | 'cancelled';

export interface Invoice {
  id: string;
  clientId: string;
  number: string;
  date: string;
  dueDate: string;
  status: InvoiceStatus;
  subtotal: number;
  tax: number;
  total: number;
  services: Array<{ name: string; amount: number }>;
  paymentDate?: string;
  paymentMethod?: string;
}

export interface Payment {
  id: string;
  invoiceId: string;
  clientId: string;
  amount: number;
  date: string;
  method: 'cash' | 'credit_card' | 'bank_transfer' | 'mercadopago' | 'paypal' | 'openpay';
  status: 'completed' | 'pending' | 'failed';
  transactionId?: string;
}

export type TicketStatus = 'open' | 'in_progress' | 'resolved' | 'closed';
export type TicketPriority = 'low' | 'medium' | 'high' | 'urgent';

export interface Ticket {
  id: string;
  clientId: string;
  subject: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  createdAt: string;
  updatedAt: string;
  assignedTo?: string;
  comments: TicketComment[];
}

export interface TicketComment {
  id: string;
  ticketId: string;
  author: string;
  content: string;
  createdAt: string;
  isInternal: boolean;
}

// Router/MikroTik Integration
export interface RouterConfig {
  id: string;
  name: string;
  ip: string;
  username: string;
  password: string; // En producción, esto debe estar encriptado
  type: 'mikrotik' | 'ubiquiti' | 'other';
  isActive: boolean;
}

export interface RouterInterface {
  id: string;
  routerId: string;
  name: string;
  type: 'pppoe' | 'dhcp' | 'static';
  clientId?: string;
  serviceId?: string;
  isActive: boolean;
}

export interface TrafficLog {
  id: string;
  clientId: string;
  serviceId: string;
  date: string;
  download: number; // bytes
  upload: number; // bytes
  total: number; // bytes
  ipAddress: string;
}

// Scheduled Jobs
export interface ScheduledJob {
  id: string;
  type: 'billing' | 'suspension' | 'reminder' | 'traffic_reset';
  schedule: string; // Cron expression
  lastRun?: string;
  nextRun: string;
  isActive: boolean;
  config: Record<string, any>;
}

// Notification
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  read: boolean;
  createdAt: string;
  link?: string;
}

