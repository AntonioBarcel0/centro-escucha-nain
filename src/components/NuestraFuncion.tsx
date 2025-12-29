import { Ear, Heart, UserRound } from "lucide-react";

const services = [
  {
    icon: Ear,
    title: "Escucha Activa",
    description:
      "Ofrecemos un espacio donde ser escuchado sin juicio. Un lugar seguro para expresar tus emociones y sentirte comprendido.",
  },
  {
    icon: Heart,
    title: "Acompañamiento en el Duelo",
    description:
      "Te ayudamos a procesar la pérdida de seres queridos, acompañándote con paciencia y comprensión en cada etapa del camino.",
  },
  {
    icon: UserRound,
    title: "Atención Individual",
    description:
      "Sesiones privadas en un entorno seguro y confidencial, adaptadas a tus necesidades y a tu propio ritmo.",
  },
];

const NuestraFuncion = () => {
  return (
    <section id="funcion" className="py-20 lg:py-32 bg-cream">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block text-sm font-medium text-olive-light uppercase tracking-wider mb-4">
            Nuestros servicios
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-6 leading-tight">
            Cuál es nuestra función
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Brindamos apoyo emocional y espiritual a través de diferentes formas de acompañamiento, 
            siempre con respeto y confidencialidad.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-background rounded-2xl p-8 shadow-soft hover:shadow-medium hover:-translate-y-2 transition-all duration-300 border border-border/50 hover:border-olive-muted"
            >
              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/15 group-hover:scale-110 transition-all duration-300">
                <service.icon size={32} className="text-primary" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl lg:text-2xl font-semibold text-foreground mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NuestraFuncion;
