import type { Space } from "@/types";

export const spaces: Space[] = [
  {
    slug: "private-offices",
    name: "Private Offices",
    description:
      "Fully fitted offices for teams of two to twenty, held under your name and ready when you are.",
    href: "/spaces/private-offices",
    placeholder: "Private office interior, morning light across a desk",
  },
  {
    slug: "executive-suites",
    name: "Executive Suites",
    description:
      "A senior address for a principal or small leadership team, with a private lounge attached.",
    href: "/spaces/executive-suites",
    placeholder: "Executive suite with seating area and city view",
  },
  {
    slug: "meeting-rooms",
    name: "Meeting Rooms & Boardrooms",
    description:
      "Rooms built for the conversations that decide things, from a quiet two-seat table to a twenty-seat board.",
    href: "/spaces/meeting-rooms",
    placeholder: "Boardroom table set for a morning meeting",
  },
  {
    slug: "events-training",
    name: "Events & Training Spaces",
    description:
      "Convertible rooms for presentations, training and gatherings of up to one hundred and fifty.",
    href: "/spaces/events-training",
    placeholder: "Event space mid-setup, chairs being arranged",
  },
  {
    slug: "business-lounge",
    name: "Business Lounge",
    description:
      "The room between meetings. Coffee, quiet corners, and the kind of encounter you can't schedule.",
    href: "/spaces",
    placeholder: "Lounge seating with two people mid-conversation",
  },
];
