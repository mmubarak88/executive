export interface NavLink {
  label: string;
  href: string;
}

export interface Space {
  slug: string;
  name: string;
  description: string;
  href: string;
  placeholder: string;
}

export interface Service {
  name: string;
  description: string;
}

export interface EventEntry {
  label: string;
  description: string;
  placeholder: string;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  isPlaceholder?: boolean;
}

export interface BookingIntent {
  label: string;
  description: string;
}

export interface ContactDetails {
  address: string;
  area: string;
  city: string;
  phone: string;
  email: string;
  hours: string;
}
