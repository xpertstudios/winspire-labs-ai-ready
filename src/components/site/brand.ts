import portrait from "@/assets/portrait-crop.png";
import heroVisual from "@/assets/hero-visual.jpg";
import { site } from "@/config/site";

export const brand = {
  name: site.name,
  /** Full chrome wordmark on its original near-black field. */
  logoOnDark: "/brand/logo-dark.png",
  logoOnLight: "/brand/logo-transparent.png",
  /** Tightly cropped chrome wordmark on near-black — use on dark surfaces. */
  mark: "/brand/logo-symbol.png",
  /** Cut-out wordmark for very low-opacity decorative overlays. */
  markGhost: "/brand/logo-symbol.svg",
  socialPreview: "/brand/social-preview.png",
  /** Studio portrait. */
  portrait,
  /** Abstract editorial hero artwork. */
  heroVisual,
  email: site.email,
  phone: site.phone,
  phoneHref: site.phoneHref,
  whatsapp: site.whatsapp,
  whatsappHref: site.whatsappHref,
  whatsappUrl: site.whatsappUrl,
  github: site.github,
};
