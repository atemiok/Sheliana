import React from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Menu, X, Search, User, LogOut, Instagram, Facebook, Twitter } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Layout({ children }: { children: React.ReactNode }) {
  const { itemCount } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/shop", label: "Shop All" },
    { href: "/shop?category=Dresses", label: "Dresses" },
    { href: "/shop?category=Bags", label: "Bags" },
    { href: "/contact-us", label: "Contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading font-bold text-2xl tracking-tight text-primary">Sheliana</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${location === link.href ? "text-primary" : "text-muted-foreground"}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="hidden sm:flex" title="My Account">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/account">Order History</Link>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem asChild>
                      <Link href="/admin">Admin Dashboard</Link>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="text-destructive">
                    <LogOut className="mr-2 h-4 w-4" /> Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
               <Link href="/login">
                <Button variant="ghost" size="icon" className="hidden sm:flex" title="Login">
                  <User className="h-5 w-5" />
                </Button>
              </Link>
            )}
            
            <Link href="/cart">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingBag className="h-5 w-5" />
                {itemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px] bg-primary text-primary-foreground border-2 border-background">
                    {itemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <div className="flex flex-col gap-6 mt-8">
                  {navLinks.map((link) => (
                    <Link 
                      key={link.href} 
                      href={link.href}
                      className="text-lg font-medium"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                  <div className="border-t pt-6 mt-2">
                    {user ? (
                      <>
                        <Link href="/account" onClick={() => setIsMobileMenuOpen(false)}>
                          <span className="block text-lg font-medium mb-4">My Account</span>
                        </Link>
                         {isAdmin && (
                          <Link href="/admin" onClick={() => setIsMobileMenuOpen(false)}>
                            <span className="block text-lg font-medium mb-4">Admin Dashboard</span>
                          </Link>
                        )}
                        <Button variant="outline" className="w-full justify-start" onClick={() => {
                          logout();
                          setIsMobileMenuOpen(false);
                        }}>
                          <LogOut className="mr-2 h-4 w-4" /> Logout
                        </Button>
                      </>
                    ) : (
                      <Link href="/login" onClick={() => setIsMobileMenuOpen(false)}>
                        <Button className="w-full">Login / Register</Button>
                      </Link>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="border-t bg-secondary/30 py-16">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <h3 className="font-heading font-bold text-2xl text-primary mb-4">Sheliana</h3>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">
              Curated African fashion for the modern individual. Quality, style, and elegance in every piece.
            </p>
            <p className="text-sm font-medium text-foreground">
              Customer Care (Nelvin): <br/>
              <a href="tel:0754961079" className="hover:text-primary transition-colors">0754 961 079</a> | <a href="mailto:contact@sheliana.co.ke" className="hover:text-primary transition-colors">contact@sheliana.co.ke</a>
            </p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/shop?isNew=true">New Arrivals</Link></li>
              <li><Link href="/shop?isBest=true">Bestsellers</Link></li>
              <li><Link href="/shop?category=Dresses">Dresses</Link></li>
              <li><Link href="/shop?category=Shoes">Shoes</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Help & Information</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/customer-care">Customer Care</Link></li>
              <li><Link href="/contact-us">Contact Us</Link></li>
              <li><Link href="/shipping-information">Shipping Information</Link></li>
              <li><Link href="/returns-exchanges">Returns & Exchanges</Link></li>
              <li><Link href="/size-guide">Size Guide</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 mb-6">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary hover:text-white">
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary hover:text-white">
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-primary hover:text-white">
                <Twitter className="w-5 h-5" />
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-2">Subscribe to our newsletter</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-background border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              />
              <Button size="sm">Join</Button>
            </div>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-xs text-muted-foreground flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© 2025 Sheliana Fashion. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-foreground">Privacy Policy</a>
            <a href="#" className="hover:text-foreground">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
