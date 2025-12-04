import { VendorNavbar } from "@/components/VendorNavbar";
import { HeroSlider } from "@/components/HeroSlider";
import { VendorCard } from "@/components/VendorCard";
import { Link } from "react-router-dom";

const featuredVendors = [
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
    {
        id: "4",
        name: "Melody Music Band",
        occupation: "Entertainment",
        image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800",
        advancePrice: 1800,
        rating: 4.6,
        totalRatings: 87,
    },
    {
        id: "5",
        name: "Dream Venues",
        occupation: "Venue",
        image: "https://images.unsplash.com/photo-1708606811579-23b18fc48007?w=400",
        advancePrice: 5000,
        rating: 4.9,
        totalRatings: 203,
    },
    {
        id: "6",
        name: "Perfect Planning",
        occupation: "Event Planning",
        image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800",
        advancePrice: 3000,
        rating: 4.8,
        totalRatings: 145,
    },
];

const VendorDashboard = () => {
    return (
        <div className="min-h-screen bg-gradient-muted">
            <VendorNavbar />

            <main className="pt-28 px-4 md:px-8 pb-16">
                <div className="max-w-7xl mx-auto space-y-12">
                    {/* Hero Slider */}
                    <section>
                        <HeroSlider />
                    </section>

                    {/* Featured Vendors */}
                    <section>
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-foreground mb-2">
                                Featured Vendors
                            </h2>
                            <p className="text-muted-foreground">
                                Top-rated professionals ready to make your event
                                perfect
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {featuredVendors.map((vendor) => (
                                <VendorCard key={vendor.id} {...vendor} />
                            ))}
                        </div>
                    </section>

                    {/* Categories Section */}
                    <section>
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-foreground mb-2">
                                Browse by Category
                            </h2>
                            <p className="text-muted-foreground">
                                Find the perfect vendor for your needs
                            </p>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                "Photography",
                                "Decoration",
                                "Catering",
                                "Entertainment",
                                "Venue",
                                "Planning",
                                "Makeup",
                                "Transport",
                            ].map((category) => (
                                <Link to={`/vendor/shop?search=${encodeURIComponent(category.toLowerCase())}`}>
                                    <div
                                        key={category}
                                        className="p-6 rounded-2xl bg-card border border-border hover:shadow-md transition-all duration-300 cursor-pointer group"
                                    >
                                        <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                                            {category}
                                        </h3>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
};

export default VendorDashboard;
