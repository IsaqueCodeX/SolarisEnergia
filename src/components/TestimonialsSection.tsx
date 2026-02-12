import { motion } from "framer-motion";
import { Star } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.jpg";
import testimonial2 from "@/assets/testimonial-2.jpg";
import testimonial3 from "@/assets/testimonial-3.jpg";

const testimonials = [
  {
    name: "Carlos Mendes",
    role: "Empresário, São Paulo",
    image: testimonial1,
    stars: 5,
    text: "A Solaris transformou nossa empresa. Reduzimos a conta de luz de R$ 8.000 para R$ 600 por mês. O retorno do investimento veio em menos de 3 anos.",
  },
  {
    name: "Ana Paula Ferreira",
    role: "Proprietária, Belo Horizonte",
    image: testimonial2,
    stars: 5,
    text: "Desde a instalação, minha conta de luz caiu de R$ 450 para R$ 30. A equipe foi super profissional e o processo todo foi muito simples.",
  },
  {
    name: "José Antônio Silva",
    role: "Produtor Rural, Goiás",
    image: testimonial3,
    stars: 5,
    text: "Conseguimos autossuficiência energética na fazenda. A economia nos permitiu investir em novas áreas de produção. Recomendo demais!",
  },
];

const Stars = ({ count }: { count: number }) => (
  <div className="flex gap-1">
    {Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < count ? "text-secondary fill-secondary" : "text-border"}`}
      />
    ))}
  </div>
);

const TestimonialsSection = () => {
  return (
    <section className="py-20 md:py-28 bg-muted">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            O que nossos <span className="text-primary">clientes</span> dizem
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="bg-card rounded-xl border border-border p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Stars count={t.stars} />
              <p className="mt-4 text-muted-foreground leading-relaxed text-sm">
                "{t.text}"
              </p>
              <div className="mt-6 flex items-center gap-3">
                <img
                  src={t.image}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-heading font-bold text-foreground text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
