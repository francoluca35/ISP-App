import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Users, Wifi, DollarSign, AlertCircle } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const revenueData = [
  { month: 'Ene', revenue: 45000 },
  { month: 'Feb', revenue: 52000 },
  { month: 'Mar', revenue: 48000 },
  { month: 'Abr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
];

const serviceData = [
  { name: 'Internet 100MB', value: 45, color: '#3b82f6' },
  { name: 'Internet 200MB', value: 30, color: '#8b5cf6' },
  { name: 'Internet 500MB', value: 15, color: '#ec4899' },
  { name: 'TV + Internet', value: 10, color: '#f59e0b' },
];

const ticketData = [
  { day: 'Lun', tickets: 12 },
  { day: 'Mar', tickets: 19 },
  { day: 'Mié', tickets: 8 },
  { day: 'Jue', tickets: 15 },
  { day: 'Vie', tickets: 22 },
  { day: 'Sáb', tickets: 5 },
  { day: 'Dom', tickets: 3 },
];

export function DashboardOverview() {
  const stats = [
    {
      title: 'Clientes Activos',
      value: '1,234',
      change: '+12%',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Servicios Activos',
      value: '1,456',
      change: '+8%',
      icon: Wifi,
      color: 'bg-green-500',
    },
    {
      title: 'Ingresos del Mes',
      value: '$67,000',
      change: '+23%',
      icon: DollarSign,
      color: 'bg-purple-500',
    },
    {
      title: 'Tickets Abiertos',
      value: '23',
      change: '-5%',
      icon: AlertCircle,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.title}</p>
                    <p className="text-3xl mt-2">{stat.value}</p>
                    <p className={`text-sm mt-2 ${
                      stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change} vs mes anterior
                    </p>
                  </div>
                  <div className={`${stat.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Ingresos Mensuales</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#3b82f6" 
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Services Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribución de Servicios</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={serviceData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {serviceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Tickets Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Tickets de Soporte (Última Semana)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={ticketData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="day" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="tickets" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Últimos Clientes Registrados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: 'María González', email: 'maria@email.com', date: '13 Dic 2024' },
                { name: 'Carlos Rodríguez', email: 'carlos@email.com', date: '12 Dic 2024' },
                { name: 'Ana Martínez', email: 'ana@email.com', date: '11 Dic 2024' },
                { name: 'Luis Fernández', email: 'luis@email.com', date: '10 Dic 2024' },
              ].map((client, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p>{client.name}</p>
                    <p className="text-sm text-gray-500">{client.email}</p>
                  </div>
                  <p className="text-sm text-gray-500">{client.date}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Facturas Pendientes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { client: 'Juan Pérez', amount: '$2,500', dueDate: '15 Dic 2024', status: 'pending' },
                { client: 'Laura Silva', amount: '$3,200', dueDate: '16 Dic 2024', status: 'pending' },
                { client: 'Roberto López', amount: '$1,800', dueDate: '18 Dic 2024', status: 'overdue' },
                { client: 'Carmen Torres', amount: '$2,900', dueDate: '20 Dic 2024', status: 'pending' },
              ].map((invoice, index) => (
                <div key={index} className="flex items-center justify-between py-2 border-b last:border-0">
                  <div>
                    <p>{invoice.client}</p>
                    <p className="text-sm text-gray-500">Vence: {invoice.dueDate}</p>
                  </div>
                  <div className="text-right">
                    <p>{invoice.amount}</p>
                    <span className={`text-xs px-2 py-1 rounded-full ${
                      invoice.status === 'overdue' 
                        ? 'bg-red-100 text-red-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {invoice.status === 'overdue' ? 'Vencida' : 'Pendiente'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
