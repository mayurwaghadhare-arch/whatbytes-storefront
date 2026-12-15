export interface Product {
  id: string;
  title: string;
  price: number;
  category: "Electronics" | "Apparel" | "Accessories" | "Home";
  brand: string;
  rating: number;
  image: string;
  description: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Wireless Headphones",
    price: 149.99,
    category: "Electronics",
    brand: "SoundPulse",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80",
    description: "Wireless headphones with noise cancellation and long battery life.",
  },
  {
    id: "2",
    title: "Mechanical Keyboard",
    price: 119.0,
    category: "Electronics",
    brand: "KeyCraft",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80",
    description: "Compact mechanical keyboard for fast and smooth typing.",
  },
  {
    id: "3",
    title: "Cotton T-Shirt",
    price: 29.5,
    category: "Apparel",
    brand: "UrbanThread",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800&q=80",
    description: "Soft everyday cotton t-shirt with a clean fit.",
  },
  {
    id: "4",
    title: "Commuter Backpack",
    price: 79.0,
    category: "Accessories",
    brand: "TrailForm",
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    description: "Durable backpack with laptop space and daily pockets.",
  },
  {
    id: "5",
    title: "Coffee Dripper Set",
    price: 54.0,
    category: "Home",
    brand: "BrewLab",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=800&q=80",
    description: "Ceramic pour-over set for home coffee brewing.",
  },
  {
    id: "6",
    title: "Everyday Sunglasses",
    price: 64.99,
    category: "Accessories",
    brand: "Solstice",
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=800&q=80",
    description: "Lightweight sunglasses with UV protection.",
  },
];
