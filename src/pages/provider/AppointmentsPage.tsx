
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, User, Phone, Mail, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Appointment } from '@/types';

const AppointmentsPage: React.FC = () => {
  const { toast } = useToast();
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: '1',
      providerId: '1',
      clientId: '2',
      serviceId: '1',
      date: '2024-06-15',
      startTime: '10:00',
      endTime: '11:00',
      status: 'confirmed',
      notes: 'First time client',
      paymentStatus: 'paid',
      paymentAmount: 50,
      reminderSent: true,
      createdAt: '2024-06-14T10:00:00Z',
      updatedAt: '2024-06-14T10:00:00Z',
    },
    {
      id: '2',
      providerId: '1',
      clientId: '3',
      serviceId: '2',
      date: '2024-06-15',
      startTime: '14:00',
      endTime: '16:00',
      status: 'pending',
      notes: 'Color consultation needed',
      paymentStatus: 'pending',
      paymentAmount: 120,
      reminderSent: false,
      createdAt: '2024-06-14T11:00:00Z',
      updatedAt: '2024-06-14T11:00:00Z',
    },
    {
      id: '3',
      providerId: '1',
      clientId: '4',
      serviceId: '1',
      date: '2024-06-16',
      startTime: '09:00',
      endTime: '10:00',
      status: 'confirmed',
      notes: '',
      paymentStatus: 'paid',
      paymentAmount: 50,
      reminderSent: false,
      createdAt: '2024-06-14T12:00:00Z',
      updatedAt: '2024-06-14T12:00:00Z',
    },
  ]);

  // Mock client data
  const mockClients = {
    '2': { name: 'Sarah Johnson', phone: '(555) 123-4567', email: 'sarah@example.com' },
    '3': { name: 'Mike Chen', phone: '(555) 234-5678', email: 'mike@example.com' },
    '4': { name: 'Emma Davis', phone: '(555) 345-6789', email: 'emma@example.com' },
  };

  const mockServices = {
    '1': { name: 'Haircut', duration: 60 },
    '2': { name: 'Hair Color', duration: 120 },
  };

  const updateAppointmentStatus = (appointmentId: string, newStatus: Appointment['status']) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, status: newStatus, updatedAt: new Date().toISOString() }
          : apt
      )
    );
    
    toast({
      title: "Appointment updated",
      description: `Appointment ${newStatus}`,
    });
  };

  const sendReminder = (appointmentId: string) => {
    setAppointments(prev => 
      prev.map(apt => 
        apt.id === appointmentId 
          ? { ...apt, reminderSent: true }
          : apt
      )
    );
    
    toast({
      title: "Reminder sent",
      description: "Client has been notified",
    });
  };

  const getStatusIcon = (status: Appointment['status']) => {
    switch (status) {
      case 'confirmed': return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending': return <AlertCircle className="h-4 w-4 text-yellow-600" />;
      case 'cancelled': return <XCircle className="h-4 w-4 text-red-600" />;
      case 'completed': return <CheckCircle className="h-4 w-4 text-blue-600" />;
      default: return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: Appointment['status']) => {
    switch (status) {
      case 'confirmed': return 'default';
      case 'pending': return 'secondary';
      case 'cancelled': return 'destructive';
      case 'completed': return 'outline';
      default: return 'secondary';
    }
  };

  const filterAppointments = (filter: string) => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    
    switch (filter) {
      case 'today':
        return appointments.filter(apt => apt.date === today);
      case 'upcoming':
        return appointments.filter(apt => apt.date >= today && apt.status !== 'cancelled');
      case 'pending':
        return appointments.filter(apt => apt.status === 'pending');
      case 'all':
      default:
        return appointments;
    }
  };

  const AppointmentCard = ({ appointment }: { appointment: Appointment }) => {
    const client = mockClients[appointment.clientId as keyof typeof mockClients];
    const service = mockServices[appointment.serviceId as keyof typeof mockServices];
    
    return (
      <Card>
        <CardContent className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-2">
                {getStatusIcon(appointment.status)}
                <Badge variant={getStatusColor(appointment.status)}>
                  {appointment.status}
                </Badge>
              </div>
            </div>
            <div className="text-sm text-muted-foreground">
              {new Date(appointment.date).toLocaleDateString()}
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center space-x-2">
              <User className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{client?.name}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{appointment.startTime} - {appointment.endTime}</span>
              <span className="text-muted-foreground">({service?.name})</span>
            </div>
            
            {client?.phone && (
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{client.phone}</span>
              </div>
            )}
            
            {client?.email && (
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{client.email}</span>
              </div>
            )}
            
            {appointment.notes && (
              <div className="p-2 bg-muted rounded text-sm">
                <strong>Notes:</strong> {appointment.notes}
              </div>
            )}
            
            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2 text-sm">
                <span>Payment: ${appointment.paymentAmount}</span>
                <Badge variant={appointment.paymentStatus === 'paid' ? 'default' : 'secondary'}>
                  {appointment.paymentStatus}
                </Badge>
              </div>
              
              <div className="flex space-x-2">
                {appointment.status === 'pending' && (
                  <>
                    <Button
                      size="sm"
                      onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                    >
                      Confirm
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                    >
                      Cancel
                    </Button>
                  </>
                )}
                
                {appointment.status === 'confirmed' && !appointment.reminderSent && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => sendReminder(appointment.id)}
                  >
                    Send Reminder
                  </Button>
                )}
                
                {appointment.status === 'confirmed' && new Date(appointment.date) <= new Date() && (
                  <Button
                    size="sm"
                    onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                  >
                    Mark Complete
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Appointments</h1>
        <p className="text-muted-foreground">
          Manage your upcoming and past appointments
        </p>
      </div>

      <Tabs defaultValue="today" className="space-y-4">
        <TabsList>
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="pending">Pending</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
        
        <TabsContent value="today" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('today').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
            {filterAppointments('today').length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No appointments today</h3>
                  <p className="text-muted-foreground">Enjoy your free day!</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('upcoming').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="pending" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('pending').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
            {filterAppointments('pending').length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">All caught up!</h3>
                  <p className="text-muted-foreground">No pending appointments to review.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="all" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('all').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default AppointmentsPage;
