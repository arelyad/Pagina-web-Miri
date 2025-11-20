import { CatalogItem, Testimonial } from './types';

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: 1,
    title: "Amigurumis Personalizados",
    description: "Tu personaje favorito, mascota o idea convertida en un muñeco tejido lleno de detalles.",
    category: "Amigurumis",
    image: "https://picsum.photos/800/800?random=10",
    priceStart: 350
  },
  {
    id: 2,
    title: "Kits para Bebé",
    description: "Zapatitos, sonajas y mantitas suaves. El regalo de bienvenida perfecto, tejido con algodón hipoalergénico.",
    category: "Bebés",
    image: "https://picsum.photos/800/800?random=15",
    priceStart: 450
  },
  {
    id: 3,
    title: "Llaveros & Accesorios",
    description: "Pequeños detalles para llevar contigo. Llaveros, colgantes para bolso y accesorios cute.",
    category: "Accesorios",
    image: "https://picsum.photos/800/800?random=12",
    priceStart: 80
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    text: "Pedí unos zapatitos para mi sobrina y son lo más tierno del mundo. La presentación es hermosa.",
    author: "Fernanda M."
  },
  {
    id: 2,
    text: "Me hicieron un amigurumi de mi perrito que falleció y capturaron su esencia totalmente. Gracias Punto M.",
    author: "Sofia R."
  },
  {
    id: 3,
    text: "Atención súper amable y el pedido llegó justo a tiempo para el cumpleaños. Súper recomendado.",
    author: "Andrea L."
  }
];

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/puntomcrochet/",
  whatsapp: "https://wa.me/5215555555555" // Placeholder - User should update this
};