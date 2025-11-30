import { useLocation } from "wouter";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Shield, Truck } from "lucide-react";
import heroImage from '@assets/generated_images/hero_banner_for_electro_fashion_store.png';

export default function Home() {
  const [_, setLocation] = useLocation();

  const featuredProducts = products.slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[600px] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Hero Banner" 
            className="w-full h-full object-cover brightness-[0.85]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-2xl text-white animate-in slide-in-from-left-10 duration-700 fade-in">
            <h1 className="font-heading text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Stay Stylish. <br/>
              <span className="text-primary-foreground">Stay Connected.</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-lg">
              Discover the perfect blend of modern technology and premium fashion accessories.
            </p>
            <Button 
              size="lg" 
              className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white border-none shadow-lg shadow-primary/20"
              onClick={() => setLocation("/shop")}
            >
              Shop Now <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Fast Delivery</h3>
            <p className="text-muted-foreground text-sm">Nationwide delivery within 24-48 hours.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
            <p className="text-muted-foreground text-sm">Safe & secure payments via M-Pesa.</p>
          </div>
          <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-secondary/30 hover:bg-secondary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
              <Truck className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-lg mb-2">Easy Returns</h3>
            <p className="text-muted-foreground text-sm">Hassle-free 7-day return policy.</p>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-heading text-3xl font-bold">Featured Products</h2>
          <Button variant="link" onClick={() => setLocation("/shop")}>
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Category Banner */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px]">
          <div 
            className="relative rounded-2xl overflow-hidden group cursor-pointer"
            onClick={() => setLocation("/shop?category=Electronics")}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10" />
            <img src={products[0].image} alt="Electronics" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white">
              <h3 className="font-heading text-4xl font-bold mb-2">Electronics</h3>
              <span className="text-sm font-medium uppercase tracking-widest border-b border-white pb-1">Shop Now</span>
            </div>
          </div>
          <div 
            className="relative rounded-2xl overflow-hidden group cursor-pointer"
            onClick={() => setLocation("/shop?category=Fashion")}
          >
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors z-10" />
            <img src={products[2].image} alt="Fashion" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 flex flex-col items-center justify-center z-20 text-white">
              <h3 className="font-heading text-4xl font-bold mb-2">Fashion</h3>
              <span className="text-sm font-medium uppercase tracking-widest border-b border-white pb-1">Shop Now</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
