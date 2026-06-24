"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, User, LogOut, Search, Play, X } from "lucide-react";
import { isLoggedIn, clearToken } from "@/lib/auth";
import { api } from "@/lib/api";

export default function Nav() {
  const [loggedIn, setLoggedIn] = useState(false);
  const pathname = usePathname();
  const [cartCount, setCartCount] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  useEffect(() => {
    const isAuth = isLoggedIn();
    setLoggedIn(isAuth);
    
    const fetchCart = () => {
      api.getCart()
        .then((cart) => {
          const count = cart.items.reduce((acc, item) => acc + item.quantity, 0);
          setCartCount(count);
        })
        .catch(() => setCartCount(0));
    };

    fetchCart();

    window.addEventListener("cart-updated", fetchCart);
    return () => window.removeEventListener("cart-updated", fetchCart);
  }, [pathname]);

  // Close menu when pathname changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  function handleLogout() {
    clearToken();
    setLoggedIn(false);
    window.location.href = "/";
  }

  return (
    <header className="border-b border-line relative">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Left Side: Hamburger & Links */}
        <div className="flex items-center gap-6 flex-1">
          <button 
            onClick={() => setIsMenuOpen(true)}
            aria-label="Menu" 
            className="hover:opacity-60 transition-opacity"
          >
            <Menu size={22} aria-hidden="true" />
          </button>
          <nav className="hidden sm:flex gap-6 text-sm font-medium">
            <Link href="/" className="hover:opacity-60 transition-opacity">
              Home
            </Link>
            <Link href="/products" className="hover:opacity-60 transition-opacity">
              Shop
            </Link>
            {loggedIn && (
              <>
              <Link href="/orders" className="hover:opacity-60 transition-opacity">
                Orders
              </Link>
              <Link href="/wishlist" className="hover:opacity-60 transition-opacity">
                Wishlist
              </Link>
              </>
            )}
            <Link href="/about" className="hover:opacity-60 transition-opacity">
              About Us
            </Link>
          </nav>
        </div>

        {/* Center: Logo */}
        <div className="flex-1 flex justify-center">
          <Link href="/" aria-label="Home" className="hover:opacity-80 transition-opacity">
            {/* Triangle Logo */}
            <div className="w-8 h-8 flex items-center justify-center">
              <Play size={24} fill="currentColor" className="text-ink" />
            </div>
          </Link>
        </div>

        {/* Right Side: Icons & Cart */}
        <div className="flex items-center justify-end gap-3 flex-1">
          <form onSubmit={handleSearch} className="flex items-center relative">
            <input 
              type="text" 
              placeholder="Search..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent text-sm w-20 sm:w-32 lg:w-48 px-2 py-1 focus:outline-none border-b border-transparent focus:border-line transition-all placeholder:text-transparent focus:placeholder:text-muted sm:placeholder:text-muted"
            />
            <button type="submit" className="icon-btn absolute right-0" aria-label="Search">
              <Search size={16} aria-hidden="true" />
            </button>
          </form>
          
          <Link href="/cart" className="pill-btn" aria-label="Cart">
            Cart <span className="w-5 h-5 bg-paper text-ink rounded-full flex items-center justify-center text-xs font-bold">{cartCount}</span>
          </Link>
          
          {loggedIn ? (
            <button onClick={handleLogout} className="icon-btn" aria-label="Log out">
              <LogOut size={16} aria-hidden="true" />
            </button>
          ) : (
            <Link href="/login" className="icon-btn" aria-label="Log in">
              <User size={16} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>

      {/* Slide-out Menu Drawer Overlay */}
      <div 
        className={`fixed inset-0 z-50 transition-all duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div 
          onClick={() => setIsMenuOpen(false)}
          className="absolute inset-0 bg-black/40 backdrop-blur-xs" 
        />
        {/* Drawer Panel */}
        <div 
          className={`absolute inset-y-0 left-0 w-80 max-w-[85vw] bg-paper p-8 flex flex-col justify-between border-r border-line shadow-2xl transition-transform duration-300 ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl tracking-wide2">NAVIGATION</span>
              <button 
                onClick={() => setIsMenuOpen(false)}
                className="p-1 hover:bg-stone rounded transition-colors text-muted hover:text-ink"
                aria-label="Close menu"
              >
                <X size={20} />
              </button>
            </div>
            
            <nav className="flex flex-col gap-4 text-base font-medium tracking-wide">
              <Link href="/" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Home</Link>
              <Link href="/products" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Shop</Link>
              {loggedIn && (
                <>
                <Link href="/orders" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Orders</Link>
                <Link href="/wishlist" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Wishlist</Link>
                </>
              )}
              <Link href="/about" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">About Us</Link>
              <Link href="/contact" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Contact Us</Link>
              <Link href="/faq" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">FAQ</Link>
              <Link href="/blog" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Blog</Link>
              <Link href="/size-guide" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Size Guide</Link>
              <Link href="/shipping" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Shipping Policy</Link>
              <Link href="/returns" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Return & Refund Policy</Link>
              <Link href="/privacy" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-muted transition-colors py-1 border-b border-line/30 uppercase text-sm font-semibold">Terms & Conditions</Link>
            </nav>
          </div>
          
          <div className="text-xs text-muted font-medium border-t border-line pt-4">
            &copy; {new Date().getFullYear()} Cool Click. All rights reserved.
          </div>
        </div>
      </div>
    </header>
  );
}
