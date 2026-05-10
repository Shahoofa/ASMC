import { CLINIC } from "@/lib/clinic";

export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: CLINIC.name,
  image: CLINIC.logo,
  url: CLINIC.url,
  telephone: CLINIC.telPrimary,
  email: CLINIC.email,
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: CLINIC.address.street,
    addressLocality: CLINIC.address.locality,
    addressRegion: CLINIC.address.region,
    addressCountry: CLINIC.address.country,
  },
  geo: { "@type": "GeoCoordinates", latitude: 24.2177, longitude: 55.7755 },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"], opens: "09:00", closes: "14:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday","Sunday","Monday","Tuesday","Wednesday","Thursday"], opens: "17:00", closes: "21:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Friday", opens: "15:00", closes: "21:00" },
  ],
  areaServed: "Al Ain, Abu Dhabi, UAE",
};
