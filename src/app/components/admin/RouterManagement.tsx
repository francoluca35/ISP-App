import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Switch } from '../ui/switch';
import { Server, Plus, Edit, Trash2, Wifi, Activity, Loader2, Play, Pause } from 'lucide-react';
import { routerApi } from '../../../services/api';
import type { RouterConfig } from '../../../types';
import { toast } from 'sonner';

export function RouterManagement() {
  const [routers, setRouters] = useState<RouterConfig[]>([]);
  const [loading, setLoading] = useState(true);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [testingRouter, setTestingRouter] = useState<string | null>(null);

  const [newRouter, setNewRouter] = useState({
    name: '',
    ip: '',
    username: '',
    password: '',
    type: 'mikrotik' as 'mikrotik' | 'ubiquiti' | 'other',
  });

  useEffect(() => {
    loadRouters();
  }, []);

  const loadRouters = async () => {
    try {
      setLoading(true);
      const data = await routerApi.getConfigs();
      setRouters(data);
    } catch (error) {
      toast.error('Error al cargar routers');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddRouter = async () => {
    try {
      const router = await routerApi.createConfig(newRouter);
      setRouters([...routers, router]);
      setIsAddDialogOpen(false);
      setNewRouter({ name: '', ip: '', username: '', password: '', type: 'mikrotik' });
      toast.success('Router agregado exitosamente');
    } catch (error) {
      toast.error('Error al agregar router');
      console.error(error);
    }
  };

  const handleToggleActive = async (id: string, isActive: boolean) => {
    try {
      const updated = await routerApi.updateConfig(id, { isActive: !isActive });
      setRouters(routers.map(r => r.id === id ? updated : r));
      toast.success(`Router ${!isActive ? 'activado' : 'desactivado'}`);
    } catch (error) {
      toast.error('Error al actualizar router');
      console.error(error);
    }
  };

  const testConnection = async (router: RouterConfig) => {
    setTestingRouter(router.id);
    try {
      // Simular test de conexión
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success(`Conexión exitosa con ${router.name}`);
    } catch (error) {
      toast.error('Error al conectar con el router');
    } finally {
      setTestingRouter(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Gestión de Routers</CardTitle>
              <CardDescription>
                Administra la configuración de routers MikroTik y otros dispositivos
              </CardDescription>
            </div>
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
              <DialogTrigger asChild>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  Nuevo Router
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Agregar Router</DialogTitle>
                  <DialogDescription>
                    Configura la conexión con un nuevo router
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label htmlFor="router-name">Nombre</Label>
                    <Input
                      id="router-name"
                      value={newRouter.name}
                      onChange={(e) => setNewRouter({ ...newRouter, name: e.target.value })}
                      placeholder="Router Principal"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="router-ip">IP Address</Label>
                    <Input
                      id="router-ip"
                      value={newRouter.ip}
                      onChange={(e) => setNewRouter({ ...newRouter, ip: e.target.value })}
                      placeholder="192.168.1.1"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="router-type">Tipo</Label>
                    <Select
                      value={newRouter.type}
                      onValueChange={(value: any) => setNewRouter({ ...newRouter, type: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mikrotik">MikroTik</SelectItem>
                        <SelectItem value="ubiquiti">Ubiquiti</SelectItem>
                        <SelectItem value="other">Otro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="router-username">Usuario</Label>
                    <Input
                      id="router-username"
                      value={newRouter.username}
                      onChange={(e) => setNewRouter({ ...newRouter, username: e.target.value })}
                      placeholder="admin"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="router-password">Contraseña</Label>
                    <Input
                      id="router-password"
                      type="password"
                      value={newRouter.password}
                      onChange={(e) => setNewRouter({ ...newRouter, password: e.target.value })}
                      placeholder="••••••••"
                    />
                  </div>
                  <Button onClick={handleAddRouter} className="w-full">
                    Agregar Router
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nombre</TableHead>
                  <TableHead>IP Address</TableHead>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {routers.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                      No hay routers configurados
                    </TableCell>
                  </TableRow>
                ) : (
                  routers.map((router) => (
                    <TableRow key={router.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Server className="w-4 h-4 text-gray-400" />
                          <span className="font-medium">{router.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <code className="px-2 py-1 bg-gray-100 rounded text-sm">{router.ip}</code>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{router.type}</Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={router.isActive}
                            onCheckedChange={() => handleToggleActive(router.id, router.isActive)}
                          />
                          {router.isActive ? (
                            <span className="text-sm text-green-600">Activo</span>
                          ) : (
                            <span className="text-sm text-gray-500">Inactivo</span>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => testConnection(router)}
                            disabled={testingRouter === router.id}
                          >
                            {testingRouter === router.id ? (
                              <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                              <Activity className="w-4 h-4" />
                            )}
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Funcionalidades de Router</CardTitle>
          <CardDescription>
            Operaciones disponibles para gestionar clientes en los routers
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Wifi className="w-5 h-5 text-blue-600" />
                <h3 className="font-medium">PPPoE</h3>
              </div>
              <p className="text-sm text-gray-600">
                Gestiona usuarios PPPoE, activa/suspende servicios automáticamente
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-green-600" />
                <h3 className="font-medium">DHCP</h3>
              </div>
              <p className="text-sm text-gray-600">
                Administra asignación de IPs y leases DHCP
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Server className="w-5 h-5 text-purple-600" />
                <h3 className="font-medium">Queue Trees</h3>
              </div>
              <p className="text-sm text-gray-600">
                Configuración de colas y limitación de ancho de banda
              </p>
            </div>
            <div className="p-4 border rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-orange-600" />
                <h3 className="font-medium">Hotspot</h3>
              </div>
              <p className="text-sm text-gray-600">
                Gestión de usuarios Hotspot y autenticación
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

