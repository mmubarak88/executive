import type { BookingIntent, ContactDetails } from "@/types";

export const bookingIntents: BookingIntent[] = [
  { label: "Work for the day", description: "Day access to the business lounge and quiet floors." },
  { label: "Private office", description: "A fitted office held under your company's name." },
  { label: "Executive suite", description: "A senior address with an attached private lounge." },
  { label: "Meeting room", description: "By the hour, for two to twelve people." },
  { label: "Boardroom", description: "For the meetings that decide things." },
  { label: "Host an event", description: "Presentations, receptions and gatherings." },
  { label: "Training space", description: "Convertible rooms for workshops and sessions." },
  { label: "Arrange a tour", description: "See the building before you decide anything." },
  { label: "Membership enquiry", description: "Ongoing access across the building." },
  { label: "Business partnership", description: "Brokers, introducers and referral partners." },
];

export const contactDetails: ContactDetails = {
  address: "TODO — street address",
  area: "New Cairo",
  city: "Cairo, Egypt",
  phone: "TODO — phone number",
  email: "TODO — email address",
  hours: "Sunday — Thursday, 9:00 — 19:00",
};
