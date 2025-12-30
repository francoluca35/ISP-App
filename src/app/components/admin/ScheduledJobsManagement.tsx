import { useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import { Switch } from '../ui/switch';
import { Clock, Play, Pause, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { scheduledJobsApi } from '../../../services/api';
import { schedulerService } from '../../../services/scheduler';
import type { ScheduledJob } from '../../../types';
import { toast } from 'sonner';

export function ScheduledJobsManagement() {
  const [jobs, setJobs] = useState<ScheduledJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [runningJob, setRunningJob] = useState<string | null>(null);

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    try {
      setLoading(true);
      const data = await scheduledJobsApi.getAll();
      setJobs(data);
    } catch (error) {
      toast.error('Error al cargar jobs programados');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleJob = async (job: ScheduledJob) => {
    try {
      const updated = await scheduledJobsApi.update(job.id, { isActive: !job.isActive });
      setJobs(jobs.map(j => j.id === job.id ? updated : j));
      
      if (updated.isActive) {
        schedulerService.startJob(updated);
        toast.success(`Job "${getJobTypeName(job.type)}" activado`);
      } else {
        schedulerService.stopJob(job.id);
        toast.success(`Job "${getJobTypeName(job.type)}" desactivado`);
      }
    } catch (error) {
      toast.error('Error al actualizar job');
      console.error(error);
    }
  };

  const handleRunJob = async (job: ScheduledJob) => {
    setRunningJob(job.id);
    try {
      const result = await schedulerService.runJobManually(job.id);
      if (result.success) {
        toast.success(`Job ejecutado: ${result.message}`);
      } else {
        toast.error(`Error: ${result.message}`);
      }
      await loadJobs();
    } catch (error) {
      toast.error('Error al ejecutar job');
      console.error(error);
    } finally {
      setRunningJob(null);
    }
  };

  const getJobTypeName = (type: ScheduledJob['type']) => {
    const names = {
      billing: 'Facturación Automática',
      suspension: 'Cortes Automáticos',
      reminder: 'Recordatorios',
      traffic_reset: 'Reset de Tráfico',
    };
    return names[type];
  };

  const getJobTypeDescription = (type: ScheduledJob['type']) => {
    const descriptions = {
      billing: 'Genera facturas automáticamente el primer día de cada mes',
      suspension: 'Suspende servicios de clientes con facturas vencidas',
      reminder: 'Envía recordatorios de pago a clientes',
      traffic_reset: 'Resetea el contador de tráfico mensual',
    };
    return descriptions[type];
  };

  const getJobTypeIcon = (type: ScheduledJob['type']) => {
    switch (type) {
      case 'billing':
        return '💰';
      case 'suspension':
        return '⛔';
      case 'reminder':
        return '📧';
      case 'traffic_reset':
        return '🔄';
      default:
        return '⚙️';
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'Nunca';
    return new Date(dateString).toLocaleString('es-AR');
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
          <div className="flex items-center gap-2">
            <Clock className="w-5 h-5" />
            <div>
              <CardTitle>Jobs Programados</CardTitle>
              <CardDescription>
                Gestiona las tareas automáticas del sistema
              </CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tipo</TableHead>
                  <TableHead>Descripción</TableHead>
                  <TableHead>Programación</TableHead>
                  <TableHead>Última Ejecución</TableHead>
                  <TableHead>Próxima Ejecución</TableHead>
                  <TableHead>Estado</TableHead>
                  <TableHead className="text-right">Acciones</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {jobs.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                      No hay jobs configurados
                    </TableCell>
                  </TableRow>
                ) : (
                  jobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{getJobTypeIcon(job.type)}</span>
                          <span className="font-medium">{getJobTypeName(job.type)}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <p className="text-sm text-gray-600 max-w-md">
                          {getJobTypeDescription(job.type)}
                        </p>
                      </TableCell>
                      <TableCell>
                        <code className="px-2 py-1 bg-gray-100 rounded text-sm">
                          {job.schedule}
                        </code>
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {formatDate(job.lastRun)}
                      </TableCell>
                      <TableCell className="text-sm text-gray-500">
                        {formatDate(job.nextRun)}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Switch
                            checked={job.isActive}
                            onCheckedChange={() => handleToggleJob(job)}
                          />
                          {job.isActive ? (
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Activo
                            </Badge>
                          ) : (
                            <Badge className="bg-gray-100 text-gray-700">
                              <AlertCircle className="w-3 h-3 mr-1" />
                              Inactivo
                            </Badge>
                          )}
                        </div>
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleRunJob(job)}
                          disabled={runningJob === job.id}
                        >
                          {runningJob === job.id ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <Play className="w-4 h-4 mr-1" />
                              Ejecutar
                            </>
                          )}
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Facturación Automática</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Este job genera facturas automáticamente para todos los clientes activos el primer día de cada mes.
            </p>
            <ul className="text-sm space-y-2 text-gray-600">
              <li>• Ejecuta el día 1 de cada mes a las 00:00</li>
              <li>• Genera facturas para todos los clientes activos</li>
              <li>• Calcula el monto según los servicios activos</li>
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Cortes Automáticos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 mb-4">
              Suspende automáticamente los servicios de clientes con facturas vencidas.
            </p>
            <ul className="text-sm space-y-2 text-gray-600">
              <li>• Ejecuta diariamente a las 09:00</li>
              <li>• Suspende servicios después de 7 días de vencimiento</li>
              <li>• Actualiza el estado en el router (PPPoE)</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

