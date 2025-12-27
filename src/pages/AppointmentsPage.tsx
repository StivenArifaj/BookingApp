
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Calendar, Clock, MapPin, Phone, Mail, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { Appointment, Provider, Service } from '@/types';
import { useNavigate } from 'react-router-dom';
import { mockDataService } from '@/services/mockData';
import { useAuth } from '@/contexts/AuthContext';

const AppointmentsPage: React.FC = () => {
  const { toast } = useToast();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [providers, setProviders] = useState<Provider[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;

      try {
        const [fetchedAppointments, fetchedProviders, fetchedServices] = await Promise.all([
          mockDataService.getAppointmentsByUserId(user.id, user.role as 'client' | 'provider'),
          mockDataService.getProviders(),
          mockDataService.getServices()
        ]);

        setAppointments(fetchedAppointments);
        setProviders(fetchedProviders);
        setServices(fetchedServices);
      } catch (error) {
        console.error("Failed to load appointments", error);
        toast({
          title: "Error",
          description: "Could not load your appointments.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user, toast]);

  const cancelAppointment = (appointmentId: string) => {
    // In a real app we'd call the backend
    // For now we just update local state and re-fetch would be better but simple update is fine
    setAppointments(prev =>
      prev.map(apt =>
        apt.id === appointmentId
          ? { ...apt, status: 'cancelled' as const, updatedAt: new Date().toISOString() }
          : apt
      )
    );

    toast({
      title: "Appointment cancelled",
      description: "Your appointment has been cancelled successfully.",
    });
  };

  const rescheduleAppointment = (appointmentId: string) => {
    toast({
      title: "Reschedule",
      description: "Rescheduling feature would open here.",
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

    switch (filter) {
      case 'upcoming':
        return appointments.filter(apt => apt.date >= today && apt.status !== 'cancelled' && apt.status !== 'completed');
      case 'past':
        return appointments.filter(apt => apt.date < today || apt.status === 'completed');
      case 'cancelled':
        return appointments.filter(apt => apt.status === 'cancelled');
      case 'all':
      default:
        return appointments;
    }
  };

  const AppointmentCard = ({ appointment }: { appointment: Appointment }) => {
    const provider = providers.find(p => p.id === appointment.providerId);
    const service = services.find(s => s.id === appointment.serviceId);
    const canCancel = appointment.status === 'confirmed' || appointment.status === 'pending';
    const canReschedule = appointment.status === 'confirmed';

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
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{service?.name || "Unknown Service"}</span>
              <span className="text-muted-foreground">at {provider?.businessName || provider?.name || "Unknown Provider"}</span>
            </div>

            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{appointment.startTime} - {appointment.endTime}</span>
              <span className="text-muted-foreground">({service?.duration} minutes)</span>
            </div>

            {provider?.address && (
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm">{provider.address}</span>
              </div>
            )}

            {appointment.notes && (
              <div className="p-2 bg-muted rounded text-sm">
                <strong>Your notes:</strong> {appointment.notes}
              </div>
            )}

            <div className="flex items-center justify-between pt-2">
              <div className="flex items-center space-x-2 text-sm">
                <span>Total: ${appointment.paymentAmount}</span>
                <Badge variant={appointment.paymentStatus === 'paid' ? 'default' : 'secondary'}>
                  {appointment.paymentStatus}
                </Badge>
              </div>

              <div className="flex space-x-2">
                {canReschedule && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => rescheduleAppointment(appointment.id)}
                  >
                    Reschedule
                  </Button>
                )}

                {canCancel && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => cancelAppointment(appointment.id)}
                  >
                    Cancel
                  </Button>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  };

  if (loading) {
    return <div className="p-8 text-center">Loading appointments...</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">My Appointments</h1>
          <p className="text-muted-foreground">
            View and manage your booked appointments
          </p>
        </div>
        <Button onClick={() => navigate('/book')}>
          Book New Appointment
        </Button>
      </div>

      <Tabs defaultValue="upcoming" className="space-y-4">
        <TabsList>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="past">Past</TabsTrigger>
          <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>

        <TabsContent value="upcoming" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('upcoming').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
            {filterAppointments('upcoming').length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-2">No upcoming appointments</h3>
                  <p className="text-muted-foreground mb-4">Book your next appointment to get started!</p>
                  <Button onClick={() => navigate('/book')}>
                    Book Appointment
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="past" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('past').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
            {filterAppointments('past').length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <h3 className="text-lg font-semibold mb-2">No past appointments</h3>
                  <p className="text-muted-foreground">Your appointment history will appear here.</p>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>

        <TabsContent value="cancelled" className="space-y-4">
          <div className="grid gap-4">
            {filterAppointments('cancelled').map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
            {filterAppointments('cancelled').length === 0 && (
              <Card>
                <CardContent className="text-center py-12">
                  <h3 className="text-lg font-semibold mb-2">No cancelled appointments</h3>
                  <p className="text-muted-foreground">Cancelled appointments will appear here.</p>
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
