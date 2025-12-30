import { useState, useEffect } from 'react';
import { clientsApi } from '../services/api';
import type { Client } from '../types';

export function useClients() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadClients();
  }, []);

  const loadClients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await clientsApi.getAll();
      setClients(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error loading clients');
    } finally {
      setLoading(false);
    }
  };

  const createClient = async (clientData: Omit<Client, 'id' | 'code' | 'registeredDate' | 'servicesCount'>) => {
    try {
      const newClient = await clientsApi.create(clientData);
      setClients([...clients, newClient]);
      return newClient;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error creating client');
    }
  };

  const updateClient = async (id: string, clientData: Partial<Client>) => {
    try {
      const updated = await clientsApi.update(id, clientData);
      setClients(clients.map(c => c.id === id ? updated : c));
      return updated;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error updating client');
    }
  };

  const deleteClient = async (id: string) => {
    try {
      await clientsApi.delete(id);
      setClients(clients.filter(c => c.id !== id));
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error deleting client');
    }
  };

  const suspendClient = async (id: string) => {
    try {
      const updated = await clientsApi.suspend(id);
      setClients(clients.map(c => c.id === id ? updated : c));
      return updated;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error suspending client');
    }
  };

  const activateClient = async (id: string) => {
    try {
      const updated = await clientsApi.activate(id);
      setClients(clients.map(c => c.id === id ? updated : c));
      return updated;
    } catch (err) {
      throw new Error(err instanceof Error ? err.message : 'Error activating client');
    }
  };

  return {
    clients,
    loading,
    error,
    loadClients,
    createClient,
    updateClient,
    deleteClient,
    suspendClient,
    activateClient,
  };
}

