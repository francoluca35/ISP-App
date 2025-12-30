import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, Plus, FileText, Download, Send, Eye } from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  clientCode: string;
  clientName: string;
  amount: number;
  dueDate: string;
  issueDate: string;
  status: 'pending' | 'paid' | 'overdue' | 'cancelled';
  paymentMethod?: string;
  services: string[];
}

export function InvoicesManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const invoices: Invoice[] = [
    {
      id: '1',
      invoiceNumber: 'INV-2024-001',
      clientCode: 'CLI001',
      clientName: 'Juan Pérez',
      amount: 4000,
      dueDate: '15 Dic 2024',
      issueDate: '01 Dic 2024',
      status: 'pending',
      services: ['Internet 100MB', 'TV Básica'],
    },
    {
      id: '2',
      invoiceNumber: 'INV-2024-002',
      clientCode: 'CLI002',
      clientName: 'María González',
      amount: 4500,
      dueDate: '16 Dic 2024',
      issueDate: '01 Dic 2024',
      status: 'paid',
      paymentMethod: 'Mercado Pago',
      services: ['Combo 200MB + TV Premium'],
    },
    {
      id: '3',
      invoiceNumber: 'INV-2024-003',
      clientCode: 'CLI003',
      clientName: 'Carlos Rodríguez',
      amount: 3500,
      dueDate: '10 Dic 2024',
      issueDate: '01 Dic 2024',
      status: 'overdue',
      services: ['Internet 500MB'],
    },
    {
      id: '4',
      invoiceNumber: 'INV-2024-004',
      clientCode: 'CLI004',
      clientName: 'Ana Martínez',
      amount: 2800,
      dueDate: '20 Dic 2024',
      issueDate: '01 Dic 2024',
      status: 'paid',
      paymentMethod: 'Transferencia',
      services: ['Internet 200MB'],
    },
    {
      id: '5',
      invoiceNumber: 'INV-2024-005',
      clientCode: 'CLI005',
      clientName: 'Roberto López',
      amount: 2500,
      dueDate: '18 Dic 2024',
      issueDate: '01 Dic 2024',
      status: 'pending',
      services: ['Internet 100MB'],
    },
  ];

  const filteredInvoices = invoices.filter(invoice => {
    const matchesSearch = 
      invoice.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.clientCode.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filterStatus === 'all' || invoice.status === filterStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status: Invoice['status']) => {
    const variants = {
      paid: { label: 'Pagada', className: 'bg-green-100 text-green-700' },
      pending: { label: 'Pendiente', className: 'bg-yellow-100 text-yellow-700' },
      overdue: { label: 'Vencida', className: 'bg-red-100 text-red-700' },
      cancelled: { label: 'Cancelada', className: 'bg-gray-100 text-gray-700' },
    };
    const variant = variants[status];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const stats = [
    { 
      label: 'Total Facturado', 
      value: `$${invoices.reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}`,
      color: 'bg-blue-500' 
    },
    { 
      label: 'Cobrado', 
      value: `$${invoices.filter(i => i.status === 'paid').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}`,
      color: 'bg-green-500' 
    },
    { 
      label: 'Pendiente', 
      value: `$${invoices.filter(i => i.status === 'pending').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}`,
      color: 'bg-yellow-500' 
    },
    { 
      label: 'Vencidas', 
      value: `$${invoices.filter(i => i.status === 'overdue').reduce((sum, inv) => sum + inv.amount, 0).toLocaleString()}`,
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
                  <p className="text-2xl mt-1">{stat.value}</p>
                </div>
                <div className={`${stat.color} w-10 h-10 rounded-lg flex items-center justify-center`}>
                  <FileText className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Gestión de Facturas</CardTitle>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Nueva Factura
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar facturas..."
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
                <SelectItem value="paid">Pagadas</SelectItem>
                <SelectItem value="pending">Pendientes</SelectItem>
                <SelectItem value="overdue">Vencidas</SelectItem>
                <SelectItem value="cancelled">Canceladas</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>N° Factura</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Servicios</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Emisión</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Pago</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                        {invoice.invoiceNumber}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{invoice.clientName}</p>
                        <p className="text-sm text-gray-500">{invoice.clientCode}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        {invoice.services.map((service, idx) => (
                          <div key={idx} className="text-gray-600">
                            • {service}
                          </div>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">${invoice.amount.toLocaleString()}</span>
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {invoice.issueDate}
                    </TableCell>
                    <TableCell className="text-sm">
                      <span className={
                        invoice.status === 'overdue' ? 'text-red-600' : 'text-gray-600'
                      }>
                        {invoice.dueDate}
                      </span>
                    </TableCell>
                    <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                    <TableCell>
                      {invoice.paymentMethod ? (
                        <span className="text-sm text-gray-600">{invoice.paymentMethod}</span>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="sm" title="Ver detalle">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm" title="Descargar PDF">
                          <Download className="w-4 h-4" />
                        </Button>
                        {invoice.status === 'pending' && (
                          <Button variant="ghost" size="sm" title="Enviar recordatorio">
                            <Send className="w-4 h-4 text-blue-600" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-gray-500">
            Mostrando {filteredInvoices.length} de {invoices.length} facturas
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
