import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useLocation } from "wouter";
import { products, CATEGORIES, Category, Gender, AgeGroup, Product, StockStatus } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { Plus, Trash2, Image as ImageIcon, Edit, Save, Check, X, Upload } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Admin() {
  const { isAdmin, user } = useAuth();
  const [location, setLocation] = useLocation();
  const { toast } = useToast();

  // Mock Product State
  const [localProducts, setLocalProducts] = useState<Product[]>(products);
  const [isEditing, setIsEditing] = useState<number | null>(null);
  const [uploadedFiles, setUploadedFiles] = useState<string[]>([]);
  
  // Mock Orders State
  const [localOrders, setLocalOrders] = useState([
    { id: "ORD-2025-1123", customer: "John Doe", total: 12700, status: "APPROVED", date: "2025-11-23", mpesaCode: "QKH1234567" },
    { id: "ORD-2025-1130", customer: "Jane Smith", total: 8500, status: "PENDING_VERIFICATION", date: "2025-11-30", mpesaCode: "QKH8901234" },
    { id: "ORD-2025-1201", customer: "Michael Brown", total: 4500, status: "REJECTED", date: "2025-12-01", mpesaCode: "INVALID" },
  ]);

  if (!isAdmin) {
    setLocation("/login");
    return null;
  }

  // Form State
  const initialFormState = {
    name: "",
    price: "",
    description: "",
    category: "Bags" as Category,
    forGender: "WOMEN" as Gender,
    forAgeGroup: "ADULT" as AgeGroup,
    stockStatus: "IN_STOCK" as StockStatus,
    isNew: false,
    isBest: false,
  };
  const [formData, setFormData] = useState(initialFormState);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map(file => URL.createObjectURL(file));
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeUploadedFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (uploadedFiles.length < 3) {
      toast({ title: "Error", description: "Please upload at least 3 images", variant: "destructive" });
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
      stockStatus: formData.stockStatus,
      isNew: formData.isNew,
      isBest: formData.isBest,
      createdAt: new Date().toISOString(),
      images: uploadedFiles.map((url, idx) => ({
        id: idx + 1,
        url: url,
        alt: `${formData.name} ${idx + 1}`
      }))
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
    setUploadedFiles([]);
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
      stockStatus: product.stockStatus,
      isNew: product.isNew,
      isBest: product.isBest,
    });
    setUploadedFiles(product.images.map(img => img.url));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id: number) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      setLocalProducts(prev => prev.filter(p => p.id !== id));
      toast({ title: "Product Deleted" });
    }
  };

  const updateOrderStatus = (id: string, status: string) => {
    setLocalOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
    toast({ title: `Order marked as ${status}` });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground">Welcome back, {user?.name}</p>
        </div>
      </div>

      <Tabs defaultValue="products">
        <TabsList className="mb-8">
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
        </TabsList>

        <TabsContent value="products">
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
                      <Label>Stock Status</Label>
                      <Select 
                        value={formData.stockStatus} 
                        onValueChange={(v: StockStatus) => setFormData({...formData, stockStatus: v})}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="IN_STOCK">In Stock</SelectItem>
                          <SelectItem value="LOW_STOCK">Low Stock</SelectItem>
                          <SelectItem value="OUT_OF_STOCK">Out of Stock</SelectItem>
                        </SelectContent>
                      </Select>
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
                      <Label className="text-base font-semibold flex items-center gap-2">
                        Images <span className="text-xs font-normal text-muted-foreground">(Min 3 required)</span>
                      </Label>
                      
                      <div className="grid grid-cols-3 gap-2 mb-2">
                        {uploadedFiles.map((url, idx) => (
                          <div key={idx} className="relative aspect-square rounded-md overflow-hidden group border">
                            <img src={url} alt="Preview" className="w-full h-full object-cover" />
                            <button
                              type="button"
                              onClick={() => removeUploadedFile(idx)}
                              className="absolute top-1 right-1 bg-black/50 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                              <X className="w-3 h-3" />
                            </button>
                          </div>
                        ))}
                        <label className="aspect-square rounded-md border-2 border-dashed flex flex-col items-center justify-center cursor-pointer hover:bg-secondary/20 transition-colors">
                          <Upload className="w-6 h-6 text-muted-foreground mb-1" />
                          <span className="text-xs text-muted-foreground">Upload</span>
                          <input 
                            type="file" 
                            multiple 
                            accept="image/*" 
                            className="hidden" 
                            onChange={handleFileUpload}
                          />
                        </label>
                      </div>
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
                          setUploadedFiles([]);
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
                    <div className="h-20 w-20 bg-secondary/20 rounded-lg overflow-hidden shrink-0 relative">
                      <img src={product.images[0].url} alt={product.name} className="h-full w-full object-cover" />
                      {product.stockStatus === "OUT_OF_STOCK" && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-[10px] font-bold">SOLD OUT</div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold truncate">{product.name}</h3>
                        <Badge variant="outline" className="text-[10px] h-5">{product.category}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">KES {product.price.toLocaleString()}</p>
                      <div className="flex flex-wrap gap-2 mt-1">
                        <Badge variant={product.stockStatus === "IN_STOCK" ? "default" : product.stockStatus === "LOW_STOCK" ? "secondary" : "destructive"} className="text-[10px] h-5 px-1">
                           {product.stockStatus.replace(/_/g, " ")}
                        </Badge>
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
        </TabsContent>

        <TabsContent value="orders">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border">
                <div className="grid grid-cols-6 gap-4 p-4 bg-secondary/30 font-medium text-sm">
                  <div className="col-span-1">Order ID</div>
                  <div className="col-span-1">Customer</div>
                  <div className="col-span-1">Total</div>
                  <div className="col-span-1">Status</div>
                  <div className="col-span-1">M-Pesa Code</div>
                  <div className="col-span-1 text-right">Actions</div>
                </div>
                {localOrders.map((order) => (
                  <div key={order.id} className="grid grid-cols-6 gap-4 p-4 border-t items-center text-sm">
                    <div className="font-mono text-xs">{order.id}</div>
                    <div>{order.customer}</div>
                    <div>KES {order.total.toLocaleString()}</div>
                    <div>
                      <Badge variant={
                        order.status === "APPROVED" ? "default" : 
                        order.status === "PENDING_VERIFICATION" ? "secondary" : "destructive"
                      }>
                        {order.status.replace("_", " ")}
                      </Badge>
                    </div>
                    <div className="font-mono text-xs bg-secondary/20 p-1 rounded inline-block text-center">
                      {order.mpesaCode}
                    </div>
                    <div className="flex justify-end gap-2">
                      {order.status === "PENDING_VERIFICATION" && (
                        <>
                          <Button size="icon" variant="outline" className="h-8 w-8 text-green-600 hover:text-green-700 hover:bg-green-50" onClick={() => updateOrderStatus(order.id, "APPROVED")}>
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="icon" variant="outline" className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50" onClick={() => updateOrderStatus(order.id, "REJECTED")}>
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
