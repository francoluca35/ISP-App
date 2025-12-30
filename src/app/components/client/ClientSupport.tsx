import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { MessageSquare, Plus, Clock, CheckCircle, AlertCircle, Phone, Mail, MessageCircle } from 'lucide-react';

interface User {
  username: string;
  clientCode?: string;
}

interface ClientSupportProps {
  user: User;
}

interface Ticket {
  id: string;
  ticketNumber: string;
  subject: string;
  category: string;
  priority: string;
  status: 'open' | 'in_progress' | 'resolved' | 'closed';
  createdAt: string;
  lastUpdate: string;
}

export function ClientSupport({ user }: ClientSupportProps) {
  const [isNewTicketOpen, setIsNewTicketOpen] = useState(false);
  const [newTicket, setNewTicket] = useState({
    subject: '',
    category: '',
    priority: '',
    description: '',
  });

  const tickets: Ticket[] = [
    {
      id: '1',
      ticketNumber: 'TKT-2024-123',
      subject: 'Consulta sobre velocidad',
      category: 'Técnico',
      priority: 'Media',
      status: 'resolved',
      createdAt: '10 Dic 2024',
      lastUpdate: '11 Dic 2024',
    },
  ];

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

  const handleSubmitTicket = () => {
    console.log('New ticket:', newTicket);
    setIsNewTicketOpen(false);
    setNewTicket({ subject: '', category: '', priority: '', description: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-2">Soporte Técnico</h2>
          <p className="text-gray-600">Crea tickets y obtén ayuda</p>
        </div>
        <Dialog open={isNewTicketOpen} onOpenChange={setIsNewTicketOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nuevo Ticket
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Crear Nuevo Ticket de Soporte</DialogTitle>
              <DialogDescription>
                Describe tu consulta o problema y te ayudaremos lo antes posible
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Asunto</Label>
                <Input
                  id="subject"
                  placeholder="Breve descripción del problema"
                  value={newTicket.subject}
                  onChange={(e) => setNewTicket({ ...newTicket, subject: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="category">Categoría</Label>
                  <Select 
                    value={newTicket.category} 
                    onValueChange={(value) => setNewTicket({ ...newTicket, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tecnico">Técnico</SelectItem>
                      <SelectItem value="facturacion">Facturación</SelectItem>
                      <SelectItem value="comercial">Comercial</SelectItem>
                      <SelectItem value="otro">Otro</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="priority">Prioridad</Label>
                  <Select 
                    value={newTicket.priority}
                    onValueChange={(value) => setNewTicket({ ...newTicket, priority: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Selecciona prioridad" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="baja">Baja</SelectItem>
                      <SelectItem value="media">Media</SelectItem>
                      <SelectItem value="alta">Alta</SelectItem>
                      <SelectItem value="urgente">Urgente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descripción detallada</Label>
                <Textarea
                  id="description"
                  placeholder="Describe tu problema o consulta con el mayor detalle posible..."
                  rows={6}
                  value={newTicket.description}
                  onChange={(e) => setNewTicket({ ...newTicket, description: e.target.value })}
                />
              </div>
              <Button onClick={handleSubmitTicket} className="w-full">
                Enviar Ticket
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Contact Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-blue-200 hover:border-blue-400 transition-colors cursor-pointer">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center mb-4">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">Teléfono</h3>
              <p className="text-sm text-gray-600 mb-3">
                Llámanos de Lunes a Viernes 9-18hs
              </p>
              <p className="text-lg">0800-123-4567</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-green-200 hover:border-green-400 transition-colors cursor-pointer">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">WhatsApp</h3>
              <p className="text-sm text-gray-600 mb-3">
                Chat directo 24/7
              </p>
              <p className="text-lg">+54 9 11 1234-5678</p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-purple-200 hover:border-purple-400 transition-colors cursor-pointer">
          <CardContent className="p-6">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <h3 className="mb-2">Email</h3>
              <p className="text-sm text-gray-600 mb-3">
                Respuesta en 24hs hábiles
              </p>
              <p className="text-lg text-sm">soporte@isp.com</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* My Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>Mis Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          {tickets.length > 0 ? (
            <div className="space-y-4">
              {tickets.map((ticket) => (
                <div key={ticket.id} className="p-4 border rounded-lg hover:border-blue-300 transition-colors">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                          {ticket.ticketNumber}
                        </span>
                        <Badge variant="outline">{ticket.category}</Badge>
                      </div>
                      <h3 className="text-lg">{ticket.subject}</h3>
                    </div>
                    {getStatusBadge(ticket.status)}
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Prioridad: {ticket.priority}</span>
                    <span>•</span>
                    <span>Creado: {ticket.createdAt}</span>
                    <span>•</span>
                    <span>Actualizado: {ticket.lastUpdate}</span>
                  </div>
                  <Button variant="outline" className="mt-3" size="sm">
                    Ver Detalle
                  </Button>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 mb-4">No tienes tickets abiertos</p>
              <Button onClick={() => setIsNewTicketOpen(true)}>
                <Plus className="w-4 h-4 mr-2" />
                Crear Primer Ticket
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Preguntas Frecuentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              {
                q: '¿Cómo reinicio mi router?',
                a: 'Desconecta el router de la corriente, espera 30 segundos y vuelve a conectarlo. Espera 2-3 minutos para que se restablezca la conexión.',
              },
              {
                q: '¿Cómo cambio mi plan de internet?',
                a: 'Puedes solicitar un cambio de plan desde la sección "Mis Servicios" o contactando a nuestro equipo comercial.',
              },
              {
                q: '¿Qué métodos de pago aceptan?',
                a: 'Aceptamos Mercado Pago, transferencias bancarias, tarjetas de débito y crédito, y pago en efectivo.',
              },
              {
                q: '¿Cuánto demora la instalación?',
                a: 'El tiempo de instalación promedio es de 48-72 horas hábiles desde la confirmación del servicio.',
              },
            ].map((faq, idx) => (
              <div key={idx} className="p-4 bg-gray-50 rounded-lg">
                <h4 className="mb-2">{faq.q}</h4>
                <p className="text-sm text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Help Banner */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
        <CardContent className="p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center flex-shrink-0">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl mb-2">¿Necesitas ayuda inmediata?</h3>
              <p className="opacity-90 mb-4">
                Nuestro equipo de soporte está disponible 24/7 para resolver tus consultas.
                No dudes en contactarnos por cualquiera de nuestros canales.
              </p>
              <Button variant="outline" className="bg-white text-blue-600 hover:bg-gray-100">
                Contactar Soporte
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
