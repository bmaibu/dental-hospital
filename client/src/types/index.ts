export interface Doctor {
  _id: string;
  name: string;
  qualification: string;
  specialization: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  photo: string;
  bio: string;
  timings: string;
  consultationFee: number;
  isAvailable: boolean;
  services: string[];
}

export interface Service {
  _id: string;
  title: string;
  slug: string;
  iconName: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
  priceRange: string;
  durationMinutes: number;
  category: string;
}

export interface Appointment {
  _id: string;
  appointmentId: string;
  patientName: string;
  patientPhone: string;
  patientEmail?: string;
  serviceId: string;
  serviceName: string;
  doctorId: string;
  doctorName: string;
  date: string;
  timeSlot: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';
  notes?: string;
  createdAt: string | Date;
}

export interface Testimonial {
  _id: string;
  name: string;
  location: string;
  rating: number;
  comment: string;
  treatment: string;
  date: string;
  status: 'Approved' | 'Pending' | 'Rejected';
  source?: string;
}

export interface SuccessStory {
  _id: string;
  title: string;
  category: string;
  patientAge: number;
  beforeImage: string;
  afterImage: string;
  story: string;
  duration: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  category: string;
  author: string;
  readTime: string;
  publishedAt: string;
  isPublished: boolean;
  image: string;
  summary: string;
  content: string;
}

export interface GalleryItem {
  _id: string;
  title: string;
  category: string;
  imageUrl: string;
  description: string;
}

export interface HospitalSetting {
  hospitalName: string;
  tagline: string;
  rating: number;
  reviewsCount: number;
  phone: string;
  emergencyPhone: string;
  email: string;
  address: string;
  googleMapsEmbedUrl: string;
  workingHours: string;
  emergencyBannerText: string;
  emergencyBannerActive: boolean;
  socialLinks: {
    facebook: string;
    instagram: string;
    google: string;
    whatsapp: string;
  };
}

export interface User {
  id: string;
  _id?: string;
  name: string;
  email: string;
  role: 'admin' | 'staff';
  phone?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
}
