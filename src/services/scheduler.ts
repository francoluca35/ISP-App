// Sistema de Scheduler para Jobs Programados
// En producción, esto se ejecutaría en el backend con cron jobs

import { scheduledJobsApi, clientsApi, servicesApi, invoicesApi, routerApi, notificationsApi } from './api';
import type { ScheduledJob, Client, Service } from '../types';

export interface JobResult {
  success: boolean;
  message: string;
  processed?: number;
}

class SchedulerService {
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  // Iniciar todos los jobs activos
  async startAllJobs(): Promise<void> {
    const jobs = await scheduledJobsApi.getAll();
    const activeJobs = jobs.filter(job => job.isActive);

    for (const job of activeJobs) {
      this.startJob(job);
    }
  }

  // Iniciar un job específico
  startJob(job: ScheduledJob): void {
    // Para demo, ejecutamos los jobs cada minuto en lugar de según cron
    // En producción, usarías una librería de cron para parsear la expresión
    const interval = setInterval(() => {
      this.executeJob(job);
    }, 60000); // 1 minuto para demo (en producción sería según cron)

    this.intervals.set(job.id, interval);
  }

  // Detener un job
  stopJob(jobId: string): void {
    const interval = this.intervals.get(jobId);
    if (interval) {
      clearInterval(interval);
      this.intervals.delete(jobId);
    }
  }

  // Ejecutar un job
  async executeJob(job: ScheduledJob): Promise<JobResult> {
    console.log(`[Scheduler] Executing job: ${job.type} (${job.id})`);

    try {
      switch (job.type) {
        case 'billing':
          return await this.executeBillingJob(job);
        case 'suspension':
          return await this.executeSuspensionJob(job);
        case 'reminder':
          return await this.executeReminderJob(job);
        case 'traffic_reset':
          return await this.executeTrafficResetJob(job);
        default:
          return { success: false, message: `Unknown job type: ${job.type}` };
      }
    } catch (error) {
      console.error(`[Scheduler] Error executing job ${job.id}:`, error);
      return { success: false, message: `Error: ${error instanceof Error ? error.message : 'Unknown error'}` };
    }
  }

  // Job de Facturación Automática
  private async executeBillingJob(job: ScheduledJob): Promise<JobResult> {
    const clients = await clientsApi.getAll();
    const activeClients = clients.filter(c => c.status === 'active');
    let processed = 0;

    for (const client of activeClients) {
      // Crear factura para cada cliente activo
      // En producción, esto revisaría qué servicios tiene activos
      try {
        await invoicesApi.create({
          clientId: client.id,
          dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString(), // 15 días
          status: 'pending',
          subtotal: 5000, // En producción, calcular según servicios
          tax: 1050,
          total: 6050,
          services: [{ name: 'Servicio ISP', amount: 5000 }],
        });
        processed++;
      } catch (error) {
        console.error(`Error creating invoice for client ${client.id}:`, error);
      }
    }

    // Actualizar lastRun
    await scheduledJobsApi.update(job.id, {
      lastRun: new Date().toISOString(),
      nextRun: this.getNextMonthlyDate(),
    });

    return {
      success: true,
      message: `Facturas creadas: ${processed}`,
      processed,
    };
  }

