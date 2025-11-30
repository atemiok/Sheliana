import { useState, useEffect } from "react";
import { useLocation, Link } from "wouter";
import { products, heroBanner } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, TrendingUp, Sparkles, ChevronLeft, ChevronRight, Truck, RefreshCcw, Clock, Gift, ShieldCheck, Headphones } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import hero1 from '@assets/generated_images/african_fashion_hero_-_casual.png';
import hero2 from '@assets/generated_images/african_fashion_hero_-_streetwear.png';
import hero3 from '@assets/generated_images/african_fashion_hero_-_accessories.png';

const HERO_SLIDES = [
  {
    id: 1,
    image: hero1,
    title: "African Elegance for Every Day",
    subtitle: "Discover styles that celebrate your heritage with modern flair.",
    cta: "Shop Collection",
    link: "/shop?category=Dresses"
  },
  {
    id: 2,
    image: hero2,
    title: "Bold Streetwear, Made in Kenya",
    subtitle: "Express yourself with our exclusive urban collection.",
    cta: "Explore Streetwear",
    link: "/shop?category=Shoes"
  },
  {
    id: 3,
    image: hero3,
    title: "Colourful Accessories to Complete Your Look",
    subtitle: "Add the perfect finishing touch with our curated accessories.",
    cta: "View Accessories",
    link: "/shop?category=Sunglasses"
  }
];

export default function Home() {
  const [_, setLocation] = useLocation();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const newArrivals = products.filter(p => p.isNew).slice(0, 4);
  const bestSellers = products.filter(p => p.isBest).slice(0, 4);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="flex flex-col gap-16 pb-16">
      {/* Hero Section - HD Slider */}
      <section 
        className="relative h-[700px] w-full overflow-hidden group"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {HERO_SLIDES.map((slide, index) => (
          <div 
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0"}`}
          >
             <div className="absolute inset-0 bg-black/40 z-10" />
            <img 
              src={slide.image} 
              alt={slide.title} 
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 flex items-center z-20">
              <div className="container mx-auto px-4">
                <div className={`max-w-3xl text-white transition-all duration-1000 transform ${index === currentSlide ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}>
                  <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-sm font-medium mb-6 backdrop-blur-sm bg-black/20">
                    Sheliana Fashion 2025
                  </span>
                  <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight tracking-tight text-white drop-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-2xl text-gray-100 mb-10 max-w-lg font-light leading-relaxed drop-shadow-md">
                    {slide.subtitle}
                  </p>
                  <Button 
                    size="lg" 
                    className="h-14 px-8 text-lg rounded-full bg-primary hover:bg-primary/90 text-white border-none shadow-xl shadow-black/20 transition-transform hover:scale-105"
                    onClick={() => setLocation(slide.link)}
                  >
                    {slide.cta} <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Slider Controls */}
        <button 
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button 
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-3 rounded-full bg-black/20 text-white hover:bg-black/40 backdrop-blur-sm transition-all opacity-0 group-hover:opacity-100"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Dots */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
          {HERO_SLIDES.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentSlide ? "bg-white w-8" : "bg-white/50 hover:bg-white/80"}`}
            />
          ))}
        </div>
      </section>

      {/* Features / Marketing Popups */}
      <section className="container mx-auto px-4 -mt-12 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {[
            { icon: RefreshCcw, title: "Free Return", subtitle: "7 days guarantee" },
            { icon: Truck, title: "Free Shipping", subtitle: "On orders over 3k" },
            { icon: Clock, title: "Support 24/7", subtitle: "Online support" },
            { icon: Gift, title: "Gift Card", subtitle: "On orders over 6.5k" },
            { icon: ShieldCheck, title: "Secure Pay", subtitle: "100% Secure" },
            { icon: Headphones, title: "Online Service", subtitle: "Call us anytime" },
          ].map((feature, i) => (
             <div key={i} className="bg-card shadow-lg p-4 rounded-xl flex flex-col items-center text-center border hover:-translate-y-1 transition-transform duration-300">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-3">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm">{feature.title}</h3>
                <p className="text-[10px] text-muted-foreground">{feature.subtitle}</p>
             </div>
          ))}
        </div>
      </section>

      {/* Promo Cards */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
             { title: "Brands", desc: "Discover curated global brands.", link: "/shop" },
             { title: "Gift Vouchers", desc: "Send love to friends & family.", link: "/shop" },
             { title: "Affiliates", desc: "Partner and earn with us.", link: "/contact-us" },
             { title: "Specials", desc: "Limited time offers & discounts.", link: "/shop?isBest=true" },
          ].map((promo, i) => (
            <Link key={i} href={promo.link}>
              <div className="bg-secondary/30 p-6 rounded-2xl hover:bg-primary hover:text-primary-foreground transition-colors cursor-pointer group h-full flex flex-col justify-center">
                <h3 className="font-heading text-xl font-bold mb-2">{promo.title}</h3>
                <p className="text-sm opacity-80 group-hover:opacity-100">{promo.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      <section className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mb-2 flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" /> New Arrivals
            </h2>
            <p className="text-muted-foreground">Fresh African styles just added to our collection.</p>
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
