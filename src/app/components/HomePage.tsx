import { useState, useEffect } from 'react';
import { Search, ShoppingCart, User, Heart, Menu, Star, Plus } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  image: string;
  discount?: number;
}

export function HomePage({ onOpenAuth, onNavigateToProduct, onNavigateToProfile }: { onOpenAuth: () => void; onNavigateToProduct: (id: number) => void; onNavigateToProfile?: () => void }) {
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 48,
    seconds: 18
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            if (hours > 0) {
              hours--;
            } else {
              hours = 23;
              if (days > 0) {
                days--;
              }
            }
          }
        }

        return { days, hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const products: Product[] = [
    {
      id: 1,
      name: 'Modern Velvet Sofa Chair',
      price: 108,
      originalPrice: 120,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1693578616322-c8abe6c7393d?w=400&h=400&fit=crop',
      discount: 10
    },
    {
      id: 2,
      name: 'Elegant Armchair',
      price: 89,
      originalPrice: 110,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1550226891-ef816aed4a98?w=400&h=400&fit=crop',
      discount: 20
    },
    {
      id: 3,
      name: 'Classic Wooden Nightstand',
      price: 54,
      originalPrice: 80,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1611486212557-88be5ff6f941?w=400&h=400&fit=crop',
      discount: 10
    },
    {
      id: 4,
      name: 'Minimalist Side Table',
      price: 72,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1532372320572-cda25653a26d?w=400&h=400&fit=crop'
    },
    {
      id: 5,
      name: 'Contemporary Lounge Chair',
      price: 125,
      originalPrice: 150,
      rating: 4.9,
      image: 'https://images.unsplash.com/photo-1691036562463-a44e242a8ec8?w=400&h=400&fit=crop',
      discount: 15
    },
    {
      id: 6,
      name: 'Luxury Leather Armchair',
      price: 299,
      rating: 5.0,
      image: 'https://images.unsplash.com/photo-1707848106960-74e1b223297b?w=400&h=400&fit=crop'
    },
    {
      id: 7,
      name: 'Scandinavian Accent Chair',
      price: 165,
      originalPrice: 195,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1680503397654-cd18497b1b41?w=400&h=400&fit=crop',
      discount: 10
    },
    {
      id: 8,
      name: 'Modern Upholstered Chair',
      price: 189,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1759722667456-71e7bfd118b2?w=400&h=400&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span>Call Us: +123-456-789</span>
            <span className="hidden md:inline">Sign up and GET 25% OFF on your first order.</span>
          </div>
          <button className="text-secondary hover:underline">Sign Up Now</button>
        </div>
      </div>

      {/* Navbar */}
      <nav className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="text-2xl font-bold">Shopzone</span>
              </div>
              <div className="hidden md:flex items-center gap-6">
                <a href="#" className="hover:text-primary transition-colors">Home</a>
                <a href="#" className="hover:text-primary transition-colors">Shop</a>
                <a href="#" className="hover:text-primary transition-colors">Categories</a>
                <a href="#" className="hover:text-primary transition-colors">About Us</a>
                <a href="#" className="hover:text-primary transition-colors">Contact</a>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="hidden lg:flex items-center gap-2 bg-muted rounded-full px-4 py-2 min-w-[300px]">
                <Search className="w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="bg-transparent outline-none flex-1"
                />
              </div>
              <button className="p-2 hover:bg-muted rounded-full transition-colors">
                <Heart className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-muted rounded-full transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-1 -right-1 bg-secondary text-secondary-foreground w-5 h-5 rounded-full text-xs flex items-center justify-center">3</span>
              </button>
              <button onClick={onNavigateToProfile || onOpenAuth} className="p-2 hover:bg-muted rounded-full transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button className="md:hidden p-2">
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-muted to-card rounded-3xl p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center backdrop-blur-sm border border-border">
          <div>
            <div className="inline-block bg-secondary/20 text-primary px-4 py-1 rounded-full text-sm mb-4">
              ⭐ The Best Online Furniture Store
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Explore Our Modern Collection
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Transform your space with our curated selection of premium furniture and decor pieces.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <button className="bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-all">
                Shop Now →
              </button>
              <button className="bg-card border border-border px-6 py-3 rounded-full font-medium hover:bg-muted transition-all">
                View All Products
              </button>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-primary/20 border-2 border-card flex items-center justify-center">
                    <User className="w-5 h-5" />
                  </div>
                ))}
              </div>
              <div>
                <div className="font-bold">4.9 Ratings+</div>
                <div className="text-sm text-muted-foreground">Trusted by 150+ Customers</div>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden h-48">
                <img
                  src="https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=300&h=300&fit=crop"
                  alt="Living Room"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-4">
                <div className="text-2xl font-bold">2,500+</div>
                <div className="text-sm text-muted-foreground">Living Room Items</div>
              </div>
            </div>
            <div className="space-y-4 mt-8">
              <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-4">
                <div className="text-2xl font-bold">1,800+</div>
                <div className="text-sm text-muted-foreground">Bed Room Items</div>
              </div>
              <div className="rounded-2xl overflow-hidden h-48">
                <img
                  src="https://images.unsplash.com/photo-1616137422495-1e9e46e2aa77?w=300&h=300&fit=crop"
                  alt="Bedroom"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition-all">
            <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold mb-1">Free Shipping</h3>
              <p className="text-sm text-muted-foreground">Free shipping for order above $150</p>
            </div>
          </div>
          <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition-all">
            <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold mb-1">Flexible Payment</h3>
              <p className="text-sm text-muted-foreground">Multiple secure payment options</p>
            </div>
          </div>
          <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-6 flex items-center gap-4 hover:shadow-lg transition-all">
            <div className="w-14 h-14 bg-secondary/20 rounded-xl flex items-center justify-center">
              <svg className="w-8 h-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold mb-1">24/7 Support</h3>
              <p className="text-sm text-muted-foreground">We support online 24 days</p>
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <p className="text-secondary text-sm mb-2">— Our Products</p>
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Products Collections</h2>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button className="px-6 py-2 rounded-full hover:bg-muted transition-colors">All Products</button>
            <button className="px-6 py-2 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors">Latest Products</button>
            <button className="px-6 py-2 rounded-full hover:bg-muted transition-colors">Best Sellers</button>
            <button className="px-6 py-2 rounded-full hover:bg-muted transition-colors">Featured Products</button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              onClick={() => onNavigateToProduct(product.id)}
              className="group bg-card backdrop-blur-md border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="relative overflow-hidden">
                {product.discount && (
                  <div className="absolute top-3 left-3 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full z-10">
                    {product.discount}% off
                  </div>
                )}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  <button className="w-9 h-9 bg-card backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Heart className="w-4 h-4" />
                  </button>
                  <button className="w-9 h-9 bg-card backdrop-blur-md rounded-full flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors">
                    <Search className="w-4 h-4" />
                  </button>
                </div>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <p className="text-xs text-muted-foreground mb-1">Chair</p>
                <h3 className="font-bold mb-2 line-clamp-1">{product.name}</h3>
                <div className="flex items-center gap-1 mb-3">
                  <Star className="w-4 h-4 fill-secondary text-secondary" />
                  <span className="text-sm font-medium">{product.rating}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xl font-bold">${product.price}.00</span>
                    {product.originalPrice && (
                      <span className="text-sm text-muted-foreground line-through ml-2">
                        ${product.originalPrice}.00
                      </span>
                    )}
                  </div>
                  <button className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center hover:bg-primary/90 transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Flash Sale Banner */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="bg-gradient-to-br from-card to-muted backdrop-blur-md border border-border rounded-3xl p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Flash Sale!</h2>
            <p className="text-muted-foreground text-lg mb-6">Get 25% off - Limited Time Offer!</p>

            <div className="flex gap-4 mb-8">
              <div className="text-center">
                <div className="bg-card backdrop-blur-md border border-border rounded-2xl w-20 h-20 flex items-center justify-center">
                  <span className="text-3xl font-bold">{String(timeLeft.days).padStart(2, '0')}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Days</p>
              </div>
              <div className="flex items-center text-2xl font-bold">:</div>
              <div className="text-center">
                <div className="bg-card backdrop-blur-md border border-border rounded-2xl w-20 h-20 flex items-center justify-center">
                  <span className="text-3xl font-bold">{String(timeLeft.hours).padStart(2, '0')}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Hours</p>
              </div>
              <div className="flex items-center text-2xl font-bold">:</div>
              <div className="text-center">
                <div className="bg-card backdrop-blur-md border border-border rounded-2xl w-20 h-20 flex items-center justify-center">
                  <span className="text-3xl font-bold">{String(timeLeft.minutes).padStart(2, '0')}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Minutes</p>
              </div>
              <div className="flex items-center text-2xl font-bold">:</div>
              <div className="text-center">
                <div className="bg-card backdrop-blur-md border border-border rounded-2xl w-20 h-20 flex items-center justify-center">
                  <span className="text-3xl font-bold">{String(timeLeft.seconds).padStart(2, '0')}</span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">Seconds</p>
              </div>
            </div>

            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:bg-primary/90 transition-all">
              Shop Now →
            </button>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden h-48">
              <img
                src="https://images.unsplash.com/photo-1554995207-c18c203602cb?w=300&h=300&fit=crop"
                alt="Sale Item"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="rounded-2xl overflow-hidden h-48 mt-8">
              <img
                src="https://images.unsplash.com/photo-1687262304525-02287047d4d6?w=300&h=300&fit=crop"
                alt="Sale Item"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
