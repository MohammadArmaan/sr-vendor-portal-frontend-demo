import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { VendorNavbar } from "@/components/VendorNavbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Star, Calendar, Clock } from "lucide-react";
import { toast } from "sonner";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const vendor = {
    name: "Capture Moments Studio",
    occupation: "Photography",
    description: "Professional photography services with over 10 years of experience. Specializing in weddings, corporate events, and portrait photography. We use state-of-the-art equipment and deliver high-quality edited photos within 2 weeks.",
    images: [
      "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?w=800",
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800",
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=800",
    ],
    advancePrice: 1500,
    rating: 4.8,
    totalRatings: 124,
  };

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) {
      toast.error("Please select date and time");
      return;
    }
    navigate("/vendor/payment/booking-completed");
  };

  return (
    <div className="min-h-screen bg-gradient-muted">
      <VendorNavbar />
      
      <main className="pt-28 px-4 md:px-8 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src={vendor.images[0]}
                  alt="Main"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                {vendor.images.slice(1).map((image, index) => (
                  <div key={index} className="aspect-[4/3] rounded-xl overflow-hidden">
                    <img
                      src={image}
                      alt={`Gallery ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Vendor Details */}
            <div className="space-y-6">
              <div>
                <h1 className="text-4xl font-bold text-foreground mb-2">{vendor.name}</h1>
                <p className="text-xl text-muted-foreground mb-4">{vendor.occupation}</p>
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <Star className="h-5 w-5 fill-accent text-accent" />
                    <span className="text-lg font-medium text-foreground">{vendor.rating}</span>
                  </div>
                  <span className="text-muted-foreground">({vendor.totalRatings} reviews)</span>
                </div>
              </div>

              <Card className="border-border rounded-2xl">
                <CardContent className="p-6">
                  <div className="mb-4">
                    <span className="text-sm text-muted-foreground">Advance Booking Price</span>
                    <p className="text-3xl font-bold text-primary">₹{vendor.advancePrice}</p>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{vendor.description}</p>
                </CardContent>
              </Card>

              {/* Booking Form */}
              <Card className="border-border rounded-2xl">
                <CardContent className="p-6 space-y-4">
                  <h3 className="text-xl font-semibold text-foreground">Book This Vendor</h3>
                  <div>
                    <Label htmlFor="date" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-foreground" />
                      Event Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="rounded-xl mt-2"
                    />
                  </div>
                  <div>
                    <Label htmlFor="time" className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-foreground" />
                      Event Time
                    </Label>
                    <Input
                      id="time"
                      type="time"
                      value={selectedTime}
                      onChange={(e) => setSelectedTime(e.target.value)}
                      className="rounded-xl mt-2"
                    />
                  </div>
                  <Button
                    onClick={handleBooking}
                    className="w-full rounded-pill bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    size="lg"
                  >
                    Book & Pay Advance (₹{vendor.advancePrice})
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetails;
