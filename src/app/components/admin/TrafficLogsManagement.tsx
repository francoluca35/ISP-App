import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Activity, Download, Upload, Loader2 } from 'lucide-react';
import { trafficLogsApi, clientsApi } from '../../../services/api';
import type { TrafficLog, Client } from '../../../types';
import { toast } from 'sonner';

export function TrafficLogsManagement() {
  const [logs, setLogs] = useState<TrafficLog[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string>('all');
  const [days, setDays] = useState<number>(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClients();
  }, []);

  useEffect(() => {
    if (selectedClientId !== 'all') {
      loadTrafficLogs(selectedClientId);
    } else {
      setLogs([]);
    }
  }, [selectedClientId, days]);

  const loadClients = async () => {
    try {
      const data = await clientsApi.getAll();
      setClients(data);
      if (data.length > 0 && selectedClientId === 'all') {
        setSelectedClientId(data[0].id);
      }
    } catch (error) {
      toast.error('Error al cargar clientes');
      console.error(error);
    }
  };

  const loadTrafficLogs = async (clientId: string) => {
    try {
      setLoading(true);
      // Generar datos mock para demo
      const mockLogs: TrafficLog[] = generateMockLogs(clientId, days);
      setLogs(mockLogs);
    } catch (error) {
      toast.error('Error al cargar logs de tráfico');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  // Generar logs mock para demo
  const generateMockLogs = (clientId: string, daysCount: number): TrafficLog[] => {
    const logs: TrafficLog[] = [];
    const now = new Date();
    
    for (let i = daysCount - 1; i >= 0; i--) {
      const date = new Date(now);
      date.setDate(date.getDate() - i);
      
      const download = Math.floor(Math.random() * 50000000000) + 10000000000; // 10-50 GB
      const upload = Math.floor(Math.random() * 10000000000) + 5000000000; // 5-15 GB
      
      logs.push({
        id: String(Date.now() + i),
        clientId,
        serviceId: '1',
        date: date.toISOString(),
        download,
        upload,
        total: download + upload,
        ipAddress: `192.168.1.${Math.floor(Math.random() * 255)}`,
      });
    }
    
    return logs;
  };

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('es-AR', {
      month: 'short',
      day: 'numeric',
    });
  };

  const chartData = logs.map(log => ({
    date: formatDate(log.date),
    download: log.download / (1024 * 1024 * 1024), // Convert to GB
    upload: log.upload / (1024 * 1024 * 1024), // Convert to GB
    total: log.total / (1024 * 1024 * 1024), // Convert to GB
  }));

  const totalDownload = logs.reduce((sum, log) => sum + log.download, 0);
  const totalUpload = logs.reduce((sum, log) => sum + log.upload, 0);
  const totalTraffic = totalDownload + totalUpload;

  const selectedClient = clients.find(c => c.id === selectedClientId);

  if (loading && logs.length === 0) {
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
              <CardTitle>Historial de Tráfico</CardTitle>
              <CardDescription>
                Monitorea el uso de ancho de banda de los clientes
              </CardDescription>
            </div>
            <div className="flex gap-4">
              <Select value={selectedClientId} onValueChange={setSelectedClientId}>
                <SelectTrigger className="w-[200px]">
                  <SelectValue placeholder="Seleccionar cliente" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todos los clientes</SelectItem>
                  {clients.map(client => (
                    <SelectItem key={client.id} value={client.id}>
                      {client.name} ({client.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={String(days)} onValueChange={(v) => setDays(Number(v))}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7">Últimos 7 días</SelectItem>
                  <SelectItem value="30">Últimos 30 días</SelectItem>
                  <SelectItem value="90">Últimos 90 días</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {selectedClientId === 'all' ? (
            <div className="text-center py-12 text-gray-500">
              Selecciona un cliente para ver su historial de tráfico
            </div>
          ) : (
            <>
              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Descarga Total</p>
                        <p className="text-2xl font-bold text-blue-600">{formatBytes(totalDownload)}</p>
                      </div>
                      <Download className="w-8 h-8 text-blue-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Subida Total</p>
                        <p className="text-2xl font-bold text-green-600">{formatBytes(totalUpload)}</p>
                      </div>
                      <Upload className="w-8 h-8 text-green-600" />
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Tráfico Total</p>
                        <p className="text-2xl font-bold text-purple-600">{formatBytes(totalTraffic)}</p>
                      </div>
                      <Activity className="w-8 h-8 text-purple-600" />
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Chart */}
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">
                    Gráfica de Tráfico - {selectedClient?.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <AreaChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis label={{ value: 'GB', angle: -90, position: 'insideLeft' }} />
                      <Tooltip formatter={(value: number) => `${value.toFixed(2)} GB`} />
                      <Legend />
                      <Area 
                        type="monotone" 
                        dataKey="download" 
                        stackId="1"
                        stroke="#3b82f6" 
                        fill="#3b82f6" 
                        name="Descarga"
                      />
                      <Area 
                        type="monotone" 
                        dataKey="upload" 
                        stackId="2"
                        stroke="#10b981" 
                        fill="#10b981" 
                        name="Subida"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Logs Table */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Logs Diarios</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Fecha</TableHead>
                          <TableHead>Descarga</TableHead>
                          <TableHead>Subida</TableHead>
                          <TableHead>Total</TableHead>
                          <TableHead>IP Address</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {logs.slice(-10).reverse().map((log) => (
                          <TableRow key={log.id}>
                            <TableCell className="font-medium">
                              {new Date(log.date).toLocaleDateString('es-AR')}
                            </TableCell>
                            <TableCell className="text-blue-600">
                              {formatBytes(log.download)}
                            </TableCell>
                            <TableCell className="text-green-600">
                              {formatBytes(log.upload)}
                            </TableCell>
                            <TableCell className="font-medium">
                              {formatBytes(log.total)}
                            </TableCell>
                            <TableCell>
                              <code className="text-sm">{log.ipAddress}</code>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

