import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Search, MessageSquare, Clock, CheckCircle, AlertCircle, Eye } from 'lucide-react';

interface Ticket {
  id: string;
  ticketNumber: string;
  clientCode: string;
  clientName: string;
  subject: string;
  description: string;
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  updatedAt: string;
  category: string;
}

export function TicketsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterPriority, setFilterPriority] = useState('all');
  const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);

  const tickets: Ticket[] = [
    {
      id: '1',
      ticketNumber: 'TKT-2024-001',
      clientCode: 'CLI001',
      clientName: 'Juan Pérez',
      subject: 'Conexión intermitente',
      description: 'Mi internet se corta cada 30 minutos aproximadamente',
      priority: 'high',
      status: 'in_progress',
      createdAt: '13 Dic 2024 10:30',
      updatedAt: '13 Dic 2024 14:20',
      category: 'Técnico',
    },
    {
      id: '2',
      ticketNumber: 'TKT-2024-002',
      clientCode: 'CLI002',
      clientName: 'María González',
      subject: 'Actualización de plan',
      description: 'Quisiera cambiar a un plan de mayor velocidad',
      priority: 'low',
      status: 'open',
      createdAt: '13 Dic 2024 09:15',
      updatedAt: '13 Dic 2024 09:15',
      category: 'Comercial',
    },
    {
      id: '3',
      ticketNumber: 'TKT-2024-003',
      clientCode: 'CLI003',
      clientName: 'Carlos Rodríguez',
      subject: 'Consulta sobre factura',
      description: 'Tengo dudas sobre el monto de mi última factura',
      priority: 'medium',
      status: 'resolved',
      createdAt: '12 Dic 2024 16:45',
      updatedAt: '13 Dic 2024 11:30',
      category: 'Facturación',
    },
    {
      id: '4',
      ticketNumber: 'TKT-2024-004',
      clientCode: 'CLI004',
      clientName: 'Ana Martínez',
      subject: 'Sin servicio',
      description: 'No tengo conexión a internet desde esta mañana',
      priority: 'urgent',
      status: 'open',
      createdAt: '13 Dic 2024 08:00',
      updatedAt: '13 Dic 2024 08:00',
      category: 'Técnico',
    },
    {
      id: '5',
      ticketNumber: 'TKT-2024-005',
      clientCode: 'CLI005',
      clientName: 'Roberto López',
      subject: 'Baja velocidad',
      description: 'La velocidad es menor a la contratada',
      priority: 'medium',
      status: 'in_progress',
      createdAt: '12 Dic 2024 14:20',
      updatedAt: '13 Dic 2024 10:15',
      category: 'Técnico',
    },
  ];

  const filteredTickets = tickets.filter(ticket => {
    const matchesSearch = 
      ticket.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.ticketNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || ticket.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || ticket.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusBadge = (status: Ticket['status']) => {
    const variants = {
      open: { label: 'Abierto', className: 'bg-blue-100 text-blue-700', icon: AlertCircle },
      in_progress: { label: 'En Proceso', className: 'bg-yellow-100 text-yellow-700', icon: Clock },
      resolved: { label: 'Resuelto', className: 'bg-green-100 text-green-700', icon: CheckCircle },
      closed: { label: 'Cerrado', className: 'bg-gray-100 text-gray-700', icon: CheckCircle },
    };
    const variant = variants[status];
    const Icon = variant.icon;
    return (
      <Badge className={`${variant.className} flex items-center gap-1`}>
        <Icon className="w-3 h-3" />
        {variant.label}
      </Badge>
    );
  };

  const getPriorityBadge = (priority: Ticket['priority']) => {
    const variants = {
      low: { label: 'Baja', className: 'bg-gray-100 text-gray-700' },
      medium: { label: 'Media', className: 'bg-blue-100 text-blue-700' },
      high: { label: 'Alta', className: 'bg-orange-100 text-orange-700' },
      urgent: { label: 'Urgente', className: 'bg-red-100 text-red-700' },
    };
    const variant = variants[priority];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const stats = [
    { 
      label: 'Abiertos', 
      value: tickets.filter(t => t.status === 'open').length,
      color: 'bg-blue-500' 
    },
    { 
      label: 'En Proceso', 
      value: tickets.filter(t => t.status === 'in_progress').length,
      color: 'bg-yellow-500' 
    },
    { 
      label: 'Resueltos Hoy', 
      value: tickets.filter(t => t.status === 'resolved' && t.updatedAt.includes('13 Dic')).length,
      color: 'bg-green-500' 
    },
    { 
      label: 'Urgentes', 
      value: tickets.filter(t => t.priority === 'urgent').length,
      color: 'bg-red-500' 
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">{stat.label}</p>
                  <p className="text-3xl mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Tickets de Soporte</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar tickets..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="open">Abiertos</SelectItem>
                <SelectItem value="in_progress">En Proceso</SelectItem>
                <SelectItem value="resolved">Resueltos</SelectItem>
                <SelectItem value="closed">Cerrados</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterPriority} onValueChange={setFilterPriority}>
              <SelectTrigger>
                <SelectValue placeholder="Prioridad" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las prioridades</SelectItem>
                <SelectItem value="urgent">Urgente</SelectItem>
                <SelectItem value="high">Alta</SelectItem>
                <SelectItem value="medium">Media</SelectItem>
                <SelectItem value="low">Baja</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>N° Ticket</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Asunto</TableHead>
                  <TableHead>Categoría</TableHead>
                  <TableHead>Prioridad</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Creado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredTickets.map((ticket) => (
                  <TableRow key={ticket.id}>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                        {ticket.ticketNumber}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{ticket.clientName}</p>
                        <p className="text-sm text-gray-500">{ticket.clientCode}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <p className="max-w-xs truncate">{ticket.subject}</p>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{ticket.category}</span>
                    </TableCell>
                    <TableCell>{getPriorityBadge(ticket.priority)}</TableCell>
                    <TableCell>{getStatusBadge(ticket.status)}</TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {ticket.createdAt}
                    </TableCell>
                    <TableCell className="text-right">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => setSelectedTicket(ticket)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-2xl">
                          <DialogHeader>
                            <DialogTitle>Detalle del Ticket - {ticket.ticketNumber}</DialogTitle>
                            <DialogDescription>
                              Información completa del ticket de soporte
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Cliente</Label>
                                <p className="mt-1">{ticket.clientName} ({ticket.clientCode})</p>
                              </div>
                              <div>
                                <Label>Categoría</Label>
                                <p className="mt-1">{ticket.category}</p>
                              </div>
                              <div>
                                <Label>Prioridad</Label>
                                <div className="mt-1">{getPriorityBadge(ticket.priority)}</div>
                              </div>
                              <div>
                                <Label>Estado</Label>
                                <div className="mt-1">{getStatusBadge(ticket.status)}</div>
                              </div>
                            </div>
                            <div>
                              <Label>Asunto</Label>
                              <p className="mt-1">{ticket.subject}</p>
                            </div>
                            <div>
                              <Label>Descripción</Label>
                              <p className="mt-1 text-gray-600">{ticket.description}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <Label>Creado</Label>
                                <p className="mt-1 text-sm text-gray-600">{ticket.createdAt}</p>
                              </div>
                              <div>
                                <Label>Última Actualización</Label>
                                <p className="mt-1 text-sm text-gray-600">{ticket.updatedAt}</p>
                              </div>
                            </div>
                            <div>
                              <Label>Actualizar Estado</Label>
                              <Select defaultValue={ticket.status}>
                                <SelectTrigger className="mt-1">
                                  <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="open">Abierto</SelectItem>
                                  <SelectItem value="in_progress">En Proceso</SelectItem>
                                  <SelectItem value="resolved">Resuelto</SelectItem>
                                  <SelectItem value="closed">Cerrado</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div>
                              <Label>Agregar Comentario</Label>
                              <Textarea 
                                placeholder="Escribe una respuesta o actualización..."
                                className="mt-1"
                              />
                            </div>
                            <Button className="w-full">Guardar Cambios</Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-gray-500">
            Mostrando {filteredTickets.length} de {tickets.length} tickets
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
