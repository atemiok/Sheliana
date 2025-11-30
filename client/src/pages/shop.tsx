import { useState } from "react";
import { useLocation, useSearch } from "wouter";
import { products, CATEGORIES, Category, Gender, AgeGroup } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue, 
} from "@/components/ui/select";
import { Search as SearchIcon, SlidersHorizontal, X } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";

type SortOption = "price_asc" | "price_desc" | "latest" | "new" | "best";

export default function Shop() {
  const [location, setLocation] = useLocation();
  const searchString = useSearch();
  const searchParams = new URLSearchParams(searchString);
  
  // Filters from URL
  const categoryFilter = searchParams.get("category") as Category | null;
  const genderFilter = searchParams.get("gender") as Gender | null;
  const ageFilter = searchParams.get("age") as AgeGroup | null;
  const isNewFilter = searchParams.get("isNew") === "true";
  const isBestFilter = searchParams.get("isBest") === "true";
  
  // Local state for search & sort
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("latest");

  // Update URL helpers
  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setLocation(`/shop?${newParams.toString()}`);
  };

  const clearFilters = () => {
    setLocation("/shop");
    setSearchTerm("");
  };

  // Filter Logic
  let filteredProducts = products.filter(product => {
    if (categoryFilter && product.category !== categoryFilter) return false;
    if (genderFilter && product.forGender !== genderFilter) return false;
    if (ageFilter && product.forAgeGroup !== ageFilter) return false;
    if (isNewFilter && !product.isNew) return false;
    if (isBestFilter && !product.isBest) return false;
    if (searchTerm && !product.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  // Sort Logic
  filteredProducts.sort((a, b) => {
    switch (sortOption) {
      case "price_asc": return a.price - b.price;
      case "price_desc": return b.price - a.price;
      case "new": return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      case "best": return (b.isBest ? 1 : 0) - (a.isBest ? 1 : 0);
      case "latest": default: return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
  });

  const activeFiltersCount = [categoryFilter, genderFilter, ageFilter, isNewFilter, isBestFilter].filter(Boolean).length;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col gap-6 mb-8">
        <div>
          <h1 className="font-heading text-4xl font-bold mb-2">Shop Collection</h1>
          <p className="text-muted-foreground">
            Showing {filteredProducts.length} results
          </p>
        </div>
        
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-4 rounded-xl border shadow-sm">
          {/* Search */}
          <div className="relative w-full md:w-72">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search products..." 
              className="pl-9"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto">
            {/* Mobile Filter Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="gap-2">
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                  {activeFiltersCount > 0 && (
                    <Badge variant="secondary" className="ml-1 h-5 w-5 p-0 flex items-center justify-center rounded-full bg-primary text-primary-foreground text-[10px]">
                      {activeFiltersCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="w-[300px]">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="py-6 space-y-6">
                  <div className="space-y-3">
                    <Label>Category</Label>
                    <div className="flex flex-wrap gap-2">
                      {CATEGORIES.map(cat => (
                        <Badge 
                          key={cat}
                          variant={categoryFilter === cat ? "default" : "outline"}
                          className="cursor-pointer px-3 py-1.5"
                          onClick={() => updateFilter("category", categoryFilter === cat ? null : cat)}
                        >
                          {cat}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Gender</Label>
                     <div className="flex flex-wrap gap-2">
                      {["WOMEN", "MEN", "UNISEX", "GIRLS", "BOYS"].map(g => (
                        <Badge 
                          key={g}
                          variant={genderFilter === g ? "default" : "outline"}
                          className="cursor-pointer px-3 py-1.5"
                          onClick={() => updateFilter("gender", genderFilter === g ? null : g)}
                        >
                          {g}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Target</Label>
                     <div className="flex flex-wrap gap-2">
                      {["ADULT", "KIDS"].map(a => (
                        <Badge 
                          key={a}
                          variant={ageFilter === a ? "default" : "outline"}
                          className="cursor-pointer px-3 py-1.5"
                          onClick={() => updateFilter("age", ageFilter === a ? null : a)}
                        >
                          {a}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <SheetFooter>
                   <Button variant="outline" onClick={clearFilters} className="w-full">Clear All</Button>
                </SheetFooter>
              </SheetContent>
            </Sheet>

            {/* Quick Sort */}
            <Select value={sortOption} onValueChange={(v) => setSortOption(v as SortOption)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort By" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="latest">Latest Arrivals</SelectItem>
                <SelectItem value="price_asc">Price: Low to High</SelectItem>
                <SelectItem value="price_desc">Price: High to Low</SelectItem>
                <SelectItem value="best">Best Sellers</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters Display */}
        {activeFiltersCount > 0 && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-sm text-muted-foreground mr-2">Active Filters:</span>
            {categoryFilter && (
              <Badge variant="secondary" className="gap-1 pl-3">
                {categoryFilter} <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter("category", null)} />
              </Badge>
            )}
            {genderFilter && (
              <Badge variant="secondary" className="gap-1 pl-3">
                {genderFilter} <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter("gender", null)} />
              </Badge>
            )}
            {ageFilter && (
              <Badge variant="secondary" className="gap-1 pl-3">
                {ageFilter} <X className="w-3 h-3 cursor-pointer" onClick={() => updateFilter("age", null)} />
              </Badge>
            )}
            <Button variant="ghost" size="sm" className="h-6 text-xs ml-2" onClick={clearFilters}>
              Clear All
            </Button>
          </div>
        )}
      </div>

      {/* Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center py-32 bg-secondary/10 rounded-2xl border border-dashed">
          <p className="text-muted-foreground text-lg mb-4">No products found matching your criteria.</p>
          <Button onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      )}
    </div>
  );
}
