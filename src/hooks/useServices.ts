import { useState, useEffect } from 'react';
import { servicesApi } from '../services/api';
import type { Service, ServicePlan } from '../types';

export function useServices(clientId?: string) {
  const [services, setServices] = useState<Service[]>([]);
  const [plans, setPlans] = useState<ServicePlan[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadPlans();
    if (clientId) {
      loadClientServices(clientId);
    } else {
      loadServices();
    }
  }, [clientId]);

  const loadServices = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await servicesApi.getAll();
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading services');
    } finally {
      setLoading(false);
    }
  };

  const loadClientServices = async (id: string) => {
    try {
      setLoading(true);
      setError(null);
      const data = await servicesApi.getByClientId(id);
      setServices(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading client services');
    } finally {
      setLoading(false);
    }
  };

  const loadPlans = async () => {
    try {
      const data = await servicesApi.getPlans();
      setPlans(data);
    } catch (err) {
      console.error('Error loading plans:', err);
    }
  };

  const createService = async (serviceData: Omit<Service, 'id' | 'startDate' | 'plan'>) => {
    try {
      const newService = await servicesApi.create(serviceData);
      setServices([...services, newService]);
      return newService;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error creating service');
    }
  };

  const updateService = async (id: string, serviceData: Partial<Service>) => {
    try {
      const updated = await servicesApi.update(id, serviceData);
      setServices(services.map(s => s.id === id ? updated : s));
      return updated;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error updating service');
    }
  };

  const deleteService = async (id: string) => {
    try {
      await servicesApi.delete(id);
      setServices(services.filter(s => s.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error deleting service');
    }
  };

  const suspendService = async (id: string) => {
    try {
      const updated = await servicesApi.suspend(id);
      setServices(services.map(s => s.id === id ? updated : s));
      return updated;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error suspending service');
    }
  };

  const activateService = async (id: string) => {
    try {
      const updated = await servicesApi.activate(id);
      setServices(services.map(s => s.id === id ? updated : s));
      return updated;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error activating service');
    }
  };

  return {
    services,
    plans,
    loading,
    error,
    loadServices,
    loadClientServices,
    createService,
    updateService,
    deleteService,
    suspendService,
    activateService,
  };
}

