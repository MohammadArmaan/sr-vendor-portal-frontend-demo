import { useState, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const slides = [
  {
    id: 1,
    title: "Professional Event Services",
    subtitle: "Connect with top vendors for your perfect event",
    image:
      "https://plus.unsplash.com/premium_photo-1723478618504-5073576c4570?q=80&w=1600&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Book with Confidence",
    subtitle: "Verified vendors with transparent pricing",
    image:
      "https://images.unsplash.com/photo-1712903276180-eda90d32c182?q=80&w=1600&auto=format&fit=crop", 
  },
  {
    id: 3,
    title: "Seamless Experience",
    subtitle: "Easy booking and secure payment process",
    image:
      "https://images.unsplash.com/photo-1742836531220-40e35e3f4d3f?q=80&w=1600&auto=format&fit=crop", 
  },
];

export const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const navigate = useNavigate()
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isHovering) {
      autoplayRef.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % slides.length);
      }, 5000);
    }

    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [isHovering]);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div
      className="relative w-full h-[400px] sm:h-[500px] rounded-2xl overflow-hidden bg-black"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* SLIDES */}
      {slides.map((slide, index) => {
        const active = index === currentSlide;

        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-700 ${
              active ? "opacity-100 z-10" : "opacity-0 z-0"
            }`}
          >
            {/* IMAGE */}
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />

            {/* DARK OVERLAY */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* TEXT */}
            <div className="absolute inset-0 flex items-center justify-center text-center px-6 z-20">
              <div className="max-w-3xl">
                <h2
                  className={`text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-4 transition-all duration-700 ${
                    active
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  {slide.title}
                </h2>

                <p
                  className={`text-base sm:text-xl text-white/90 transition-all duration-700 delay-100 ${
                    active
                      ? "opacity-100 translate-y-0"
                      : "opacity-0 translate-y-8"
                  }`}
                >
                  {slide.subtitle}
                </p>

                <div
                  className={`mt-6 transition-all duration-700 delay-200 ${
                    active ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <Button className="rounded-full bg-gradient-primary text-primary-foreground px-8 py-6 text-lg shadow-lg hover:opacity-90" onClick={() => navigate('/vendor/shop')}>
                    Explore Vendors
                  </Button>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* LEFT BUTTON */}
      <Button
        variant="ghost"
        size="icon"
        onClick={prevSlide}
        className="absolute z-30 left-4 top-1/2 -translate-y-1/2 rounded-full bg-card/80 backdrop-blur-md shadow-lg hover:bg-card"
      >
        <ChevronLeft className="h-6 w-6 text-foreground" />
      </Button>

      {/* RIGHT BUTTON */}
      <Button
        variant="ghost"
        size="icon"
        onClick={nextSlide}
        className="absolute z-30 right-4 top-1/2 -translate-y-1/2 rounded-full bg-card/80 backdrop-blur-md shadow-lg hover:bg-card"
      >
        <ChevronRight className="h-6 w-6 text-foreground" />
      </Button>

      {/* DOTS */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-30">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "w-8 bg-gradient-primary shadow-md"
                : "w-2 bg-white/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};
