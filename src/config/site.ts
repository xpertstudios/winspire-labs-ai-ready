export const site = {
  name: "Winspire Labs",
  url: "https://winspirelabs.com",
  title: "Winspire Labs | Software Development, AI & Digital Innovation",
  description:
    "Winspire Labs builds websites, mobile apps, SaaS platforms, AI agents and automation for businesses and startups, and develops digital products of its own.",
  email: "winspirelabs@gmail.com",
  phone: "+1 302 586 6665",
  phoneHref: "+13025866665",
  whatsapp: "0915 303 0271",
  whatsappHref: "+2349153030271",
  whatsappUrl:
    "https://wa.me/2349153030271?text=Hello%20Winspire%20Labs%2C%20I%27d%20like%20to%20discuss%20a%20project.",
} as const;

export function absoluteSiteUrl(path = "/") {
  return new URL(path, `${site.url}/`).href;
}

export const socialPreviewUrl = absoluteSiteUrl("/brand/social-preview.png");

export const organizationStructuredData = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: absoluteSiteUrl("/"),
  description:
    "A technology studio that develops software for clients and builds innovative digital products.",
  email: site.email,
  telephone: site.phone,
  contactPoint: [
    {
      "@type": "ContactPoint",
      contactType: "project enquiries",
      telephone: site.phone,
      email: site.email,
      availableLanguage: "English",
    },
  ],
  areaServed: "Worldwide",
  knowsAbout: [
    "Software development",
    "Website development",
    "Mobile app development",
    "SaaS platforms",
    "AI agents",
    "Business automation",
  ],
} as const;

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: absoluteSiteUrl("/"),
  description: site.description,
  publisher: { "@id": `${site.url}/#organization` },
  inLanguage: "en",
} as const;
