import { useAuth } from "@/context/AuthContext";
import { useLocation, Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Package, User as UserIcon, LogOut, MapPin, Phone } from "lucide-react";
import { products } from "@/lib/data"; // Just to get product data for mock orders

export default function AccountPage() {
  const { user, logout, isAuthenticated } = useAuth();
  const [location, setLocation] = useLocation();

  if (!isAuthenticated) {
    setLocation("/login");
    return null;
  }

  // Mock Orders Data
  const orders = [
    {
      id: "ORD-2025-1123",
      date: "Nov 23, 2025",
      status: "APPROVED",
      total: 12700,
      items: [products[0], products[1]]
    },
    {
      id: "ORD-2025-1015",
      date: "Oct 15, 2025",
      status: "DELIVERED",
      total: 4500,
      items: [products[3]]
    },
    {
      id: "ORD-2025-1130",
      date: "Nov 30, 2025",
      status: "PENDING_VERIFICATION",
      total: 8500,
      items: [products[2], products[5]]
    }
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8 max-w-6xl mx-auto">
        
        {/* Sidebar */}
        <div className="w-full md:w-64 space-y-6">
          <Card className="border-none shadow-md bg-primary/5">
            <CardContent className="p-6 flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-4 text-primary">
                <UserIcon className="w-10 h-10" />
              </div>
              <h2 className="font-bold text-xl mb-1">{user?.name}</h2>
              <p className="text-sm text-muted-foreground mb-4">{user?.email}</p>
              <Button variant="outline" size="sm" onClick={logout} className="w-full border-destructive/20 text-destructive hover:bg-destructive/10 hover:text-destructive">
                <LogOut className="w-4 h-4 mr-2" /> Logout
              </Button>
            </CardContent>
          </Card>

          <div className="bg-card rounded-xl border p-4 space-y-4">
             <div className="flex items-center gap-3 text-sm">
                <Phone className="w-4 h-4 text-muted-foreground" />
                <span>{user?.phone || "No phone added"}</span>
             </div>
             <div className="flex items-center gap-3 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                <span>Nairobi, Kenya</span>
             </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 space-y-8">
          <h1 className="font-heading text-3xl font-bold border-b pb-4">Order History</h1>

          <div className="space-y-6">
            {orders.map((order) => (
              <Card key={order.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                <CardHeader className="bg-secondary/20 py-4 px-6 flex flex-row items-center justify-between">
                  <div>
                    <CardTitle className="text-base font-mono text-primary">{order.id}</CardTitle>
                    <p className="text-xs text-muted-foreground">{order.date}</p>
                  </div>
                  <Badge variant={
                    order.status === "APPROVED" || order.status === "DELIVERED" ? "default" : 
                    order.status === "PENDING_VERIFICATION" ? "secondary" : "destructive"
                  }>
                    {order.status.replace("_", " ")}
                  </Badge>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex gap-4 items-center">
                        <div className="w-12 h-12 bg-secondary/20 rounded overflow-hidden shrink-0">
                          <img src={item.images[0].url} alt={item.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-medium text-sm">{item.name}</h4>
                          <p className="text-xs text-muted-foreground">Qty: 1</p>
                        </div>
                        <div className="font-medium text-sm">KES {item.price.toLocaleString()}</div>
                      </div>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t flex justify-between items-center">
                    <span className="text-sm font-medium text-muted-foreground">Total Amount</span>
                    <span className="text-lg font-bold text-primary">KES {order.total.toLocaleString()}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
