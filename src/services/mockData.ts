import { Appointment, Provider, Service, User } from '@/types';

const STORAGE_KEYS = {
  PROVIDERS: 'qbc_providers',
  SERVICES: 'qbc_services',
  APPOINTMENTS: 'qbc_appointments',
  USERS: 'qbc_users',
};

// Initial Mock Data
const MOCK_SERVICES: Service[] = [
  { id: '1', name: 'Haircut', description: 'Professional haircut and styling', duration: 60, price: 50, isActive: true, category: 'Hair' },
  { id: '2', name: 'Hair Color', description: 'Full hair coloring service', duration: 120, price: 120, isActive: true, category: 'Hair' },
  { id: '3', name: 'Manicure', description: 'Professional nail care', duration: 45, price: 35, isActive: true, category: 'Nails' },
  { id: '4', name: 'Facial Treatment', description: 'Relaxing facial treatment', duration: 90, price: 80, isActive: true, category: 'Skincare' },
  { id: '5', name: 'Massage', description: 'Deep tissue massage therapy', duration: 60, price: 90, isActive: true, category: 'Wellness' },
  { id: '6', name: 'Eyebrow Shaping', description: 'Professional eyebrow shaping and tinting', duration: 30, price: 25, isActive: true, category: 'Beauty' },
];

const MOCK_PROVIDERS: any[] = [ // Using any temporarily as Provider type is strict on User check but we want simple objects
  {
    id: '1',
    name: "Bella's Beauty Salon",
    email: 'bella@example.com',
    role: 'provider',
    businessName: "Bella's Beauty Salon",
    description: 'Premium hair and beauty services',
    address: '123 Main St, City, ST 12345',
    rating: 4.8,
    totalReviews: 127,
    createdAt: new Date().toISOString(),
    services: MOCK_SERVICES.slice(0, 3), // Hair and nails
    availability: [],
    bookingSettings: {
        maxBookingsPerDay: 8,
        advanceBookingDays: 30,
        requireDeposit: false,
        cancellationHours: 24,
        autoConfirm: true
    }
  },
  {
    id: '2',
    name: 'Elite Spa & Wellness',
    email: 'elite@example.com',
    role: 'provider',
    businessName: 'Elite Spa & Wellness',
    description: 'Luxury spa and wellness treatments',
    address: '456 Oak Ave, City, ST 12345',
    rating: 4.9,
    totalReviews: 89,
    createdAt: new Date().toISOString(),
    services: MOCK_SERVICES.slice(3, 6), // Spa and wellness
    availability: [],
    bookingSettings: {
        maxBookingsPerDay: 5,
        advanceBookingDays: 60,
        requireDeposit: true,
        depositAmount: 20,
        cancellationHours: 48,
        autoConfirm: false
    }
  },
];

// Helper to simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Generic Storage Helpers
const getStorage = <T>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  if (!stored) {
    localStorage.setItem(key, JSON.stringify(defaultValue));
    return defaultValue;
  }
  return JSON.parse(stored);
};

const setStorage = <T>(key: string, value: T) => {
  localStorage.setItem(key, JSON.stringify(value));
};

export const mockDataService = {
  getProviders: async (): Promise<Provider[]> => {
    await delay(500);
    return getStorage<Provider[]>(STORAGE_KEYS.PROVIDERS, MOCK_PROVIDERS);
  },

  getServices: async (): Promise<Service[]> => {
    await delay(300);
    return getStorage<Service[]>(STORAGE_KEYS.SERVICES, MOCK_SERVICES);
  },

  getAppointments: async (): Promise<Appointment[]> => {
    await delay(400);
    return getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, []);
  },
  
  // Specific getters
  getProviderById: async (id: string): Promise<Provider | undefined> => {
     await delay(200);
     const providers = getStorage<Provider[]>(STORAGE_KEYS.PROVIDERS, MOCK_PROVIDERS);
     return providers.find(p => p.id === id);
  },

  getServiceById: async (id: string): Promise<Service | undefined> => {
      await delay(200);
      const services = getStorage<Service[]>(STORAGE_KEYS.SERVICES, MOCK_SERVICES);
      return services.find(s => s.id === id);
  },

  createAppointment: async (appointment: Omit<Appointment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Appointment> => {
    await delay(800);
    const appointments = getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, []);
    
    const newAppointment: Appointment = {
      ...appointment,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      status: 'confirmed', // Auto confirm for demo
      paymentStatus: 'pending',
      paymentAmount: appointment.paymentAmount || 0,
      reminderSent: false,
    };

    const updatedAppointments = [...appointments, newAppointment];
    setStorage(STORAGE_KEYS.APPOINTMENTS, updatedAppointments);
    
    return newAppointment;
  },

  getAppointmentsByUserId: async (userId: string, role: 'client' | 'provider'): Promise<Appointment[]> => {
      await delay(400);
      const appointments = getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, []);
      if (role === 'client') {
          return appointments.filter(a => a.clientId === userId);
      } else {
          return appointments.filter(a => a.providerId === userId);
      }
  },
  
  getAppointmentsByProviderId: async (providerId: string): Promise<Appointment[]> => {
      await delay(400);
      const appointments = getStorage<Appointment[]>(STORAGE_KEYS.APPOINTMENTS, []);
      return appointments.filter(a => a.providerId === providerId);
  }
};
