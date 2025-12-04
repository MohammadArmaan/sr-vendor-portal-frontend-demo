import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { VendorNavbar } from "@/components/VendorNavbar";
import { VendorCard } from "@/components/VendorCard";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const allVendors = [
  {
    id: "1",
    name: "Capture Moments Studio",
    occupation: "Photography",
    image: "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800",
    advancePrice: 1500,
    rating: 4.8,
    totalRatings: 124,
  },
  {
    id: "2",
    name: "Elegant Decorations",
    occupation: "Decoration",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400",
    advancePrice: 2000,
    rating: 4.9,
    totalRatings: 98,
  },
  {
    id: "3",
    name: "Royal Caterers",
    occupation: "Catering",
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=800",
    advancePrice: 2500,
    rating: 4.7,
    totalRatings: 156,
  },
];

const VendorShop = () => {
  const [searchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [sortBy, setSortBy] = useState("rating");

  return (
    <div className="min-h-screen bg-gradient-muted">
      <VendorNavbar />
      
      <main className="pt-28 px-4 md:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Browse Vendors</h1>
            <p className="text-muted-foreground">Find the perfect professional for your event</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="space-y-6">
              <div className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <div>
                  <h3 className="font-semibold text-foreground mb-3">Search</h3>
                  <Input
                    type="search"
                    placeholder="Search vendors..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="rounded-xl"
                  />
                </div>

                <div>
                  <Label className="mb-3 block">Category</Label>
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="photography">Photography</SelectItem>
                      <SelectItem value="decoration">Decoration</SelectItem>
                      <SelectItem value="catering">Catering</SelectItem>
                      <SelectItem value="entertainment">Entertainment</SelectItem>
                      <SelectItem value="venue">Venue</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="mb-3 block">Price Range</Label>
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={100000}
                    step={1000}
                    className="mb-2"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>

                <div>
                  <Label className="mb-3 block">Sort By</Label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="rounded-xl">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rating">Highest Rating</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </aside>

            {/* Vendors Grid */}
            <div className="lg:col-span-3">
              <div className="mb-4 text-muted-foreground">
                Showing {allVendors.length} vendors
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {allVendors.map((vendor) => (
                  <VendorCard key={vendor.id} {...vendor} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default VendorShop;
