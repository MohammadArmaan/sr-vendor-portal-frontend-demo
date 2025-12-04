import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import VendorRegistration from "./pages/VendorRegistration";
import VendorDashboard from "./pages/VendorDashboard";
import ProductDetails from "./pages/ProductDetails";
import BookingCompleted from "./pages/BookingCompleted";
import VendorShop from "./pages/VendorShop";
import VendorProfile from "./pages/VendorProfile";
import VendorCalendar from "./pages/VendorCalendar";
import { ThemeProvider } from "./components/ThemeProvider";

const queryClient = new QueryClient();

const App = () => (
    <ThemeProvider>
        <QueryClientProvider client={queryClient}>
            <TooltipProvider>
                <Toaster />
                <Sonner />
                <BrowserRouter>
                    <Routes>
                        <Route
                            path="/"
                            element={<Navigate to="/register" replace />}
                        />
                        <Route
                            path="/register"
                            element={<VendorRegistration />}
                        />
                        <Route path="/vendors" element={<VendorDashboard />} />
                        <Route
                            path="/vendor/products/:id"
                            element={<ProductDetails />}
                        />
                        <Route
                            path="/vendor/payment/booking-completed"
                            element={<BookingCompleted />}
                        />
                        <Route path="/vendor/shop" element={<VendorShop />} />
                        <Route
                            path="/vendor/profile/:uniqueId"
                            element={<VendorProfile />}
                        />
                        <Route
                            path="/vendor/calendar"
                            element={<VendorCalendar />}
                        />
                        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </BrowserRouter>
            </TooltipProvider>
        </QueryClientProvider>
    </ThemeProvider>
);

export default App;
