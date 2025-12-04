import { Link, useNavigate } from "react-router-dom";
import { Search, Calendar, User, Moon, Sun, Menu } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { useTheme } from "next-themes";

interface VendorNavbarProps {
    onAddEvent?: (event: any) => void;
}

export const VendorNavbar = ({ onAddEvent }: VendorNavbarProps = {}) => {
    const [searchQuery, setSearchQuery] = useState("");
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const navigate = useNavigate();

    const { theme, setTheme, resolvedTheme } = useTheme();

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/vendor/shop?search=${encodeURIComponent(searchQuery)}`);
            setMobileMenuOpen(false);
        }
    };

    return (
        <>
            <nav className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-7xl">
                <div className="bg-card/80 backdrop-blur-xl border border-border rounded-pill shadow-lg px-6 py-3">
                    <div className="flex items-center justify-between gap-6">
                        {/* Left: Logo and ID */}
                        <Link to="/vendors" className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                                VP
                            </div>
                            <div className="hidden md:flex flex-col">
                                <span className="text-sm font-semibold text-foreground">
                                    VendorPortal
                                </span>
                                <span className="text-xs text-muted-foreground">
                                    ID: #VND12345
                                </span>
                            </div>
                        </Link>

                        {/* Center: Search - Desktop only */}
                        <form
                            onSubmit={handleSearch}
                            className="hidden lg:flex flex-1 max-w-md"
                        >
                            <div className="relative w-full">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search vendors, services..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="pl-10 rounded-pill border-border/50 bg-muted/30"
                                />
                            </div>
                        </form>

                        {/* Right: Actions - Desktop */}
                        <div className="hidden lg:flex items-center gap-2">
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleTheme}
                                className="rounded-full"
                            >
                                {theme === "light" ? (
                                    <Moon className="h-5 w-5" />
                                ) : (
                                    <Sun className="h-5 w-5" />
                                )}
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => navigate("/vendor/calendar")}
                                className="rounded-full"
                            >
                                <Calendar className="h-5 w-5" />
                            </Button>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() =>
                                    navigate("/vendor/profile/VND12345")
                                }
                                className="rounded-full"
                            >
                                <User className="h-5 w-5" />
                            </Button>
                        </div>

                        {/* Mobile: Hamburger Menu */}
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMobileMenuOpen(true)}
                            className="lg:hidden rounded-full"
                        >
                            <Menu className="h-5 w-5" />
                        </Button>
                    </div>
                </div>
            </nav>

            {/* Mobile Menu Sheet */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetContent side="top" className="h-[45vh] rounded-b-2xl">
                    <SheetHeader>
                        <SheetTitle>Menu</SheetTitle>
                    </SheetHeader>

                    <div className="mt-6 space-y-6">
                        {/* Mobile Search */}
                        <form onSubmit={handleSearch}>
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Search vendors, services..."
                                    value={searchQuery}
                                    onChange={(e) =>
                                        setSearchQuery(e.target.value)
                                    }
                                    className="pl-10 rounded-pill border-border/50"
                                />
                            </div>
                        </form>

                        {/* Mobile Actions */}
                        <div className="grid grid-cols-3 gap-4">
                            <Button
                                variant="outline"
                                onClick={() => {
                                    toggleTheme();
                                    setMobileMenuOpen(false);
                                }}
                                className="rounded-xl flex flex-col h-20 gap-2"
                            >
                                {theme === "light" ? (
                                    <Moon className="h-5 w-5" />
                                ) : (
                                    <Sun className="h-5 w-5" />
                                )}
                                <span className="text-xs">Theme</span>
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    navigate("/vendor/calendar");
                                    setMobileMenuOpen(false);
                                }}
                                className="rounded-xl flex flex-col h-20 gap-2"
                            >
                                <Calendar className="h-5 w-5" />
                                <span className="text-xs">Calendar</span>
                            </Button>
                            <Button
                                variant="outline"
                                onClick={() => {
                                    navigate("/vendor/profile/VND12345");
                                    setMobileMenuOpen(false);
                                }}
                                className="rounded-xl flex flex-col h-20 gap-2"
                            >
                                <User className="h-5 w-5" />
                                <span className="text-xs">Profile</span>
                            </Button>
                        </div>
                    </div>
                </SheetContent>
            </Sheet>
        </>
    );
};
