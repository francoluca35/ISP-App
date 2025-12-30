import { useState } from 'react';
import { Button } from './ui/button';
import { 
  Users, 
  Wifi, 
  FileText, 
  MessageSquare, 
  DollarSign, 
  LayoutDashboard,
  LogOut,
  Menu,
  X,
  Server,
  Clock,
  Activity
} from 'lucide-react';
import { DashboardOverview } from './admin/DashboardOverview';
import { ClientsManagement } from './admin/ClientsManagement';
import { ServicesManagement } from './admin/ServicesManagement';
import { InvoicesManagement } from './admin/InvoicesManagement';
import { TicketsManagement } from './admin/TicketsManagement';
import { PaymentsManagement } from './admin/PaymentsManagement';
import { RouterManagement } from './admin/RouterManagement';
import { ScheduledJobsManagement } from './admin/ScheduledJobsManagement';
import { TrafficLogsManagement } from './admin/TrafficLogsManagement';

interface User {
  id: string;
  email: string;
  username: string;
  role: string;
}

interface AdminDashboardProps {
  user: User;
  onLogout: () => void;
}

type View = 'overview' | 'clients' | 'services' | 'invoices' | 'tickets' | 'payments' | 'routers' | 'jobs' | 'traffic';

export function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'overview' as View, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'clients' as View, label: 'Clientes', icon: Users },
    { id: 'services' as View, label: 'Servicios', icon: Wifi },
    { id: 'invoices' as View, label: 'Facturas', icon: FileText },
    { id: 'tickets' as View, label: 'Soporte', icon: MessageSquare },
    { id: 'payments' as View, label: 'Pagos', icon: DollarSign },
    { id: 'routers' as View, label: 'Routers', icon: Server },
    { id: 'jobs' as View, label: 'Jobs Programados', icon: Clock },
    { id: 'traffic' as View, label: 'Tráfico', icon: Activity },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <aside 
        className={`${
          sidebarOpen ? 'w-64' : 'w-0'
        } bg-gray-900 text-white transition-all duration-300 overflow-hidden`}
      >
        <div className="p-6">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <Wifi className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl">ISP Manager</h2>
              <p className="text-xs text-gray-400">Panel Admin</p>
            </div>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    currentView === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setSidebarOpen(!sidebarOpen)}
              >
                {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
              <h1 className="text-2xl">
                {menuItems.find(item => item.id === currentView)?.label}
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm">{user.username}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <Button variant="outline" size="sm" onClick={onLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {currentView === 'overview' && <DashboardOverview />}
          {currentView === 'clients' && <ClientsManagement />}
          {currentView === 'services' && <ServicesManagement />}
          {currentView === 'invoices' && <InvoicesManagement />}
          {currentView === 'tickets' && <TicketsManagement />}
          {currentView === 'payments' && <PaymentsManagement />}
          {currentView === 'routers' && <RouterManagement />}
          {currentView === 'jobs' && <ScheduledJobsManagement />}
          {currentView === 'traffic' && <TrafficLogsManagement />}
        </main>
      </div>
    </div>
  );
}
