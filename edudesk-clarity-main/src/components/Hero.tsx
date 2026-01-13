import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/edudesk-hero.jpg";

const Hero = () => {
  const scrollToSpecs = () => {
    document.getElementById("specifications")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center">
      <div className="container mx-auto px-4 py-16 lg:py-24">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Text Content */}
          <div className="order-2 lg:order-1 animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-6">
              Set Meja & Kursi Belajar
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
              EduDesk Set
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-lg">
              Kuat. Ringkas. Siap digunakan setiap hari. Dirancang untuk penggunaan stabil dan tahan lama.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-base px-8">
                Pesan Sekarang
              </Button>
              <Button variant="outline" size="lg" className="text-base px-8">
                Tanya Detail Produk
              </Button>
            </div>
          </div>

          {/* Product Image */}
          <div className="order-1 lg:order-2 animate-fade-up delay-200">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl -rotate-3 scale-105" />
              <img
                src={heroImage}
                alt="EduDesk Set - Meja dan kursi belajar berkualitas"
                className="relative rounded-2xl shadow-card w-full object-cover aspect-[4/3]"
              />
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToSpecs}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
          aria-label="Scroll ke spesifikasi"
        >
          <span className="text-sm font-medium">Lihat Spesifikasi</span>
          <ArrowDown className="w-5 h-5 animate-bounce" />
        </button>
      </div>
    </section>
  );
};

export default Hero;
