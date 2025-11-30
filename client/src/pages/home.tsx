import { useLocation } from "wouter";
import { products, heroBanner } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, TrendingUp, Sparkles } from "lucide-react";

export default function Home() {
  const [_, setLocation] = useLocation();

  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const bestSellers = products.filter(p => p.isBest).slice(0, 4);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section */}
      <section className="relative h-[700px] w-full overflow-hidden flex items-center">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBanner} 
            alt="Sheliana Fashion" 
            className="w-full h-full object-cover object-center brightness-[0.9]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl text-white animate-in slide-in-from-left-10 duration-1000 fade-in fill-mode-both">
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              New Collection 2025
            </span>
            <h1 className="font-heading text-5xl md:text-8xl font-bold mb-6 leading-tight tracking-tight">
              Elevate Your <br/>
              <span className="text-primary-foreground italic font-serif">Signature Style</span>
            </h1>
            <p className="text-lg md:text-2xl text-gray-100 mb-10 max-w-lg font-light leading-relaxed">
              Discover a curated collection of premium fashion accessories designed for the modern individual.
            </p>
            <div className="flex gap-4">
              <Button 
                size="lg" 
                className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-gray-100 border-none"
                onClick={() => setLocation("/shop")}
              >
                Shop Now
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="h-14 px-8 text-lg rounded-full text-white border-white hover:bg-white/10"
                onClick={() => setLocation("/shop?isNew=true")}
              >
                New Arrivals
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" /> New Arrivals
            </h2>
            <p className="text-muted-foreground">Fresh styles just added to our collection.</p>
          </div>
          <Button variant="link" onClick={() => setLocation("/shop?isNew=true")}>
            View All <ArrowRight className="ml-1 w-4 h-4" />
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Best Sellers */}
      <section className="bg-secondary/30 py-20">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2 flex items-center gap-2">
                <TrendingUp className="w-6 h-6 text-primary" /> Trending Now
              </h2>
              <p className="text-muted-foreground">Our most loved pieces this season.</p>
            </div>
            <Button variant="link" onClick={() => setLocation("/shop?isBest=true")}>
              View All <ArrowRight className="ml-1 w-4 h-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="container mx-auto px-4">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10 text-center">Shop by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div 
            className="relative h-[500px] md:col-span-1 rounded-2xl overflow-hidden group cursor-pointer"
            onClick={() => setLocation("/shop?category=Bags")}
          >
            <img src={products.find(p => p.category === "Bags")?.images[0].url} alt="Bags" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="font-heading text-3xl font-bold mb-2">Bags</h3>
              <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black rounded-full">Explore</Button>
            </div>
          </div>
          
          <div className="grid grid-rows-2 gap-6 h-[500px] md:col-span-2">
            <div 
              className="relative rounded-2xl overflow-hidden group cursor-pointer"
              onClick={() => setLocation("/shop?category=Dresses")}
            >
              <img src={products.find(p => p.category === "Dresses")?.images[0].url} alt="Dresses" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
               <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
              <div className="absolute bottom-8 left-8 text-white">
                <h3 className="font-heading text-3xl font-bold mb-2">Dresses</h3>
                <Button variant="outline" className="text-white border-white hover:bg-white hover:text-black rounded-full">Shop Collection</Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
               <div 
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                onClick={() => setLocation("/shop?category=Shoes")}
              >
                <img src={products.find(p => p.category === "Shoes")?.images[0].url} alt="Shoes" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-heading text-2xl font-bold">Shoes</h3>
                </div>
              </div>
               <div 
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                onClick={() => setLocation("/shop?category=Sunglasses")}
              >
                <img src={products.find(p => p.category === "Sunglasses")?.images[0].url} alt="Sunglasses" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                 <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="font-heading text-2xl font-bold">Sunglasses</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
