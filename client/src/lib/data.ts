import heroImage from '@assets/generated_images/sheliana_fashion_store_hero_banner.png';
import bagImage from '@assets/generated_images/leather_handbag_product_shot.png';
import dressImage from '@assets/generated_images/floral_summer_dress_product_shot.png';
import beltImage from '@assets/generated_images/leather_belt_product_shot.png';
import sunglassesImage from '@assets/generated_images/aviator_sunglasses_product_shot.png';
import shoesImage from '@assets/generated_images/canvas_sneakers_product_shot.png';
import capImage from '@assets/generated_images/baseball_cap_product_shot.png';

export const PAYBILL_NUMBER = "247247";
export const PAYBILL_ACCOUNT = "100100100";

export type Category = "Bags" | "Dresses" | "Shoes" | "Belts" | "Caps" | "Sunglasses";
export type Gender = "MEN" | "WOMEN" | "BOYS" | "GIRLS" | "UNISEX";
export type AgeGroup = "ADULT" | "KIDS";
export type StockStatus = "IN_STOCK" | "OUT_OF_STOCK" | "LOW_STOCK";

export interface ProductImage {
  id: number;
  url: string;
  alt: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  category: Category;
  description: string;
  images: ProductImage[];
  forGender: Gender;
  forAgeGroup: AgeGroup;
  isNew: boolean;
  isBest: boolean;
  stockStatus: StockStatus;
  createdAt: string; // ISO date string
}

// Helper to generate multiple images for demo
const generateImages = (baseImage: string, name: string): ProductImage[] => [
  { id: 1, url: baseImage, alt: `${name} - Front View` },
  { id: 2, url: baseImage, alt: `${name} - Side View` },
  { id: 3, url: baseImage, alt: `${name} - Detail View` },
];

export const products: Product[] = [
  {
    id: 1,
    name: "Sienna Leather Tote",
    price: 8500,
    category: "Bags",
    description: "Handcrafted from premium full-grain leather, the Sienna Tote is the perfect blend of style and functionality. Features a spacious interior with a dedicated laptop compartment.",
    images: generateImages(bagImage, "Sienna Leather Tote"),
    forGender: "WOMEN",
    forAgeGroup: "ADULT",
    isNew: true,
    isBest: true,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-28T10:00:00Z",
  },
  {
    id: 2,
    name: "Floral Breeze Summer Dress",
    price: 4200,
    category: "Dresses",
    description: "Embrace the warmth with our Floral Breeze Dress. Made from breathable linen blend fabric, perfect for garden parties or casual outings.",
    images: generateImages(dressImage, "Floral Breeze Summer Dress"),
    forGender: "WOMEN",
    forAgeGroup: "ADULT",
    isNew: true,
    isBest: false,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-29T10:00:00Z",
  },
  {
    id: 3,
    name: "Urban Canvas Sneakers",
    price: 3800,
    category: "Shoes",
    description: "Minimalist canvas sneakers designed for all-day comfort. The versatile beige tone matches any outfit.",
    images: generateImages(shoesImage, "Urban Canvas Sneakers"),
    forGender: "UNISEX",
    forAgeGroup: "ADULT",
    isNew: false,
    isBest: true,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-15T10:00:00Z",
  },
  {
    id: 4,
    name: "Classic Leather Belt",
    price: 1500,
    category: "Belts",
    description: "A timeless essential. Genuine leather belt with a polished gold-tone buckle.",
    images: generateImages(beltImage, "Classic Leather Belt"),
    forGender: "MEN",
    forAgeGroup: "ADULT",
    isNew: false,
    isBest: true,
    stockStatus: "LOW_STOCK",
    createdAt: "2025-10-01T10:00:00Z",
  },
  {
    id: 5,
    name: "Sunset Aviator Sunglasses",
    price: 2200,
    category: "Sunglasses",
    description: "Protect your eyes in style. UV400 protection with gradient lenses and a lightweight gold metal frame.",
    images: generateImages(sunglassesImage, "Sunset Aviator Sunglasses"),
    forGender: "UNISEX",
    forAgeGroup: "ADULT",
    isNew: true,
    isBest: false,
    stockStatus: "OUT_OF_STOCK",
    createdAt: "2025-11-25T10:00:00Z",
  },
  {
    id: 6,
    name: "Essential Baseball Cap",
    price: 1200,
    category: "Caps",
    description: "Clean, simple, and adjustable. The perfect cap for sunny days.",
    images: generateImages(capImage, "Essential Baseball Cap"),
    forGender: "UNISEX",
    forAgeGroup: "ADULT",
    isNew: false,
    isBest: false,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-20T10:00:00Z",
  },
  {
    id: 7,
    name: "Kids Denim Cap",
    price: 950,
    category: "Caps",
    description: "Durable denim cap for the little ones. Adjustable strap for growing kids.",
    images: generateImages(capImage, "Kids Denim Cap"), // Reusing cap image
    forGender: "BOYS",
    forAgeGroup: "KIDS",
    isNew: false,
    isBest: true,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-10T10:00:00Z",
  },
  {
    id: 8,
    name: "Little Princess Dress",
    price: 2800,
    category: "Dresses",
    description: "Adorable party dress with floral patterns.",
    images: generateImages(dressImage, "Little Princess Dress"), // Reusing dress image
    forGender: "GIRLS",
    forAgeGroup: "KIDS",
    isNew: true,
    isBest: false,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-30T10:00:00Z",
  },
    {
    id: 9,
    name: "Executive Laptop Bag",
    price: 9500,
    category: "Bags",
    description: "Professional look for the modern workplace. Fits 15-inch laptops comfortably.",
    images: generateImages(bagImage, "Executive Laptop Bag"),
    forGender: "MEN",
    forAgeGroup: "ADULT",
    isNew: false,
    isBest: false,
    stockStatus: "IN_STOCK",
    createdAt: "2025-09-15T10:00:00Z",
  },
    {
    id: 10,
    name: "Weekend Loafers",
    price: 5500,
    category: "Shoes",
    description: "Slip-on comfort for your off-duty days.",
    images: generateImages(shoesImage, "Weekend Loafers"),
    forGender: "MEN",
    forAgeGroup: "ADULT",
    isNew: true,
    isBest: false,
    stockStatus: "IN_STOCK",
    createdAt: "2025-11-22T10:00:00Z",
  },
];

export const heroBanner = heroImage;

// Categories for UI
export const CATEGORIES: Category[] = ["Bags", "Dresses", "Shoes", "Belts", "Caps", "Sunglasses"];
