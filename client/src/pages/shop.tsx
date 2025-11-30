import { useState } from "react";
import { useLocation, useSearch } from "wouter";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search as SearchIcon, SlidersHorizontal } from "lucide-react";

export default function Shop() {
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  const categoryFilter = searchParams.get("category");

  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = products.filter(product => {
    const matchesCategory = categoryFilter ? product.category === categoryFilter : true;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const [location, setLocation] = useLocation();

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold mb-2">
            {categoryFilter ? `${categoryFilter} Collection` : "All Products"}
          </h1>
          <p className="text-muted-foreground">
            Showing {filteredProducts.length} results
          </p>
        </div>
        
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-64">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              className="pl-9 bg-secondary/50 border-transparent focus:bg-background"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Categories Tabs */}
      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        <Button 
          variant={!categoryFilter ? "default" : "outline"} 
          onClick={() => setLocation("/shop")}
          className="rounded-full"
        >
          All
        </Button>
        <Button 
          variant={categoryFilter === "Electronics" ? "default" : "outline"} 
          onClick={() => setLocation("/shop?category=Electronics")}
          className="rounded-full"
        >
          Electronics
        </Button>
        <Button 
          variant={categoryFilter === "Fashion" ? "default" : "outline"} 
          onClick={() => setLocation("/shop?category=Fashion")}
          className="rounded-full"
        >
          Fashion
        </Button>
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No products found matching your criteria.</p>
          <Button variant="link" onClick={() => {
            setSearchTerm("");
            setLocation("/shop");
          }}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
