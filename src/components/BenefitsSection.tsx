import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { DollarSign, TrendingUp, Leaf } from "lucide-react";

const benefits = [
  {
    icon: DollarSign,
    title: "Economia Imediata",
    description:
      "O investimento se paga em poucos anos. Depois, é praticamente lucro puro por décadas.",
  },
  {
    icon: TrendingUp,
    title: "Valorização do Imóvel",
    description:
      "Casas com sistema solar fotovoltaico instalado valorizam até 10% no mercado imobiliário.",
  },
  {
    icon: Leaf,
    title: "Sustentabilidade Real",
    description:
      "Gere energia limpa, sem poluentes, e contribua diretamente para um planeta mais verde.",
  },
];

const BenefitsSection = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  return (
    <section ref={ref} id="vantagens" className="py-20 md:py-28 bg-background overflow-hidden">
      <div className="container">
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Por que mudar para a{" "}
            <span className="text-primary">SOLARIS</span>?
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {benefits.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.2, ease: "easeOut" }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group bg-card rounded-xl border border-border p-8 text-center shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300"
              >
                <b.icon className="w-8 h-8 text-primary" />
              </motion.div>
              <h3 className="text-xl font-bold text-foreground mb-3">{b.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{b.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;
