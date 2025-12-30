import { useState } from 'react';
import { Button } from './ui/button';
import { 
  Wifi, 
  FileText, 
  MessageSquare, 
  User,
  LogOut,
  Menu,
  X,
  Home
} from 'lucide-react';
import { ClientOverview } from './client/ClientOverview';
import { ClientServices } from './client/ClientServices';
import { ClientInvoices } from './client/ClientInvoices';
import { ClientSupport } from './client/ClientSupport';
import { ClientProfile } from './client/ClientProfile';

interface User {
  id: string;
  email: string;
  username: string;
  role: string;
  clientCode?: string;
}

interface ClientPortalProps {
  user: User;
  onLogout: () => void;
}

type View = 'overview' | 'services' | 'invoices' | 'support' | 'profile';

export function ClientPortal({ user, onLogout }: ClientPortalProps) {
  const [currentView, setCurrentView] = useState<View>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'overview' as View, label: 'Inicio', icon: Home },
    { id: 'services' as View, label: 'Mis Servicios', icon: Wifi },
    { id: 'invoices' as View, label: 'Facturas', icon: FileText },
    { id: 'support' as View, label: 'Soporte', icon: MessageSquare },
    { id: 'profile' as View, label: 'Mi Perfil', icon: User },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile Header */}
      <header className="lg:hidden bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <Wifi className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg">Portal Cliente</h1>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </Button>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside 
          className={`${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 transition-transform duration-300`}
        >
          <div className="p-6">
            <div className="hidden lg:flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Wifi className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl">ISP Manager</h2>
                <p className="text-xs text-gray-500">Portal Cliente</p>
              </div>
            </div>

            {/* User Info */}
            <div className="mb-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-gray-600">Bienvenido</p>
              <p>{user.username}</p>
              {user.clientCode && (
                <p className="text-sm text-gray-500 mt-1">
                  Código: {user.clientCode}
                </p>
              )}
            </div>

            <nav className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentView(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      currentView === item.id
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={onLogout}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>
          </div>
        </aside>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div 
            className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
            {currentView === 'overview' && <ClientOverview user={user} />}
            {currentView === 'services' && <ClientServices />}
            {currentView === 'invoices' && <ClientInvoices />}
            {currentView === 'support' && <ClientSupport user={user} />}
            {currentView === 'profile' && <ClientProfile user={user} />}
          </div>
        </main>
      </div>
    </div>
  );
}
