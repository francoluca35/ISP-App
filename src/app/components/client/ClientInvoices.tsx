import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { FileText, Download, CreditCard, Calendar, DollarSign } from 'lucide-react';

interface Invoice {
  id: string;
  invoiceNumber: string;
  amount: number;
  dueDate: string;
  issueDate: string;
  status: 'pending' | 'paid' | 'overdue';
  paymentMethod?: string;
  services: Array<{ name: string; amount: number }>;
}

export function ClientInvoices() {
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const invoices: Invoice[] = [
    {
      id: '1',
      invoiceNumber: 'INV-2024-001',
      amount: 4000,
      dueDate: '15 Dic 2024',
      issueDate: '01 Dic 2024',
      status: 'pending',
      services: [
        { name: 'Internet 100MB', amount: 2500 },
        { name: 'TV Básica', amount: 1500 },
      ],
    },
    {
      id: '2',
      invoiceNumber: 'INV-2024-002',
      amount: 4000,
      dueDate: '15 Nov 2024',
      issueDate: '01 Nov 2024',
      status: 'paid',
      paymentMethod: 'Mercado Pago',
      services: [
        { name: 'Internet 100MB', amount: 2500 },
        { name: 'TV Básica', amount: 1500 },
      ],
    },
    {
      id: '3',
      invoiceNumber: 'INV-2024-003',
      amount: 4000,
      dueDate: '15 Oct 2024',
      issueDate: '01 Oct 2024',
      status: 'paid',
      paymentMethod: 'Transferencia',
      services: [
        { name: 'Internet 100MB', amount: 2500 },
        { name: 'TV Básica', amount: 1500 },
      ],
    },
  ];

  const getStatusBadge = (status: Invoice['status']) => {
    const variants = {
      paid: { label: 'Pagada', className: 'bg-green-100 text-green-700' },
      pending: { label: 'Pendiente', className: 'bg-yellow-100 text-yellow-700' },
      overdue: { label: 'Vencida', className: 'bg-red-100 text-red-700' },
    };
    const variant = variants[status];
    return <Badge className={variant.className}>{variant.label}</Badge>;
  };

  const pendingInvoices = invoices.filter(inv => inv.status === 'pending');
  const totalPending = pendingInvoices.reduce((sum, inv) => sum + inv.amount, 0);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl mb-2">Mis Facturas</h2>
        <p className="text-gray-600">Gestiona y paga tus facturas</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Pendientes de Pago</p>
                <p className="text-3xl mt-2">{pendingInvoices.length}</p>
              </div>
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total a Pagar</p>
                <p className="text-3xl mt-2">${totalPending.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-red-500 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Facturas Pagadas</p>
                <p className="text-3xl mt-2">{invoices.filter(i => i.status === 'paid').length}</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Pending Invoices */}
      {pendingInvoices.length > 0 && (
        <Card className="border-yellow-200 bg-yellow-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Facturas Pendientes de Pago
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingInvoices.map((invoice) => (
                <div key={invoice.id} className="p-4 bg-white rounded-lg border border-yellow-200">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-gray-600">N° Factura</p>
                      <p className="text-lg">{invoice.invoiceNumber}</p>
                    </div>
                    {getStatusBadge(invoice.status)}
                  </div>

                  <div className="space-y-2 mb-4">
                    {invoice.services.map((service, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-gray-600">{service.name}</span>
                        <span>${service.amount.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="border-t pt-2 flex justify-between">
                      <span>Total</span>
                      <span className="text-xl">${invoice.amount.toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-4 text-sm">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-600">Vence el:</span>
                    <span className="font-semibold">{invoice.dueDate}</span>
                  </div>

                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="flex-1" onClick={() => setSelectedInvoice(invoice)}>
                          <CreditCard className="w-4 h-4 mr-2" />
                          Pagar Ahora
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Pagar Factura</DialogTitle>
                          <DialogDescription>
                            Selecciona tu método de pago preferido
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <div className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-600">Factura:</span>
                              <span>{invoice.invoiceNumber}</span>
                            </div>
                            <div className="flex justify-between mb-2">
                              <span className="text-gray-600">Vencimiento:</span>
                              <span>{invoice.dueDate}</span>
                            </div>
                            <div className="flex justify-between text-xl pt-2 border-t">
                              <span>Total:</span>
                              <span>${invoice.amount.toLocaleString()}</span>
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Button variant="outline" className="w-full h-auto py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                  <CreditCard className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="text-left">
                                  <p>Mercado Pago</p>
                                  <p className="text-sm text-gray-500">Tarjeta, débito o crédito</p>
                                </div>
                              </div>
                            </Button>

                            <Button variant="outline" className="w-full h-auto py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                  <DollarSign className="w-5 h-5 text-purple-600" />
                                </div>
                                <div className="text-left">
                                  <p>Transferencia Bancaria</p>
                                  <p className="text-sm text-gray-500">Pago manual</p>
                                </div>
                              </div>
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button variant="outline">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* All Invoices */}
      <Card>
        <CardHeader>
          <CardTitle>Historial de Facturas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>N° Factura</TableHead>
                  <TableHead>Fecha Emisión</TableHead>
                  <TableHead>Vencimiento</TableHead>
                  <TableHead>Monto</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead>Método de Pago</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell>
                      <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm">
                        {invoice.invoiceNumber}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{invoice.issueDate}</TableCell>
                    <TableCell className="text-sm">
                      <span className={invoice.status === 'overdue' ? 'text-red-600' : ''}>
                        {invoice.dueDate}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="font-semibold">${invoice.amount.toLocaleString()}</span>
                    </TableCell>
                    <TableCell>{getStatusBadge(invoice.status)}</TableCell>
                    <TableCell className="text-sm">
                      {invoice.paymentMethod || '-'}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button 
                              variant="ghost" 
                              size="sm"
                              onClick={() => setSelectedInvoice(invoice)}
                            >
                              <FileText className="w-4 h-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Detalle de Factura</DialogTitle>
                              <DialogDescription>
                                {invoice.invoiceNumber}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <p className="text-sm text-gray-600">Fecha Emisión</p>
                                  <p>{invoice.issueDate}</p>
                                </div>
                                <div>
                                  <p className="text-sm text-gray-600">Vencimiento</p>
                                  <p>{invoice.dueDate}</p>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600 mb-2">Servicios</p>
                                <div className="space-y-2">
                                  {invoice.services.map((service, idx) => (
                                    <div key={idx} className="flex justify-between p-2 bg-gray-50 rounded">
                                      <span>{service.name}</span>
                                      <span>${service.amount.toLocaleString()}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="flex justify-between text-xl pt-4 border-t">
                                <span>Total</span>
                                <span>${invoice.amount.toLocaleString()}</span>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Estado</p>
                                <div className="mt-1">{getStatusBadge(invoice.status)}</div>
                              </div>
                              {invoice.paymentMethod && (
                                <div>
                                  <p className="text-sm text-gray-600">Método de Pago</p>
                                  <p>{invoice.paymentMethod}</p>
                                </div>
                              )}
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
