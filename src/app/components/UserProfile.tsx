import { useState } from "react";
import {
  User,
  ShoppingBag,
  Settings,
  LogOut,
  MapPin,
  Edit,
  Trash2,
  Plus,
  ArrowLeft,
} from "lucide-react";

interface Address {
  id: number;
  label: string;
  name: string;
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string;
  isDefault?: boolean;
}

export function UserProfile({
  onBack,
}: {
  onBack: () => void;
}) {
  const [activeTab, setActiveTab] = useState("addresses");

  const addresses: Address[] = [
    {
      id: 1,
      label: "Home",
      name: "Manisha Kumari",
      street: "Sage University, Indore",
      city: "Indore",
      state: "Mp",
      zip: "10001",
      phone: "+91 (555) 123-4567",
      isDefault: true,
    },
    {
      id: 2,
      label: "Office",
      name: "Manisha Kumari",
      street: "456 Business Plaza, Suite 200",
      city: "Indore",
      state: "Mp",
      zip: "11201",
      phone: "+19 (555) 987-6543",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-50 backdrop-blur-sm bg-card/95">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 hover:text-primary transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Home</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card backdrop-blur-md border border-border rounded-3xl overflow-hidden sticky top-24">
              {/* User Info */}
              <div className="p-6 border-b border-border">
                <div className="flex flex-col items-center text-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center mb-4">
                    <User className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="font-bold text-lg mb-1">
                    Manisha Kumari
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    manisha123@gmail.com
                  </p>
                </div>
              </div>

              {/* Navigation */}
              <nav className="p-4 space-y-1">
                <button
                  onClick={() => setActiveTab("orders")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "orders"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <ShoppingBag className="w-5 h-5" />
                  <span className="font-medium">My Orders</span>
                </button>

                <button
                  onClick={() => setActiveTab("addresses")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "addresses"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <MapPin className="w-5 h-5" />
                  <span className="font-medium">Addresses</span>
                </button>

                <button
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === "settings"
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted"
                  }`}
                >
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Settings</span>
                </button>

                <div className="pt-4 mt-4 border-t border-border">
                  <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-destructive/10 text-destructive transition-all">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === "addresses" && (
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">
                    Saved Addresses
                  </h2>
                  <p className="text-muted-foreground">
                    Manage your delivery addresses
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {addresses.map((address) => (
                    <div
                      key={address.id}
                      className="bg-card backdrop-blur-md border border-border rounded-2xl p-6 hover:shadow-lg transition-all relative group"
                    >
                      {address.isDefault && (
                        <div className="absolute top-4 right-4 bg-primary text-primary-foreground text-xs px-3 py-1 rounded-full">
                          Default
                        </div>
                      )}

                      <div className="mb-4">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                            <MapPin className="w-5 h-5 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-bold">
                              {address.label}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {address.name}
                            </p>
                          </div>
                        </div>

                        <div className="space-y-1 text-sm text-muted-foreground">
                          <p>{address.street}</p>
                          <p>
                            {address.city}, {address.state}{" "}
                            {address.zip}
                          </p>
                          <p>{address.phone}</p>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-4 border-t border-border opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                          <Edit className="w-4 h-4" />
                          Edit
                        </button>
                        <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-destructive/10 text-destructive rounded-lg hover:bg-destructive/20 transition-colors">
                          <Trash2 className="w-4 h-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}

                  {/* Add New Address Card */}
                  <button className="bg-card backdrop-blur-md border-2 border-dashed border-border rounded-2xl p-6 hover:border-primary hover:bg-primary/5 transition-all flex flex-col items-center justify-center min-h-[280px] group">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                      <Plus className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-bold mb-1">
                      Add New Address
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Click to add a new delivery address
                    </p>
                  </button>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">
                    My Orders
                  </h2>
                  <p className="text-muted-foreground">
                    Track and manage your orders
                  </p>
                </div>

                <div className="space-y-4">
                  {[1, 2, 3].map((order) => (
                    <div
                      key={order}
                      className="bg-card backdrop-blur-md border border-border rounded-2xl p-6 hover:shadow-lg transition-all"
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="font-bold">
                            Order #{1000 + order}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            Placed on May 15, 2026
                          </p>
                        </div>
                        <div className="bg-secondary/20 text-primary px-4 py-2 rounded-full text-sm font-medium">
                          In Transit
                        </div>
                      </div>

                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-20 h-20 bg-muted rounded-lg overflow-hidden">
                          <img
                            src="https://images.unsplash.com/photo-1693578616322-c8abe6c7393d?w=200&h=200&fit=crop"
                            alt="Product"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium mb-1">
                            Modern Velvet Sofa Chair
                          </p>
                          <p className="text-sm text-muted-foreground">
                            Quantity: 1
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-xl font-bold">
                            $108.00
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-border">
                        <button className="flex-1 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                          Track Order
                        </button>
                        <button className="px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                          View Details
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div>
                <div className="mb-8">
                  <h2 className="text-3xl font-bold mb-2">
                    Account Settings
                  </h2>
                  <p className="text-muted-foreground">
                    Manage your account preferences
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-6">
                    <h3 className="font-bold mb-4">
                      Personal Information
                    </h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value="Manisha Kumari"
                          className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value="manisha123@gmail.com"
                          className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value="+19 (555) 123-4567"
                          className="w-full px-4 py-3 bg-muted/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="bg-card backdrop-blur-md border border-border rounded-2xl p-6">
                    <h3 className="font-bold mb-4">
                      Notification Preferences
                    </h3>
                    <div className="space-y-3">
                      {[
                        "Order updates",
                        "Promotional emails",
                        "New arrivals",
                      ].map((item) => (
                        <label
                          key={item}
                          className="flex items-center justify-between cursor-pointer"
                        >
                          <span>{item}</span>
                          <input
                            type="checkbox"
                            defaultChecked
                            className="w-5 h-5 text-primary rounded"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  <button className="w-full bg-primary text-primary-foreground py-3 rounded-xl font-medium hover:bg-primary/90 transition-all">
                    Save Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}