import { motion } from "framer-motion";
import { ClipboardCheck, PencilRuler, Wrench, Zap } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    title: "Análise Gratuita",
    description: "Avaliamos sua conta de luz e telhado sem compromisso.",
  },
  {
    icon: PencilRuler,
    title: "Projeto Personalizado",
    description: "Engenheiros desenham o sistema ideal para sua necessidade.",
  },
  {
    icon: Wrench,
    title: "Instalação Rápida",
    description: "Equipe certificada instala tudo em 2 a 3 dias, sem sujeira.",
  },
  {
    icon: Zap,
    title: "Ativação e Economia",
    description:
      "Cuidamos da homologação na concessionária. Você só liga e economiza.",
  },
];

const HowItWorksSection = () => {
  return (
    <section id="como-funciona" className="py-20 md:py-28 bg-muted">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Jornada Simplificada{" "}
            <span className="text-secondary">Rumo ao Sol</span>
          </h2>
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connector line - desktop */}
          <div className="hidden md:block absolute top-12 left-[12.5%] right-[12.5%] h-0.5 bg-border" />

          <div className="grid md:grid-cols-4 gap-8 md:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="flex flex-col items-center text-center relative"
              >
                {/* Step number circle */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-card border-2 border-primary flex items-center justify-center mb-6 shadow-lg">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>

                {/* Mobile connector */}
                {i < steps.length - 1 && (
                  <div className="md:hidden w-0.5 h-8 bg-border -mt-3 mb-3" />
                )}

                <span className="text-sm font-bold text-secondary mb-2">
                  Passo {i + 1}
                </span>
                <h3 className="text-lg font-bold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[220px]">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
