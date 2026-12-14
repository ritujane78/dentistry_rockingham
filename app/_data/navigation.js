
export const navigation = [
  {
    label: "Our care",
    href: "#care",
    children: [
      {
        label: "Preventive care",
        description: "Keep your smile healthy",
        href: "#care",
        children: [
          { label: "Dental exams", href: "#care" },
          { label: "Professional cleanings", href: "#care" },
          { label: "Digital X-rays", href: "#care" },
          { label: "Fluoride treatments", href: "#care" },
          { label: "Dental sealants", href: "#care" },
        ],
      },
      {
        label: "Restorative dentistry",
        description: "Restore your smile",
        href: "#care",
        children: [
          { label: "Tooth-colored fillings", href: "#care" },
          { label: "Dental crowns", href: "#care" },
          { label: "Bridges", href: "#care" },
          { label: "Root canal therapy", href: "#care" },
          { label: "Dentures", href: "#care" },
        ],
      },
      {
        label: "Cosmetic dentistry",
        description: "Feel confident in your smile",
        href: "#care",
        children: [
          { label: "Teeth whitening", href: "#care" },
          { label: "Porcelain veneers", href: "#care" },
          { label: "Dental bonding", href: "#care" },
          { label: "Smile makeovers", href: "#care" },
        ],
      },
    ],
  },
  {
    label: "Our team",
    href: "#about",
    children: [
      { label: "Meet our dentists", href: "#about" },
      { label: "Our dental team", href: "#about" },
      { label: "Our office", href: "#about" },
    ],
  },
  {
    label: "Our approach",
    href: "#approach",
    children: [
      { label: "Patient-centered care", href: "#approach" },
      { label: "Your first visit", href: "#contact" },
      { label: "Comfort & technology", href: "#approach" },
      { label: "Frequently asked questions", href: "#contact" },
    ],
  },
  {
    label: "Visit us",
    href: "#contact",
    children: [
      { label: "Contact information", href: "#contact" },
      { label: "Location & directions", href: "#contact" },
      { label: "Request an appointment", href: "#contact" },
    ],
  },
];
