import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Search, Plus, Wifi, Tv, Edit, Trash2, Play, Pause, Loader2 } from 'lucide-react';
import { useServices } from '../../../hooks/useServices';
import { useClients } from '../../../hooks/useClients';
import type { ServiceStatus } from '../../../types';
import { toast } from 'sonner';

export function ServicesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const { services, plans, loading, createService, updateService, deleteService, suspendService, activateService } = useServices();
  const { clients } = useClients();

  const [newService, setNewService] = useState({
    clientId: '',
    planId: '',
    status: 'active' as ServiceStatus,
  });

  const filteredServices = services.filter(service => {
    const client = clients.find(c => c.id === service.clientId);
    const matchesSearch = 
      client?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client?.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      service.plan.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesType = filterType === 'all' || service.plan.type === filterType;
    const matchesStatus = filterStatus === 'all' || service.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleAddService = async () => {
    if (!newService.clientId || !newService.planId) {
      toast.error('Selecciona cliente y plan');
      return;
    }
    try {
      await createService(newService);
      setIsAddDialogOpen(false);
      setNewService({ clientId: '', planId: '', status: 'active' });
      toast.success('Servicio creado exitosamente');
    } catch (error) {
      toast.error('Error al crear servicio');
      console.error(error);
    }
  };

  const handleDeleteService = async (id: string) => {
    try {
      await deleteService(id);
      toast.success('Servicio eliminado');
    } catch (error) {
      toast.error('Error al eliminar servicio');
      console.error(error);
    }
  };

  const handleSuspendService = async (id: string) => {
    try {
      await suspendService(id);
      toast.success('Servicio suspendido');
    } catch (error) {
      toast.error('Error al suspender servicio');
      console.error(error);
    }
  };

  const handleActivateService = async (id: string) => {
    try {
      await activateService(id);
      toast.success('Servicio activado');
    } catch (error) {
      toast.error('Error al activar servicio');
      console.error(error);
    }
  };

  const getStatusBadge = (status: ServiceStatus) => {
    const variants = {
      active: { label: 'Activo', className: 'bg-green-100 text-green-700' },
      suspended: { label: 'Suspendido', className: 'bg-red-100 text-red-700' },
      cancelled: { label: 'Cancelado', className: 'bg-gray-100 text-gray-700' },
      pending: { label: 'Pendiente', className: 'bg-yellow-100 text-yellow-700' },
    };
    const variant = variants[status];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-AR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const stats = [
    { label: 'Total Servicios', value: services.length, color: 'bg-blue-500' },
    { label: 'Activos', value: services.filter(s => s.status === 'active').length, color: 'bg-green-500' },
    { label: 'Suspendidos', value: services.filter(s => s.status === 'suspended').length, color: 'bg-red-500' },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                  <Wifi className="w-6 h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Gestión de Servicios</CardTitle>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Servicio
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Agregar Servicio</DialogTitle>
                  <DialogDescription>
                    Asigna un plan de servicio a un cliente
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="service-client">Cliente</Label>
                    <Select value={newService.clientId} onValueChange={(v) => setNewService({ ...newService, clientId: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar cliente" />
                      </SelectTrigger>
                      <SelectContent>
                        {clients.filter(c => c.status === 'active').map(client => (
                          <SelectItem key={client.id} value={client.id}>
                            {client.name} ({client.code})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="service-plan">Plan</Label>
                    <Select value={newService.planId} onValueChange={(v) => setNewService({ ...newService, planId: v })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar plan" />
                      </SelectTrigger>
                      <SelectContent>
                        {plans.filter(p => p.isActive).map(plan => (
                          <SelectItem key={plan.id} value={plan.id}>
                            {plan.name} - ${plan.price.toLocaleString()}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button onClick={handleAddService} className="w-full">
                    Agregar Servicio
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="mb-4 flex gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar servicios..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-[150px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos</SelectItem>
                <SelectItem value="active">Activos</SelectItem>
                <SelectItem value="suspended">Suspendidos</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Velocidad</TableHead>
                  <TableHead>Precio</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Fecha Inicio</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredServices.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No hay servicios para mostrar
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredServices.map((service) => {
                    const client = clients.find(c => c.id === service.clientId);
                    return (
                      <TableRow key={service.id}>
                        <TableCell>
                          <div>
                            <p className="font-medium">{client?.name || 'N/A'}</p>
                            <p className="text-sm text-gray-500">{client?.code || ''}</p>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="font-medium">{service.plan.name}</span>
                        </TableCell>
                        <TableCell>
                          {service.plan.downloadSpeed} / {service.plan.uploadSpeed} Mbps
                        </TableCell>
                        <TableCell>${service.plan.price.toLocaleString()}</TableCell>
                        <TableCell>{getStatusBadge(service.status)}</TableCell>
                        <TableCell className="text-sm text-gray-500">
                          {formatDate(service.startDate)}
                        </TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            {service.status === 'active' ? (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleSuspendService(service.id)}
                                title="Suspender"
                              >
                                <Pause className="w-4 h-4 text-orange-600" />
                              </Button>
                            ) : (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleActivateService(service.id)}
                                title="Activar"
                              >
                                <Play className="w-4 h-4 text-green-600" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteService(service.id)}
                              title="Eliminar"
                            >
                              <Trash2 className="w-4 h-4 text-red-600" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    );
                  })
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
