import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

interface VendorCardProps {
    id: string;
    name: string;
    occupation: string;
    image: string;
    advancePrice: number;
    rating: number;
    totalRatings: number;
}

export const VendorCard = ({
    id,
    name,
    occupation,
    image,
    advancePrice,
    rating,
    totalRatings,
}: VendorCardProps) => {
    const navigate = useNavigate();

    return (
        <Link to={`/vendor/products/${id}`}>
            <Card className="group overflow-hidden border-border hover:shadow-lg transition-all duration-300 rounded-2xl">
                <div className="relative overflow-hidden aspect-[4/3]">
                    <img
                        src={image}
                        alt={name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <Badge className="absolute top-3 right-3 bg-card/90 backdrop-blur-sm text-foreground border-border">
                        {occupation}
                    </Badge>
                </div>
                <CardContent className="p-5">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                        {name}
                    </h3>
                    <div className="flex items-center gap-2 mb-3">
                        <div className="flex items-center gap-1">
                            <Star className="h-4 w-4 fill-accent text-accent" />
                            <span className="text-sm font-medium text-foreground">
                                {rating}
                            </span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                            ({totalRatings} reviews)
                        </span>
                    </div>
                    <div className="flex items-baseline gap-2">
                        <span className="text-2xl font-bold text-primary">
                            ₹{advancePrice}
                        </span>
                        <span className="text-sm text-muted-foreground">
                            advance
                        </span>
                    </div>
                </CardContent>
                <CardFooter className="p-5 pt-0">
                    <Button
                        onClick={() => navigate(`/vendor/products/${id}`)}
                        className="w-full rounded-pill bg-gradient-primary hover:shadow-glow transition-all duration-300"
                    >
                        Book Now
                    </Button>
                </CardFooter>
            </Card>
        </Link>
    );
};
