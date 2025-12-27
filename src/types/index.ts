
export interface User {
  id: string;
  email: string;
  name: string;
  role: 'provider' | 'client' | 'admin';
  phone?: string;
  avatar?: string;
  createdAt: string;
}

export interface Provider extends User {
  businessName: string;
  description?: string;
  address?: string;
  services: Service[];
  availability: Availability[];
  bookingSettings: BookingSettings;
}

export interface Service {
  id: string;
  name: string;
  description?: string;
  duration: number; // in minutes
  price: number;
  category?: string;
  isActive: boolean;
}

export interface Availability {
  id: string;
  dayOfWeek: number; // 0-6 (Sunday-Saturday)
  startTime: string; // HH:mm format
  endTime: string; // HH:mm format
  isActive: boolean;
}

export interface BookingSettings {
  maxBookingsPerDay: number;
  advanceBookingDays: number;
  requireDeposit: boolean;
  depositAmount?: number;
  cancellationHours: number;
  autoConfirm: boolean;
}

export interface Appointment {
  id: string;
  providerId: string;
  clientId: string;
  serviceId: string;
  date: string;
  startTime: string;
  endTime: string;
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed';
  notes?: string;
  paymentStatus: 'pending' | 'paid' | 'refunded';
  paymentAmount: number;
  reminderSent: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: string;
}
