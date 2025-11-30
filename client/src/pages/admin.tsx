import { useState } from "react";
import { products, CATEGORIES, Category, Gender, AgeGroup, Product } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Image as ImageIcon, Edit, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Admin() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const { toast } = useToast();

  // Mock Product State (since we are frontend only, we manage state here for the session)
  const [localProducts, setLocalProducts] = useState<Product[]>(products);
  const [isEditing, setIsEditing] = useState<number | null>(null);
  
  // Form State
  const initialFormState = {
    name: "",
    price: "",
    description: "",
    category: "Bags" as Category,
    forGender: "WOMEN" as Gender,
    forAgeGroup: "ADULT" as AgeGroup,
    isNew: false,
    isBest: false,
    image1: "",
    image2: "",
    image3: "",
  };
  const [formData, setFormData] = useState(initialFormState);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") { // Simple mock auth
      setIsAuthenticated(true);
      toast({ title: "Welcome Admin" });
    } else {
      toast({ title: "Invalid Password", variant: "destructive" });
    }
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.image1 || !formData.image2 || !formData.image3) {
      toast({ title: "Error", description: "Please provide at least 3 image URLs", variant: "destructive" });
      return;
    }

    const newProduct: Product = {
      id: isEditing ? isEditing : Math.max(...localProducts.map(p => p.id)) + 1,
      name: formData.name,
      price: parseInt(formData.price),
      description: formData.description,
      category: formData.category,
      forGender: formData.forGender,
      forAgeGroup: formData.forAgeGroup,
      isNew: formData.isNew,
      isBest: formData.isBest,
      createdAt: new Date().toISOString(),
      images: [
        { id: 1, url: formData.image1, alt: `${formData.name} 1` },
        { id: 2, url: formData.image2, alt: `${formData.name} 2` },
        { id: 3, url: formData.image3, alt: `${formData.name} 3` },
      ]
    };

    if (isEditing) {
      setLocalProducts(prev => prev.map(p => p.id === isEditing ? newProduct : p));
      toast({ title: "Product Updated" });
    } else {
      setLocalProducts(prev => [newProduct, ...prev]);
      toast({ title: "Product Created" });
    }

    setIsEditing(null);
    setFormData(initialFormState);
  };

  const handleEditClick = (product: Product) => {
    setIsEditing(product.id);
    setFormData({
      name: product.name,
      price: product.price.toString(),
      description: product.description,
      category: product.category,
      forGender: product.forGender,
      forAgeGroup: product.forAgeGroup,
      isNew: product.isNew,
      isBest: product.isBest,
      image1: product.images[0]?.url || "",
      image2: product.images[1]?.url || "",
      image3: product.images[2]?.url || "",
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setLocalProducts(prev => prev.filter(p => p.id !== id));
      toast({ title: "Product Deleted" });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 h-[60vh] flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Admin Login</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label>Password</Label>
                <Input 
                  type="password" 
                  value={password} 
                  onChange={e => setPassword(e.target.value)} 
                  placeholder="Enter admin password"
                />
              </div>
              <Button type="submit" className="w-full">Login</Button>
              <p className="text-xs text-center text-muted-foreground">Hint: admin123</p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-heading text-3xl font-bold">Product Management</h1>
        <Button variant="outline" onClick={() => setIsAuthenticated(false)}>Logout</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Column */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <CardHeader>
              <CardTitle>{isEditing ? "Edit Product" : "Add New Product"}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSaveProduct} className="space-y-4">
                <div className="space-y-2">
                  <Label>Product Name</Label>
                  <Input 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Price (KES)</Label>
                  <Input 
                    type="number" 
                    required 
                    value={formData.price} 
                    onChange={e => setFormData({...formData, price: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <Label>Category</Label>
                  <Select 
                    value={formData.category} 
                    onValueChange={(v: Category) => setFormData({...formData, category: v})}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Gender</Label>
                    <Select 
                      value={formData.forGender} 
                      onValueChange={(v: Gender) => setFormData({...formData, forGender: v})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["MEN", "WOMEN", "UNISEX", "BOYS", "GIRLS"].map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Age Group</Label>
                    <Select 
                      value={formData.forAgeGroup} 
                      onValueChange={(v: AgeGroup) => setFormData({...formData, forAgeGroup: v})}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {["ADULT", "KIDS"].map(a => <SelectItem key={a} value={a}>{a}</SelectItem>)}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea 
                    value={formData.description} 
                    onChange={e => setFormData({...formData, description: e.target.value})}
                  />
                </div>

                <div className="space-y-4 border-t pt-4">
                  <Label className="text-base font-semibold">Images (URLs)</Label>
                  <p className="text-xs text-muted-foreground">Must provide 3 URLs</p>
                  <Input 
                    placeholder="Image URL 1 (Main)" 
                    value={formData.image1} 
                    onChange={e => setFormData({...formData, image1: e.target.value})}
                  />
                  <Input 
                    placeholder="Image URL 2" 
                    value={formData.image2} 
                    onChange={e => setFormData({...formData, image2: e.target.value})}
                  />
                  <Input 
                    placeholder="Image URL 3" 
                    value={formData.image3} 
                    onChange={e => setFormData({...formData, image3: e.target.value})}
                  />
                </div>

                <div className="flex gap-4 pt-2">
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="isNew" 
                      checked={formData.isNew} 
                      onCheckedChange={(c) => setFormData({...formData, isNew: c === true})}
                    />
                    <Label htmlFor="isNew">New Arrival</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Checkbox 
                      id="isBest" 
                      checked={formData.isBest} 
                      onCheckedChange={(c) => setFormData({...formData, isBest: c === true})}
                    />
                    <Label htmlFor="isBest">Bestseller</Label>
                  </div>
                </div>

                <div className="flex gap-2 pt-4">
                  {isEditing && (
                    <Button type="button" variant="outline" className="flex-1" onClick={() => {
                      setIsEditing(null);
                      setFormData(initialFormState);
                    }}>Cancel</Button>
                  )}
                  <Button type="submit" className="flex-1">
                    <Save className="w-4 h-4 mr-2" />
                    {isEditing ? "Update Product" : "Create Product"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* List Column */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-1 gap-4">
            {localProducts.map(product => (
              <div key={product.id} className="flex gap-4 p-4 bg-card border rounded-xl items-center shadow-sm">
                <div className="h-20 w-20 bg-secondary/20 rounded-lg overflow-hidden shrink-0">
                  <img src={product.images[0].url} alt={product.name} className="h-full w-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold truncate">{product.name}</h3>
                    <Badge variant="outline" className="text-[10px] h-5">{product.category}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">KES {product.price.toLocaleString()}</p>
                  <div className="flex gap-2 mt-1">
                    {product.isNew && <Badge className="text-[10px] h-5 px-1 bg-blue-100 text-blue-700 border-none shadow-none">New</Badge>}
                    {product.isBest && <Badge className="text-[10px] h-5 px-1 bg-amber-100 text-amber-700 border-none shadow-none">Best</Badge>}
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="icon" variant="ghost" onClick={() => handleEditClick(product)}>
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="ghost" className="text-destructive hover:text-destructive" onClick={() => handleDelete(product.id)}>
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
