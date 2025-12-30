import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Wifi, FileText, AlertCircle, DollarSign, TrendingUp, Calendar } from 'lucide-react';

interface User {
  username: string;
  clientCode?: string;
}

interface ClientOverviewProps {
  user: User;
}

export function ClientOverview({ user }: ClientOverviewProps) {
  const currentDate = new Date().toLocaleDateString('es-AR', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-8 text-white">
        <h1 className="text-3xl mb-2">¡Hola, {user.username}! 👋</h1>
        <p className="opacity-90">{currentDate}</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Servicios Activos</p>
                <p className="text-3xl mt-2">2</p>
              </div>
              <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                <Wifi className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Facturas Pendientes</p>
                <p className="text-3xl mt-2">1</p>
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
                <p className="text-sm text-gray-600">Tickets Abiertos</p>
                <p className="text-3xl mt-2">0</p>
              </div>
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total a Pagar</p>
                <p className="text-3xl mt-2">$4,000</p>
              </div>
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Services */}
        <Card>
          <CardHeader>
            <CardTitle>Mis Servicios</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                    <Wifi className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p>Internet 100MB</p>
                    <p className="text-sm text-gray-600">100 Mbps</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Activo</Badge>
              </div>

              <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                    <FileText className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p>TV Básica</p>
                    <p className="text-sm text-gray-600">60+ canales</p>
                  </div>
                </div>
                <Badge className="bg-green-100 text-green-700">Activo</Badge>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">
              Ver Todos los Servicios
            </Button>
          </CardContent>
        </Card>

        {/* Pending Invoice */}
        <Card>
          <CardHeader>
            <CardTitle>Factura Pendiente</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="p-6 bg-yellow-50 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600">N° Factura</p>
                  <p>INV-2024-001</p>
                </div>
                <Badge className="bg-yellow-100 text-yellow-700">Pendiente</Badge>
              </div>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Internet 100MB</span>
                  <span>$2,500</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">TV Básica</span>
                  <span>$1,500</span>
                </div>
                <div className="border-t border-yellow-300 pt-2 flex justify-between">
                  <span>Total</span>
                  <span className="text-xl">$4,000</span>
                </div>
              </div>

              <div className="mb-4 p-3 bg-white rounded-lg">
                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-500" />
                  <span className="text-gray-600">Vence el:</span>
                  <span className="font-semibold">15 Dic 2024</span>
                </div>
              </div>

              <Button className="w-full bg-blue-600 hover:bg-blue-700">
                Pagar Ahora
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Stats */}
      <Card>
        <CardHeader>
          <CardTitle>Consumo de Internet (Este Mes)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <TrendingUp className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="text-sm text-gray-600">Datos Utilizados</p>
                  <p className="text-2xl">245 GB</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Límite Mensual</p>
                <p className="text-lg">Ilimitado</p>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-blue-600 h-3 rounded-full" style={{ width: '35%' }} />
            </div>
            <p className="text-sm text-gray-600">
              Velocidad promedio: 95 Mbps • Última actualización: hace 2 horas
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Acciones Rápidas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <FileText className="w-6 h-6" />
              <span>Ver Facturas</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <MessageSquare className="w-6 h-6" />
              <span>Abrir Ticket</span>
            </Button>
            <Button variant="outline" className="h-auto py-4 flex flex-col gap-2">
              <Wifi className="w-6 h-6" />
              <span>Cambiar Plan</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
