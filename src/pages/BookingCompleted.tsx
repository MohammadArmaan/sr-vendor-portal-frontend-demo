import { VendorNavbar } from "@/components/VendorNavbar";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Calendar, Clock, CreditCard } from "lucide-react";
import { useNavigate } from "react-router-dom";

const BookingCompleted = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-muted">
      <VendorNavbar />
      
      <main className="pt-28 px-4 md:px-8 pb-16">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-24 h-24 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-16 w-16 text-success" />
            </div>
            <h1 className="text-4xl font-bold text-foreground mb-2">Booking Confirmed!</h1>
            <p className="text-xl text-muted-foreground">
              Your vendor has been successfully booked
            </p>
          </div>

          <Card className="border-border rounded-2xl shadow-lg mb-6">
            <CardContent className="p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-semibold text-foreground mb-4">Booking Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Vendor</span>
                    <span className="font-medium text-foreground">Capture Moments Studio</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground">Service</span>
                    <span className="font-medium text-foreground">Photography</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Event Date
                    </span>
                    <span className="font-medium text-foreground">December 25, 2024</span>
                  </div>
                  <div className="flex justify-between items-center pb-3 border-b border-border">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <Clock className="h-4 w-4" />
                      Event Time
                    </span>
                    <span className="font-medium text-foreground">10:00 AM</span>
                  </div>
                  <div className="flex justify-between items-center pt-3">
                    <span className="text-muted-foreground flex items-center gap-2">
                      <CreditCard className="h-4 w-4" />
                      Advance Paid
                    </span>
                    <span className="text-2xl font-bold text-success">₹1,500</span>
                  </div>
                </div>
              </div>

              <div className="bg-muted/50 rounded-xl p-4">
                <h3 className="font-semibold text-foreground mb-2">What's Next?</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• You will receive a confirmation email shortly</li>
                  <li>• The vendor will contact you within 24 hours</li>
                  <li>• Remaining payment can be made after the event</li>
                  <li>• Check your calendar for event reminders</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button
              onClick={() => navigate("/vendors")}
              variant="outline"
              className="flex-1 rounded-pill"
              size="lg"
            >
              Back to Home
            </Button>
            <Button
              onClick={() => navigate("/vendor/calendar")}
              className="flex-1 rounded-pill bg-gradient-primary"
              size="lg"
            >
              View Calendar
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookingCompleted;