  // Job de Suspensión Automática por Falta de Pago
  private async executeSuspensionJob(job: ScheduledJob): Promise<JobResult> {
    const daysOverdue = job.config?.daysOverdue || 7;
    const invoices = await invoicesApi.getAll();
    const overdueInvoices = invoices.filter(inv => {
      if (inv.status !== 'pending') return false;
      const dueDate = new Date(inv.dueDate);
      const now = new Date();
      const daysDiff = Math.floor((now.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
      return daysDiff >= daysOverdue;
    });

    let suspended = 0;

    for (const invoice of overdueInvoices) {
      const client = await clientsApi.getById(invoice.clientId);
      if (!client || client.status === 'suspended') continue;

      try {
        // Suspender cliente
        await clientsApi.suspend(client.id);

        // Suspender servicios del cliente
        const services = await servicesApi.getByClientId(client.id);
        for (const service of services) {
          if (service.status === 'active') {
            await servicesApi.suspend(service.id);

            // Suspender en router si tiene configuración
            if (client.routerId && client.pppoeUsername) {
              await routerApi.suspendClientService(client.routerId, client.pppoeUsername);
            }
          }
        }

        // Crear notificación
        await notificationsApi.create({
          userId: client.id,
          title: 'Servicio Suspendido',
          message: `Tu servicio ha sido suspendido por falta de pago. Factura ${invoice.number}`,
          type: 'warning',
        });

        suspended++;
      } catch (error) {
        console.error(`Error suspending client ${client.id}:`, error);
      }
    }

    await scheduledJobsApi.update(job.id, {
      lastRun: new Date().toISOString(),
      nextRun: this.getNextDailyDate(),
    });

    return {
      success: true,
      message: `Clientes suspendidos: ${suspended}`,
      processed: suspended,
    };
  }

  // Job de Recordatorios
  private async executeReminderJob(job: ScheduledJob): Promise<JobResult> {
    const invoices = await invoicesApi.getAll();
    const pendingInvoices = invoices.filter(inv => inv.status === 'pending');
    const now = new Date();
    let remindersSent = 0;

    for (const invoice of pendingInvoices) {
      const dueDate = new Date(invoice.dueDate);
      const daysUntilDue = Math.floor((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));

      // Enviar recordatorio 3 días antes y el día del vencimiento
      if (daysUntilDue === 3 || daysUntilDue === 0) {
        const client = await clientsApi.getById(invoice.clientId);
        if (client) {
          await notificationsApi.create({
            userId: client.id,
            title: 'Recordatorio de Pago',
            message: `Tienes una factura pendiente: ${invoice.number}. Vence el ${new Date(invoice.dueDate).toLocaleDateString()}`,
            type: 'info',
            link: `/client/invoices`,
          });
          remindersSent++;
        }
      }
    }

    return {
      success: true,
      message: `Recordatorios enviados: ${remindersSent}`,
      processed: remindersSent,
    };
  }

  // Job de Reset de Tráfico (mensual)
  private async executeTrafficResetJob(job: ScheduledJob): Promise<JobResult> {
    const services = await servicesApi.getAll();
    const activeServices = services.filter(s => s.status === 'active');
    let reset = 0;

    for (const service of activeServices) {
      try {
        await servicesApi.update(service.id, {
          currentTrafficUsed: 0,
        });
        reset++;
      } catch (error) {
        console.error(`Error resetting traffic for service ${service.id}:`, error);
      }
    }

    return {
      success: true,
      message: `Tráfico reseteado para ${reset} servicios`,
      processed: reset,
    };
  }

  private getNextMonthlyDate(): string {
    const now = new Date();
    const next = new Date(now.getFullYear(), now.getMonth() + 1, 1);
    return next.toISOString();
  }

  private getNextDailyDate(): string {
    const now = new Date();
    now.setHours(9, 0, 0, 0);
    if (now < new Date()) {
      now.setDate(now.getDate() + 1);
    }
    return now.toISOString();
  }

  // Ejecutar manualmente un job (para testing)
  async runJobManually(jobId: string): Promise<JobResult> {
    const jobs = await scheduledJobsApi.getAll();
    const job = jobs.find(j => j.id === jobId);
    if (!job) {
      return { success: false, message: 'Job not found' };
    }
    return await this.executeJob(job);
  }
}

// Singleton instance
export const schedulerService = new SchedulerService();

// Iniciar scheduler cuando se carga el módulo (solo en navegador)
if (typeof window !== 'undefined') {
  // Iniciar después de un delay para no bloquear la carga inicial
  setTimeout(() => {
    schedulerService.startAllJobs();
  }, 5000);
}

