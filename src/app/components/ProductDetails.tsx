import { useState } from 'react';
import { ArrowLeft, Star, Heart, Share2, Minus, Plus, ChevronDown, ShoppingCart } from 'lucide-react';

export function ProductDetails({ productId, onBack }: { productId: number; onBack: () => void }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [expandedSpec, setExpandedSpec] = useState<number | null>(0);

  const images = [
    'https://images.unsplash.com/photo-1693578616322-c8abe6c7393d?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1550226891-ef816aed4a98?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1691036562463-a44e242a8ec8?w=800&h=800&fit=crop',
    'https://images.unsplash.com/photo-1680503397654-cd18497b1b41?w=800&h=800&fit=crop'
  ];

  const specifications = [
    {
      title: 'Product Specifications',
      items: [
        { label: 'Material', value: 'Premium Velvet & Solid Wood' },
        { label: 'Dimensions', value: '32" W × 34" D × 36" H' },
        { label: 'Weight Capacity', value: '300 lbs' },
        { label: 'Color', value: 'Charcoal Gray' },
        { label: 'Assembly', value: 'Required (Easy Assembly)' }
      ]
    },
    {
      title: 'Shipping & Returns',
      items: [
        { label: 'Shipping Time', value: '3-5 Business Days' },
        { label: 'Return Policy', value: '30-Day Free Returns' },
        { label: 'Warranty', value: '2-Year Limited Warranty' }
      ]
    },
    {
      title: 'Care Instructions',
      items: [
        { label: 'Cleaning', value: 'Spot clean with mild detergent' },
        { label: 'Maintenance', value: 'Vacuum regularly with soft brush attachment' },
        { label: 'Sunlight', value: 'Avoid direct sunlight exposure' }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button onClick={onBack} className="flex items-center gap-2 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Products</span>
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="rounded-3xl overflow-hidden bg-card border border-border aspect-square">
              <img
                src={images[selectedImage]}
                alt="Product"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`rounded-2xl overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? 'border-primary scale-95'
                      : 'border-border hover:border-primary/50'
                  }`}
                >
                  <img
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full aspect-square object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-6">
              <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-full text-sm mb-4">
                In Stock
              </div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">
                Modern Velvet Sofa Chair
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className="w-5 h-5 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <span className="text-muted-foreground">5.0 (148 Reviews)</span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-4 mb-6">
                <span className="text-4xl font-bold">$108.00</span>
                <span className="text-xl text-muted-foreground line-through">$120.00</span>
                <span className="bg-secondary/20 text-primary px-3 py-1 rounded-full text-sm font-medium">
                  Save 10%
                </span>
              </div>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed mb-8">
                Experience ultimate comfort with our Modern Velvet Sofa Chair. Crafted with premium materials
                and featuring a timeless design, this chair adds elegance to any living space. The plush velvet
                upholstery and sturdy wooden frame ensure both style and durability.
              </p>

              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">Color</label>
                <div className="flex items-center gap-3">
                  <button className="w-12 h-12 rounded-full bg-gray-700 border-2 border-primary ring-2 ring-primary/20" />
                  <button className="w-12 h-12 rounded-full bg-blue-700 border-2 border-border hover:border-primary transition-colors" />
                  <button className="w-12 h-12 rounded-full bg-emerald-700 border-2 border-border hover:border-primary transition-colors" />
                  <button className="w-12 h-12 rounded-full bg-amber-700 border-2 border-border hover:border-primary transition-colors" />
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mb-8">
                <label className="block text-sm font-medium mb-3">Quantity</label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-3 bg-muted/50 backdrop-blur-sm border border-border rounded-xl p-1">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-10 h-10 flex items-center justify-center hover:bg-card rounded-lg transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-10 h-10 flex items-center justify-center hover:bg-card rounded-lg transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    Only <span className="text-primary font-medium">12 items</span> left in stock
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <button className="flex-1 bg-primary text-primary-foreground py-4 rounded-xl font-medium hover:bg-primary/90 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-2">
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
                <button className="w-14 h-14 bg-card border border-border rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="w-14 h-14 bg-card border border-border rounded-xl flex items-center justify-center hover:bg-muted transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 p-6 bg-muted/30 backdrop-blur-sm rounded-2xl border border-border">
                <div className="text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <p className="text-xs font-medium">Free Shipping</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p className="text-xs font-medium">2-Year Warranty</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <svg className="w-5 h-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                  </div>
                  <p className="text-xs font-medium">30-Day Returns</p>
                </div>
              </div>
            </div>

            {/* Accordion Specifications */}
            <div className="space-y-3">
              {specifications.map((spec, index) => (
                <div
                  key={index}
                  className="bg-card backdrop-blur-md border border-border rounded-2xl overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedSpec(expandedSpec === index ? null : index)}
                    className="w-full p-5 flex items-center justify-between hover:bg-muted/50 transition-colors"
                  >
                    <span className="font-medium">{spec.title}</span>
                    <ChevronDown
                      className={`w-5 h-5 transition-transform ${
                        expandedSpec === index ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {expandedSpec === index && (
                    <div className="px-5 pb-5 space-y-3 border-t border-border pt-4">
                      {spec.items.map((item, itemIndex) => (
                        <div key={itemIndex} className="flex justify-between">
                          <span className="text-muted-foreground">{item.label}</span>
                          <span className="font-medium text-right">{item.value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
