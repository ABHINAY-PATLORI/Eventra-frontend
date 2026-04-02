export interface EventItem {
  id: number | string;
  title?: string;
  name?: string;
  description?: string;
  date?: string;
  time?: string;
  venue?: string;
  location?: string;
  capacity?: number;
  attendees?: number;
  status?: string;
}

export interface VenueItem {
  id: number | string;
  name?: string;
  location?: string;
  city?: string;
  capacity?: number;
  status?: string;
  description?: string;
}

export interface BudgetItem {
  id: number | string;
  category?: string;
  title?: string;
  allocated?: number;
  amount?: number;
  spent?: number;
  remaining?: number;
  status?: string;
}

export interface BookingItem {
  id: number | string;
  attendeeName?: string;
  customerName?: string;
  eventName?: string;
  eventTitle?: string;
  venueName?: string;
  seatCount?: number;
  quantity?: number;
  status?: string;
  createdAt?: string;
}
