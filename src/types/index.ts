export interface AuthUser {
  id: string;
  name: string;
  email: string;
  image: string | null;
}

export const CATEGORIES = [
  "Photo Studio",
  "Film Stage",
  "Podcast Lounge",
  "Music Suite",
  "Art Workshop",
] as const;
export type Category = (typeof CATEGORIES)[number];

export type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Cancelled";

export interface Studio {
  _id: string;
  title: string;
  category: Category;
  hourlyRate: number;
  securityDeposit: number;
  maxCapacity: number;
  location: string;
  images: string[];
  amenities: string[];
  description: string;
  hostId: string;
  hostName: string;
  hostEmail?: string;
  hostImage: string | null;
  averageRating: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Booking {
  _id: string;
  studioId: string;
  studioTitle: string;
  studioImage: string | null;
  studioLocation: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  hostId: string;
  bookingDate: string;
  startTime: string;
  endTime: string;
  hours: number;
  hourlyRateSnapshot: number;
  securityDepositSnapshot: number;
  totalCost: number;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  cancelledAt: string | null;
}

export interface Review {
  _id: string;
  studioId: string;
  userId: string;
  userName: string;
  userImage: string | null;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface PageMeta {
  total: number;
  page: number;
  limit: number;
  pages: number;
}
