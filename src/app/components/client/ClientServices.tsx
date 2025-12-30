import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Wifi, Tv, Calendar, Router, Settings } from 'lucide-react';

export function ClientServices() {
  const services = [
    {
      id: '1',
      type: 'Internet',
      plan: 'Internet 100MB',
      icon: Wifi,
      speed: '100 Mbps',
      price: 2500,
      status: 'active',
      installDate: '15 Ene 2024',
      router: 'RT-100-001',
      features: [
        'Velocidad simétrica',
        'IP Pública opcional',
        'Soporte 24/7',
        'Sin límite de datos',
      ],
    },
    {
      id: '2',
      type: 'Televisión',
      plan: 'TV Básica',
      icon: Tv,
      channels: '60+ canales',
      price: 1500,
      status: 'active',
      installDate: '15 Ene 2024',
      decoder: 'DEC-001',
      features: [
        'Canales HD',
        'Guía de programación',
        'Grabación en la nube',
        'Control parental',
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl mb-2">Mis Servicios</h2>
          <p className="text-gray-600">Gestiona tus servicios contratados</p>
        </div>
        <Button>
          <Settings className="w-4 h-4 mr-2" />
          Modificar Servicios
        </Button>
      </div>

      {/* Active Services */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card key={service.id} className="border-2 border-green-200">
              <CardHeader className="bg-green-50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <CardTitle>{service.plan}</CardTitle>
                      <p className="text-sm text-gray-600">{service.type}</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Activo</Badge>
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                {/* Service Details */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">
                      {service.speed ? 'Velocidad' : 'Canales'}
                    </span>
                    <span>{service.speed || service.channels}</span>
                  </div>
                  
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600">Precio Mensual</span>
                    <span className="text-xl">${service.price.toLocaleString()}</span>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-gray-600 flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      Fecha de Instalación
                    </span>
                    <span>{service.installDate}</span>
                  </div>

                  {service.router && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-600 flex items-center gap-2">
                        <Router className="w-4 h-4" />
                        Router
                      </span>
                      <span className="font-mono text-sm">{service.router}</span>
                    </div>
                  )}

                  {service.decoder && (
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-gray-600 flex items-center gap-2">
                        <Tv className="w-4 h-4" />
                        Decodificador
                      </span>
                      <span className="font-mono text-sm">{service.decoder}</span>
                    </div>
                  )}

                  {/* Features */}
                  <div className="pt-4 border-t">
                    <p className="mb-3">Características incluidas:</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Available Plans */}
      <Card>
        <CardHeader>
          <CardTitle>Planes Disponibles para Upgrade</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { name: 'Internet 200MB', speed: '200 Mbps', price: 3200 },
              { name: 'Internet 500MB', speed: '500 Mbps', price: 4500 },
              { name: 'TV Premium', channels: '120+ canales', price: 2500 },
            ].map((plan, idx) => (
              <div key={idx} className="p-4 border rounded-lg hover:border-blue-500 transition-colors">
                <h3 className="mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-4">
                  {plan.speed || plan.channels}
                </p>
                <p className="text-2xl mb-4">${plan.price.toLocaleString()}/mes</p>
                <Button variant="outline" className="w-full">
                  Solicitar Cambio
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Technical Info */}
      <Card>
        <CardHeader>
          <CardTitle>Información Técnica</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="mb-4">Conexión Internet</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">IP Asignada:</span>
                  <span className="font-mono">192.168.1.100</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Velocidad Download:</span>
                  <span className="text-green-600">98 Mbps</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Velocidad Upload:</span>
                  <span className="text-green-600">95 Mbps</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Latencia:</span>
                  <span className="text-green-600">12 ms</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Estado:</span>
                  <Badge className="bg-green-100 text-green-700">Conectado</Badge>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-4">Uso de Datos</h3>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Este Mes:</span>
                  <span>245 GB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Mes Anterior:</span>
                  <span>198 GB</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Promedio Diario:</span>
                  <span>18 GB</span>
                </div>
                <div className="mt-4">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '35%' }} />
                  </div>
                  <p className="text-xs text-gray-500 mt-1">Sin límite de datos</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Help Section */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center flex-shrink-0">
              <Settings className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="mb-2">¿Necesitas ayuda con tus servicios?</h3>
              <p className="text-sm text-gray-600 mb-4">
                Nuestro equipo de soporte está disponible 24/7 para ayudarte con cualquier consulta técnica o comercial.
              </p>
              <div className="flex gap-3">
                <Button variant="outline" className="bg-white">
                  Soporte Técnico
                </Button>
                <Button variant="outline" className="bg-white">
                  Chat en Vivo
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
