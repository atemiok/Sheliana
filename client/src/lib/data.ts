import heroImage from '@assets/generated_images/hero_banner_for_electro_fashion_store.png';
import watchImage from '@assets/generated_images/smart_watch_product_shot.png';
import headphonesImage from '@assets/generated_images/wireless_headphones_product_shot.png';
import sunglassesImage from '@assets/generated_images/sunglasses_product_shot.png';
import backpackImage from '@assets/generated_images/tech_backpack_product_shot.png';

export interface Product {
  id: number;
  name: string;
  price: number;
  category: "Electronics" | "Fashion";
  image: string;
  description: string;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Chronos Smart Watch Ultra",
    price: 12999,
    category: "Electronics",
    image: watchImage,
    description: "The ultimate companion for your active life. Features ECG monitoring, 48-hour battery life, and a rugged titanium case. Seamlessly connects with your digital ecosystem.",
    isNew: true,
  },
  {
    id: 2,
    name: "SonicPro Noise Cancelling Headphones",
    price: 8499,
    category: "Electronics",
    image: headphonesImage,
    description: "Immerse yourself in pure sound. Industry-leading noise cancellation meets premium comfort with plush memory foam ear cushions and 30-hour playtime.",
    isNew: true,
  },
  {
    id: 3,
    name: "Aviator Gold Sunglasses",
    price: 2500,
    category: "Fashion",
    image: sunglassesImage,
    description: "Classic style reimagined for the modern era. Gold-tone metal frames with UV400 protected lenses. The perfect accessory for any outfit.",
  },
  {
    id: 4,
    name: "Metro Tech Backpack",
    price: 4500,
    category: "Fashion",
    image: backpackImage,
    description: "Designed for the urban commuter. Water-resistant fabric, dedicated laptop compartment, and ergonomic straps make this the smartest way to carry your gear.",
  },
  {
    id: 5,
    name: "Wireless Earbuds Pro",
    price: 5999,
    category: "Electronics",
    image: headphonesImage, // Reusing for demo purposes if needed, or I could duplicate the asset logic but distinct ID
    description: "Crystal clear calls and deep bass in a compact package. IPX4 water resistance and active noise cancellation included.",
  },
  {
    id: 6,
    name: "Leather Smart Wallet",
    price: 3200,
    category: "Fashion",
    image: backpackImage, // Placeholder reuse
    description: "Genuine leather wallet with built-in RFID protection and a hidden tracker slot. elegance meets security.",
  }
];

export const PAYBILL_NUMBER = "522522";
export const PAYBILL_ACCOUNT = "1764526664";
