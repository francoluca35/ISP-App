import { useState } from 'react';
import { Login } from './components/Login';
import { AdminDashboard } from './components/AdminDashboard';
import { ClientPortal } from './components/ClientPortal';
import { Toaster } from './components/ui/sonner';

type UserRole = 'admin' | 'client' | null;

interface User {
  id: string;
  email: string;
  username: string;
  role: UserRole;
  clientCode?: string;
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (email: string, password: string) => {
    // Mock login - en producción esto se conectaría al backend
    if (email === 'admin@isp.com' && password === 'admin123') {
      setUser({
        id: '1',
        email: 'admin@isp.com',
        username: 'Administrador',
        role: 'admin',
      });
    } else {
      // Login como cliente
      setUser({
        id: '2',
        email: email,
        username: 'Juan Pérez',
        role: 'client',
        clientCode: 'CLI001',
      });
    }
  };

  const handleLogout = () => {
    setUser(null);
  };

  if (!user) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <>
      <Toaster />
      {user.role === 'admin' ? (
        <AdminDashboard user={user} onLogout={handleLogout} />
      ) : (
        <ClientPortal user={user} onLogout={handleLogout} />
      )}
    </>
  );
}

export default App;
