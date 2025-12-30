import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Search, DollarSign, CreditCard, Building, Smartphone, Eye } from 'lucide-react';

interface Payment {
  id: string;
  paymentId: string;
  invoiceNumber: string;
  clientCode: string;
  clientName: string;
  amount: number;
  method: 'mercadopago' | 'transfer' | 'cash' | 'card';
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  date: string;
  transactionId?: string;
}

export function PaymentsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMethod, setFilterMethod] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  const payments: Payment[] = [
    {
      id: '1',
      paymentId: 'PAY-2024-001',
      invoiceNumber: 'INV-2024-002',
      clientCode: 'CLI002',
      clientName: 'María González',
      amount: 4500,
      method: 'mercadopago',
      status: 'completed',
      date: '13 Dic 2024 15:30',
      transactionId: 'MP-12345678',
    },
    {
      id: '2',
      paymentId: 'PAY-2024-002',
      invoiceNumber: 'INV-2024-004',
      clientCode: 'CLI004',
      clientName: 'Ana Martínez',
      amount: 2800,
      method: 'transfer',
      status: 'completed',
      date: '13 Dic 2024 10:15',
      transactionId: 'TRF-87654321',
    },
    {
      id: '3',
      paymentId: 'PAY-2024-003',
      invoiceNumber: 'INV-2024-006',
      clientCode: 'CLI006',
      clientName: 'Laura Silva',
      amount: 3200,
      method: 'mercadopago',
      status: 'pending',
      date: '13 Dic 2024 09:45',
    },
    {
      id: '4',
      paymentId: 'PAY-2024-004',
      invoiceNumber: 'INV-2024-007',
      clientCode: 'CLI007',
      clientName: 'Diego Torres',
      amount: 2500,
      method: 'card',
      status: 'completed',
      date: '12 Dic 2024 18:20',
      transactionId: 'CARD-45678912',
    },
    {
      id: '5',
      paymentId: 'PAY-2024-005',
      invoiceNumber: 'INV-2024-008',
      clientCode: 'CLI008',
      clientName: 'Sofía Ramírez',
      amount: 1800,
      method: 'cash',
      status: 'completed',
      date: '12 Dic 2024 14:00',
    },
    {
      id: '6',
      paymentId: 'PAY-2024-006',
      invoiceNumber: 'INV-2024-009',
      clientCode: 'CLI009',
      clientName: 'Martín López',
      amount: 3500,
      method: 'mercadopago',
      status: 'failed',
      date: '12 Dic 2024 11:30',
    },
  ];

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.paymentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesMethod = filterMethod === 'all' || payment.method === filterMethod;
    const matchesStatus = filterStatus === 'all' || payment.status === filterStatus;
    
    return matchesSearch && matchesMethod && matchesStatus;
  });

  const getMethodIcon = (method: Payment['method']) => {
    switch (method) {
      case 'mercadopago':
        return <Smartphone className="w-4 h-4" />;
      case 'transfer':
        return <Building className="w-4 h-4" />;
      case 'card':
        return <CreditCard className="w-4 h-4" />;
      case 'cash':
        return <DollarSign className="w-4 h-4" />;
    }
  };

  const getMethodLabel = (method: Payment['method']) => {
    const labels = {
      mercadopago: 'Mercado Pago',
      transfer: 'Transferencia',
      card: 'Tarjeta',
      cash: 'Efectivo',
    };
    return labels[method];
  };

  const getStatusBadge = (status: Payment['status']) => {
    const variants = {
      completed: { label: 'Completado', className: 'bg-green-100 text-green-700' },
      pending: { label: 'Pendiente', className: 'bg-yellow-100 text-yellow-700' },
      failed: { label: 'Fallido', className: 'bg-red-100 text-red-700' },
      refunded: { label: 'Reembolsado', className: 'bg-gray-100 text-gray-700' },
    };
    const variant = variants[status];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const totalAmount = payments.filter(p => p.status === 'completed').reduce((sum, p) => sum + p.amount, 0);
  const pendingAmount = payments.filter(p => p.status === 'pending').reduce((sum, p) => sum + p.amount, 0);

  const stats = [
    { 
      label: 'Total Cobrado', 
      value: `$${totalAmount.toLocaleString()}`,
      color: 'bg-green-500' 
    },
    { 
      label: 'Pendientes', 
      value: `$${pendingAmount.toLocaleString()}`,
      color: 'bg-yellow-500' 
    },
    { 
      label: 'Mercado Pago', 
      value: `$${payments.filter(p => p.method === 'mercadopago' && p.status === 'completed').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}`,
      color: 'bg-blue-500' 
    },
    { 
      label: 'Transferencias', 
      value: `$${payments.filter(p => p.method === 'transfer' && p.status === 'completed').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}`,
      color: 'bg-purple-500' 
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
                  <DollarSign className="w-5 h-5 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Registro de Pagos</CardTitle>
        </CardHeader>
        <CardContent>
          {/* Filters */}
          <div className="mb-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Buscar pagos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterMethod} onValueChange={setFilterMethod}>
              <SelectTrigger>
                <SelectValue placeholder="Método de pago" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los métodos</SelectItem>
                <SelectItem value="mercadopago">Mercado Pago</SelectItem>
                <SelectItem value="transfer">Transferencia</SelectItem>
                <SelectItem value="card">Tarjeta</SelectItem>
                <SelectItem value="cash">Efectivo</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger>
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos los estados</SelectItem>
                <SelectItem value="completed">Completados</SelectItem>
                <SelectItem value="pending">Pendientes</SelectItem>
                <SelectItem value="failed">Fallidos</SelectItem>
                <SelectItem value="refunded">Reembolsados</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>ID Pago</TableHead>
                  <TableHead>Factura</TableHead>
                  <TableHead>Cliente</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Método</TableHead>
                  <TableHead>ID Transacción</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Fecha</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredPayments.map((payment) => (
                  <TableRow key={payment.id}>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                        {payment.paymentId}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm text-gray-600">{payment.invoiceNumber}</span>
                    </TableCell>
                    <TableCell>
                      <div>
                        <p>{payment.clientName}</p>
                        <p className="text-sm text-gray-500">{payment.clientCode}</p>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">${payment.amount.toLocaleString()}</span>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        {getMethodIcon(payment.method)}
                        <span className="text-sm">{getMethodLabel(payment.method)}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {payment.transactionId ? (
                        <span className="text-sm font-mono text-gray-600">{payment.transactionId}</span>
                      ) : (
                        <span className="text-sm text-gray-400">-</span>
                      )}
                    </TableCell>
                    <TableCell>{getStatusBadge(payment.status)}</TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {payment.date}
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 text-sm text-gray-500">
            Mostrando {filteredPayments.length} de {payments.length} pagos
          </div>
        </CardContent>
      </Card>

      {/* Payment Methods Distribution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Pagos por Método (Este Mes)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {['mercadopago', 'transfer', 'card', 'cash'].map((method) => {
                const methodPayments = payments.filter(p => p.method === method && p.status === 'completed');
                const count = methodPayments.length;
                const total = methodPayments.reduce((sum, p) => sum + p.amount, 0);
                const percentage = payments.length > 0 ? (count / payments.filter(p => p.status === 'completed').length) * 100 : 0;

                return (
                  <div key={method} className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2">
                        {getMethodIcon(method as Payment['method'])}
                        <span>{getMethodLabel(method as Payment['method'])}</span>
                      </div>
                      <div className="text-right">
                        <p>{count} pagos</p>
                        <p className="text-gray-500">${total.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Últimos Pagos Recibidos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {payments
                .filter(p => p.status === 'completed')
                .slice(0, 5)
                .map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between py-2 border-b last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                        {getMethodIcon(payment.method)}
                      </div>
                      <div>
                        <p>{payment.clientName}</p>
                        <p className="text-sm text-gray-500">{payment.date}</p>
                      </div>
                    </div>
                    <p className="font-semibold">${payment.amount.toLocaleString()}</p>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
