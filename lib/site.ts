// Plain data with no images, safe to import from client components.

export const site = {
  name: "Serenity Homes",
  legalName: "Serenity Homes LLC",
  motto: "In God We Trust",
  tagline: "a peaceful home for your latter years",
  kind: "Senior Living / Family Homes",
  url: "https://www.serenityhomesus.org",
  email: "serenityhomes2021@gmail.com",
  mobile: { label: "Mobile", display: "586-994-8418", tel: "+15869948418" },
  office: { label: "Office", display: "586-453-8033", tel: "+15864538033" },
  hours: "Available 24 hours a day, 7 days a week",
  founded: 2021,
};

export const nav = [
  { href: "/our-homes", label: "Our homes" },
  { href: "/our-services", label: "Services" },
  { href: "/our-story", label: "Our story" },
  { href: "/contact", label: "Contact" },
];

export const homeNames = ["The Walnut Home", "The Emily Home", "The Sara Rose Home", "The Ruggero Home"] as const;
