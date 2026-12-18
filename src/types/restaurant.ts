export type SocialLinks = {
  facebook?: string;
  instagram?: string;
  tiktok?: string;
  youtube?: string;
};

export type OpeningHour = {
  day: string;
  open: string;
  close: string;
  isClosed: boolean;
};

export type Restaurant = {
  id: string;
  name: string;
  slug: string;

  tagline?: string;
  description?: string;

  logo?: string;
  coverImage?: string;

  phone?: string;
  whatsapp?: string;
  email?: string;

  address?: string;
  city?: string;
  country?: string;

  latitude?: number;
  longitude?: number;

  googleMapsUrl?: string;

  openingHours?: OpeningHour[];

  socialLinks?: SocialLinks;

  isActive?: boolean;
};
