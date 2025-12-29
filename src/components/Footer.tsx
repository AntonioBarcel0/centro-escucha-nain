import { Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <a href="#inicio" className="font-serif text-3xl font-semibold mb-4">
            Naín
          </a>
          
          <p className="text-primary-foreground/80 max-w-md mb-6">
            Centro de Escucha Pastoral de la Diócesis de Jaén. 
            Un espacio de acogida, escucha y esperanza en Úbeda.
          </p>

          {/* Divider */}
          <div className="w-24 h-px bg-primary-foreground/30 mb-6" />

          {/* Copyright */}
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
            <span>© {currentYear} Centro de Escucha Naín.</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:flex items-center gap-1">
              Hecho con <Heart size={14} className="text-red-400" /> en Úbeda
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
