
import React, { useEffect, useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Users, DollarSign } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { mockDataService } from '@/services/mockData';
import { Appointment } from '@/types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      try {
        const data = await mockDataService.getAppointmentsByUserId(user.id, user.role as 'client' | 'provider');
        setAppointments(data);
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  if (!user) {
    return <div>Please log in to access the dashboard.</div>;
  }

  // Calculate client stats
  const upcomingAppointments = appointments.filter(a =>
    new Date(a.date) >= new Date() && a.status !== 'cancelled'
  ).length;

  const completedSessions = appointments.filter(a => a.status === 'completed').length;

  // Unique providers count
  const uniqueProviders = new Set(appointments.map(a => a.providerId)).size;

  const totalSpending = appointments
    .filter(a => a.status !== 'cancelled') // Assuming confirmed/completed are paid or to be paid
    .reduce((sum, a) => sum + (a.paymentAmount || 0), 0);

  const getClientStats = () => [
    { title: 'Upcoming Appointments', value: upcomingAppointments.toString(), icon: Calendar, color: 'text-blue-600' },
    { title: 'Completed Sessions', value: completedSessions.toString(), icon: Clock, color: 'text-green-600' },
    { title: 'My Providers', value: uniqueProviders.toString(), icon: Users, color: 'text-purple-600' },
    { title: 'Total Spending', value: `$${totalSpending}`, icon: DollarSign, color: 'text-orange-600' },
  ];

  // Provider stats (keep mock logic for now or simple derivation if we had provider appointments)
  const getProviderStats = () => [
    { title: 'Today\'s Appointments', value: '0', icon: Calendar, color: 'text-blue-600' },
    { title: 'This Week\'s Revenue', value: '$0', icon: DollarSign, color: 'text-green-600' },
    { title: 'Total Clients', value: '0', icon: Users, color: 'text-purple-600' },
    { title: 'Avg. Session Time', value: '0 min', icon: Clock, color: 'text-orange-600' },
  ];

  const stats = user.role === 'provider' ? getProviderStats() : getClientStats();

  const getQuickActions = () => {
    if (user.role === 'provider') {
      return [
        { label: 'View Today\'s Schedule', action: () => navigate('/provider/appointments') },
        { label: 'Manage Services', action: () => navigate('/provider/services') },
        { label: 'Set Availability', action: () => navigate('/provider/availability') },
      ];
    }

    return [
      { label: 'Book New Appointment', action: () => navigate('/book') },
      { label: 'View My Appointments', action: () => navigate('/appointments') },
      { label: 'Update Profile', action: () => navigate('/profile') },
    ];
  };

  const quickActions = getQuickActions();

  if (loading) return <div className="p-8">Loading dashboard...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">
            Welcome back, {user.name}!
          </h1>
          <p className="text-muted-foreground">
            {user.role === 'provider'
              ? 'Here\'s an overview of your business today.'
              : 'Here\'s an overview of your bookings.'}
          </p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>
              Common tasks to help you get started
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {quickActions.map((action, index) => (
              <Button
                key={index}
                variant="outline"
                className="w-full justify-start"
                onClick={action.action}
              >
                {action.label}
              </Button>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>
              Your latest appointments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments.slice(0, 3).map((apt) => (
                <div key={apt.id} className="flex items-center space-x-4">
                  <div className={`w-2 h-2 rounded-full ${apt.status === 'confirmed' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">
                      {/* Ideally we'd look up service name here too, but for speed just showing date */}
                      Appointment on {new Date(apt.date).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {apt.status}
                    </p>
                  </div>
                </div>
              ))}
              {appointments.length === 0 && <p className="text-sm text-muted-foreground">No recent activity.</p>}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
