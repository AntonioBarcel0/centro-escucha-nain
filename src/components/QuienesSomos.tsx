import { Check } from "lucide-react";
import quienesImage from "@/assets/quienes-somos.jpg";

const keyPoints = [
  "Somos voluntarios formados en la relación de ayuda",
  "Ofrecemos nuestro tiempo gratuitamente",
  "Confidencialidad absoluta",
];

const QuienesSomos = () => {
  return (
    <section id="quienes-somos" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-medium">
              <img
                src={quienesImage}
                alt="Equipo de voluntarios del Centro de Escucha Naín"
                className="w-full h-[400px] lg:h-[500px] object-cover"
              />
              {/* Decorative overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-olive-muted/30 rounded-2xl -z-10" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-slate-blue-light/30 rounded-2xl -z-10" />
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <span className="inline-block text-sm font-medium text-olive-light uppercase tracking-wider mb-4">
              Nuestro equipo
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
              Quiénes Somos
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Somos un equipo de voluntarios de la Diócesis de Jaén, formados específicamente 
              en técnicas de escucha activa y acompañamiento emocional. Nuestro propósito es 
              ofrecer un espacio de acogida donde cada persona pueda sentirse comprendida y 
              acompañada en sus momentos más difíciles.
            </p>

            {/* Key Points */}
            <ul className="space-y-4">
              {keyPoints.map((point, index) => (
                <li 
                  key={index}
                  className="flex items-start gap-4 group"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Check size={18} className="text-primary" />
                  </span>
                  <span className="text-foreground font-medium pt-1">
                    {point}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuienesSomos;
