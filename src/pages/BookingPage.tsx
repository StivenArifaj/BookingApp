
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import BookingCalendar from '@/components/calendar/BookingCalendar';
import { Service, Provider } from '@/types';
import { useToast } from '@/hooks/use-toast';
import { Clock, DollarSign, MapPin, Star, User } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { mockDataService } from '@/services/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const BookingPage: React.FC = () => {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedProvider, setSelectedProvider] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [selectedService, setSelectedService] = useState<string>('');
  const [notes, setNotes] = useState('');

  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [fetchedProviders, fetchedServices] = await Promise.all([
          mockDataService.getProviders(),
          mockDataService.getServices()
        ]);
        setProviders(fetchedProviders);
        setServices(fetchedServices);
      } catch (error) {
        console.error("Failed to fetch booking data", error);
        toast({
          title: "Error",
          description: "Failed to load booking options. Please try again.",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [toast]);

  const selectedProviderData = providers.find(p => p.id === selectedProvider);
  const selectedServiceData = services.find(s => s.id === selectedService);

  const handleBooking = async () => {
    if (!selectedProvider || !selectedDate || !selectedTime || !selectedService || !user) {
      toast({
        title: "Missing information",
        description: "Please select a provider, service, date, and time.",
        variant: "destructive",
      });
      return;
    }

    try {
      await mockDataService.createAppointment({
        providerId: selectedProvider,
        clientId: user.id,
        serviceId: selectedService,
        date: selectedDate.toISOString(),
        startTime: selectedTime,
        endTime: calculateEndTime(selectedTime, selectedServiceData?.duration || 60),
        status: 'confirmed',
        notes: notes,
        paymentStatus: 'pending',
        paymentAmount: selectedServiceData?.price || 0,
        reminderSent: false,
      });

      toast({
        title: "Booking confirmed!",
        description: `Your appointment has been scheduled for ${selectedDate.toDateString()} at ${selectedTime}.`,
      });

      // Redirect to appointments page
      navigate('/appointments');

    } catch (error) {
      toast({
        title: "Booking Failed",
        description: "Something went wrong creating your appointment.",
        variant: "destructive",
      });
    }
  };

  const calculateEndTime = (startTime: string, durationMinutes: number): string => {
    // Basic implementation for demo purposes
    // In a real app, use date-fns or similar for proper time manipulation
    // Assuming HH:MM format
    const [hours, minutes] = startTime.split(':').map(Number);
    const date = new Date();
    date.setHours(hours, minutes);
    date.setMinutes(date.getMinutes() + durationMinutes);
    return `${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  // Group services by category
  const servicesByCategory = services.reduce((acc, service) => {
    const category = service.category || 'Other';
    if (!acc[category]) acc[category] = [];
    acc[category].push(service);
    return acc;
  }, {} as Record<string, Service[]>);

  if (loading) {
    return <div className="flex justify-center p-8">Loading booking options...</div>;
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Book an Appointment</h1>
        <p className="text-muted-foreground">
          Choose your preferred provider, service, date, and time
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
          {/* Provider Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Provider</CardTitle>
              <CardDescription>Choose your preferred service provider</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {providers.map((provider) => (
                  <Card
                    key={provider.id}
                    className={`cursor-pointer border-2 transition-colors ${selectedProvider === provider.id
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:border-primary/50'
                      }`}
                    onClick={() => setSelectedProvider(provider.id)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{provider.businessName}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            {provider.description}
                          </p>
                          <div className="flex items-center space-x-4 text-sm">
                            <div className="flex items-center">
                              <MapPin className="h-4 w-4 mr-1" />
                              {provider.address || "Location varies"}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                          <span className="font-medium">4.8</span>
                          <span className="text-muted-foreground">(120)</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Service Selection */}
          <Card>
            <CardHeader>
              <CardTitle>Select Service</CardTitle>
              <CardDescription>Choose the service you'd like to book</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {Object.entries(servicesByCategory).map(([category, services]) => (
                  <div key={category}>
                    <h4 className="font-medium mb-3 text-sm text-muted-foreground uppercase tracking-wide">
                      {category}
                    </h4>
                    <div className="grid gap-3 md:grid-cols-2">
                      {services.map((service) => (
                        <Card
                          key={service.id}
                          className={`cursor-pointer border-2 transition-colors ${selectedService === service.id
                              ? 'border-primary bg-primary/5'
                              : 'border-border hover:border-primary/50'
                            }`}
                          onClick={() => setSelectedService(service.id)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start justify-between mb-2">
                              <h3 className="font-semibold">{service.name}</h3>
                              <Badge variant="outline">${service.price}</Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">
                              {service.description}
                            </p>
                            <div className="flex items-center justify-between text-sm">
                              <div className="flex items-center">
                                <Clock className="h-4 w-4 mr-1" />
                                {service.duration} min
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                      {services.length === 0 && <p className="text-sm text-muted-foreground">No services in this category.</p>}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Calendar */}
          {selectedProvider && selectedService && (
            <BookingCalendar
              selectedDate={selectedDate}
              onDateSelect={setSelectedDate}
              timeSlots={[]} // In future this could be filtered by availability
              onTimeSelect={setSelectedTime}
              selectedTime={selectedTime}
            />
          )}
        </div>

        {/* Booking Summary */}
        <div>
          <Card className="sticky top-4">
            <CardHeader>
              <CardTitle>Booking Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedProviderData && (
                <div className="p-3 bg-muted rounded-lg">
                  <h4 className="font-semibold">{selectedProviderData.businessName}</h4>
                  <div className="flex items-center space-x-1 text-sm">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span>4.8</span>
                  </div>
                </div>
              )}

              {selectedServiceData && (
                <div className="p-3 bg-muted rounded-lg">
                  <h4 className="font-semibold">{selectedServiceData.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {selectedServiceData.duration} minutes • ${selectedServiceData.price}
                  </p>
                </div>
              )}

              {selectedDate && (
                <div className="p-3 bg-muted rounded-lg">
                  <h4 className="font-semibold">Date</h4>
                  <p className="text-sm">{selectedDate.toDateString()}</p>
                </div>
              )}

              {selectedTime && (
                <div className="p-3 bg-muted rounded-lg">
                  <h4 className="font-semibold">Time</h4>
                  <p className="text-sm">{selectedTime}</p>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="notes">Special Notes (Optional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Any special requests or notes..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              {selectedServiceData && (
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center text-lg font-semibold">
                    <span>Total:</span>
                    <span>${selectedServiceData.price}</span>
                  </div>
                </div>
              )}

              <Button
                onClick={handleBooking}
                className="w-full"
                disabled={!selectedProvider || !selectedDate || !selectedTime || !selectedService}
              >
                Book Appointment
                {selectedServiceData && (
                  <span className="ml-2">${selectedServiceData.price}</span>
                )}
              </Button>

              {(!selectedProvider || !selectedService) && (
                <p className="text-sm text-muted-foreground text-center">
                  Please select a provider and service to continue
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
