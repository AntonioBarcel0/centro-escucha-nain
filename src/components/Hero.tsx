import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import heroImage from "@/assets/hero-nature.jpg";

const Hero = () => {
  return (
    <section 
      id="inicio" 
      className="relative min-h-screen flex items-center justify-center pt-16 lg:pt-20"
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/80 via-primary/60 to-slate-blue-dark/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-background/40 via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <div className="animate-fade-in inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cream/20 backdrop-blur-sm border border-cream/30 text-cream mb-8">
            <Heart size={16} className="text-cream" />
            <span className="text-sm font-medium">Centro de Escucha Pastoral · Úbeda</span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up font-serif text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-semibold text-cream leading-tight mb-6 text-balance">
            Escucha, Acompañamiento y Esperanza
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-delayed text-lg sm:text-xl lg:text-2xl text-cream/90 mb-10 max-w-2xl mx-auto leading-relaxed text-balance">
            Un espacio seguro en Úbeda para sanar el dolor de la pérdida
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-up-delayed flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="hero" size="xl" className="min-w-[200px]">
              Hablemos
            </Button>
            <Button 
              variant="ghost" 
              size="xl" 
              className="text-cream/90 hover:text-cream hover:bg-cream/10 min-w-[200px]"
            >
              Conoce más
            </Button>
          </div>

          {/* Subtle indicator */}
          <div className="mt-16 lg:mt-24 animate-fade-in-delayed">
            <p className="text-cream/60 text-sm mb-3">Diócesis de Jaén</p>
            <div className="flex justify-center">
              <div className="w-px h-16 bg-gradient-to-b from-cream/40 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
