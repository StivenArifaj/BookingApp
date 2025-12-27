
import React, { useState } from 'react';
import { Calendar } from '@/components/ui/calendar';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { TimeSlot } from '@/types';
import { format, addDays, isToday, isTomorrow } from 'date-fns';

interface BookingCalendarProps {
  selectedDate: Date | undefined;
  onDateSelect: (date: Date | undefined) => void;
  timeSlots: TimeSlot[];
  onTimeSelect: (time: string) => void;
  selectedTime?: string;
}

const BookingCalendar: React.FC<BookingCalendarProps> = ({
  selectedDate,
  onDateSelect,
  timeSlots,
  onTimeSelect,
  selectedTime,
}) => {
  const getDateLabel = (date: Date) => {
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    return format(date, 'EEEE, MMM d');
  };

  const generateMockTimeSlots = (): TimeSlot[] => {
    const slots: TimeSlot[] = [];
    for (let hour = 9; hour < 17; hour++) {
      for (let minute = 0; minute < 60; minute += 30) {
        const time = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
        slots.push({
          time,
          available: Math.random() > 0.3, // 70% chance of being available
        });
      }
    }
    return slots;
  };

  const displayTimeSlots = timeSlots.length > 0 ? timeSlots : generateMockTimeSlots();

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Select Date</CardTitle>
          <CardDescription>Choose a date for your appointment</CardDescription>
        </CardHeader>
        <CardContent>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={onDateSelect}
            disabled={(date) => date < new Date() || date > addDays(new Date(), 30)}
            className="rounded-md border"
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Available Times</CardTitle>
          <CardDescription>
            {selectedDate ? getDateLabel(selectedDate) : 'Please select a date first'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {selectedDate ? (
            <div className="grid grid-cols-3 gap-2 max-h-80 overflow-y-auto">
              {displayTimeSlots.map((slot) => (
                <Button
                  key={slot.time}
                  variant={selectedTime === slot.time ? "default" : "outline"}
                  size="sm"
                  disabled={!slot.available}
                  onClick={() => onTimeSelect(slot.time)}
                  className="relative"
                >
                  {slot.time}
                  {!slot.available && (
                    <Badge
                      variant="destructive"
                      className="absolute -top-1 -right-1 px-1 py-0 text-xs"
                    >
                      X
                    </Badge>
                  )}
                </Button>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              Select a date to view available time slots
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BookingCalendar;
