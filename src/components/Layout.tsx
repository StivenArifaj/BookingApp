
import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Calendar, User, LogOut, Settings } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleNavigation = (path: string) => {
    navigate(path);
  };

  const getNavItems = () => {
    if (!user) return [];

    const baseItems = [
      { icon: Calendar, label: 'Dashboard', path: '/dashboard' },
      { icon: User, label: 'Profile', path: '/profile' },
    ];

    if (user.role === 'provider') {
      return [
        ...baseItems,
        { icon: Settings, label: 'Services', path: '/provider/services' },
        { icon: Calendar, label: 'Availability', path: '/provider/availability' },
        { icon: Calendar, label: 'Appointments', path: '/provider/appointments' },
      ];
    }

    if (user.role === 'client') {
      return [
        ...baseItems,
        { icon: Calendar, label: 'Book Appointment', path: '/book' },
        { icon: Calendar, label: 'My Appointments', path: '/appointments' },
      ];
    }

    return baseItems;
  };

  const navItems = getNavItems();

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h1 className="text-2xl font-bold text-primary">BookingApp</h1>
              <nav className="hidden md:flex items-center space-x-4">
                {navItems.map((item) => (
                  <Button
                    key={item.path}
                    variant={location.pathname === item.path ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleNavigation(item.path)}
                    className="flex items-center space-x-2"
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Button>
                ))}
              </nav>
            </div>

            <div className="flex items-center space-x-4">
              <span className="text-sm text-muted-foreground">
                Welcome, {user.name}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="flex items-center space-x-2"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {children}
      </main>
    </div>
  );
};

export default Layout;
