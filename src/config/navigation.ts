export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Treatments", href: "/treatments/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Contact", href: "/contact/" },
];

export const footerNav: NavItem[] = [
  { label: "About the clinic", href: "/about/" },
  { label: "Our doctor", href: "/our-doctor/" },
  { label: "Treatments", href: "/treatments/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Patient reviews", href: "/patient-reviews/" },
  { label: "Contact", href: "/contact/" },
  { label: "Book an appointment", href: "/book-appointment/" },
  { label: "Privacy policy", href: "/privacy-policy/" },
];
