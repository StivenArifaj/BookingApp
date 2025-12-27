
import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Clock, Save } from 'lucide-react';
import { Availability } from '@/types';

const AvailabilityPage: React.FC = () => {
  const { toast } = useToast();
  const [availability, setAvailability] = useState<Availability[]>([
    { id: '1', dayOfWeek: 1, startTime: '09:00', endTime: '17:00', isActive: true },
    { id: '2', dayOfWeek: 2, startTime: '09:00', endTime: '17:00', isActive: true },
    { id: '3', dayOfWeek: 3, startTime: '09:00', endTime: '17:00', isActive: true },
    { id: '4', dayOfWeek: 4, startTime: '09:00', endTime: '17:00', isActive: true },
    { id: '5', dayOfWeek: 5, startTime: '09:00', endTime: '17:00', isActive: true },
    { id: '6', dayOfWeek: 6, startTime: '10:00', endTime: '16:00', isActive: false },
    { id: '7', dayOfWeek: 0, startTime: '10:00', endTime: '16:00', isActive: false },
  ]);

  const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const updateAvailability = (dayOfWeek: number, field: keyof Availability, value: any) => {
    setAvailability(prev => 
      prev.map(slot => 
        slot.dayOfWeek === dayOfWeek 
          ? { ...slot, [field]: value }
          : slot
      )
    );
  };

  const handleSave = () => {
    // In a real app, this would save to the backend
    toast({
      title: "Availability updated",
      description: "Your availability schedule has been saved.",
    });
  };

  const getAvailabilityForDay = (dayOfWeek: number) => {
    return availability.find(slot => slot.dayOfWeek === dayOfWeek) || {
      id: '',
      dayOfWeek,
      startTime: '09:00',
      endTime: '17:00',
      isActive: false
    };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Set Availability</h1>
          <p className="text-muted-foreground">
            Define when you're available to accept bookings
          </p>
        </div>
        <Button onClick={handleSave}>
          <Save className="h-4 w-4 mr-2" />
          Save Changes
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Clock className="h-5 w-5" />
            <span>Weekly Schedule</span>
          </CardTitle>
          <CardDescription>
            Set your working hours for each day of the week
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {dayNames.map((dayName, index) => {
            const daySlot = getAvailabilityForDay(index);
            return (
              <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center p-4 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={daySlot.isActive}
                    onCheckedChange={(checked) => updateAvailability(index, 'isActive', checked)}
                  />
                  <Label className="font-medium min-w-20">{dayName}</Label>
                </div>
                
                {daySlot.isActive && (
                  <>
                    <div className="space-y-2">
                      <Label htmlFor={`start-${index}`} className="text-sm">Start Time</Label>
                      <input
                        id={`start-${index}`}
                        type="time"
                        value={daySlot.startTime}
                        onChange={(e) => updateAvailability(index, 'startTime', e.target.value)}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor={`end-${index}`} className="text-sm">End Time</Label>
                      <input
                        id={`end-${index}`}
                        type="time"
                        value={daySlot.endTime}
                        onChange={(e) => updateAvailability(index, 'endTime', e.target.value)}
                        className="w-full p-2 border rounded-md"
                      />
                    </div>
                    
                    <div className="text-sm text-muted-foreground">
                      {daySlot.startTime} - {daySlot.endTime}
                    </div>
                  </>
                )}
                
                {!daySlot.isActive && (
                  <div className="col-span-3 text-muted-foreground">
                    Not available
                  </div>
                )}
              </div>
            );
          })}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Booking Settings</CardTitle>
          <CardDescription>
            Additional settings for your booking schedule
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="maxBookings">Maximum bookings per day</Label>
              <input
                id="maxBookings"
                type="number"
                defaultValue="10"
                min="1"
                max="50"
                className="w-full p-2 border rounded-md"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="advanceBooking">Advance booking (days)</Label>
              <input
                id="advanceBooking"
                type="number"
                defaultValue="30"
                min="1"
                max="365"
                className="w-full p-2 border rounded-md"
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="cancellationHours">Cancellation notice (hours)</Label>
              <input
                id="cancellationHours"
                type="number"
                defaultValue="24"
                min="1"
                max="168"
                className="w-full p-2 border rounded-md"
              />
            </div>
            
            <div className="flex items-center space-x-2">
              <Switch id="autoConfirm" defaultChecked />
              <Label htmlFor="autoConfirm">Auto-confirm bookings</Label>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            <Button 
              variant="outline"
              onClick={() => {
                // Set all weekdays to 9-5
                [1,2,3,4,5].forEach(day => {
                  updateAvailability(day, 'isActive', true);
                  updateAvailability(day, 'startTime', '09:00');
                  updateAvailability(day, 'endTime', '17:00');
                });
                toast({ title: "Applied", description: "Set weekdays 9AM-5PM" });
              }}
            >
              Weekdays 9AM-5PM
            </Button>
            <Button 
              variant="outline"
              onClick={() => {
                // Set weekend to 10-4
                [0,6].forEach(day => {
                  updateAvailability(day, 'isActive', true);
                  updateAvailability(day, 'startTime', '10:00');
                  updateAvailability(day, 'endTime', '16:00');
                });
                toast({ title: "Applied", description: "Set weekends 10AM-4PM" });
              }}
            >
              Weekends 10AM-4PM
            </Button>
            <Button 
              variant="outline"
              onClick={() => {
                // Clear all availability
                availability.forEach(slot => {
                  updateAvailability(slot.dayOfWeek, 'isActive', false);
                });
                toast({ title: "Cleared", description: "All availability cleared" });
              }}
            >
              Clear All
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AvailabilityPage;
