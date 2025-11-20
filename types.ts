export interface CatalogItem {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
  priceStart?: number;
}

export interface Testimonial {
  id: number;
  text: string;
  author: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export enum GiftOccasion {
  BIRTHDAY = "Cumpleaños",
  BABY_SHOWER = "Baby Shower",
  ANNIVERSARY = "Aniversario",
  SELF_LOVE = "Regalo personal",
  DECORATION = "Decoración Hogar"
}