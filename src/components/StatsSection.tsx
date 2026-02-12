import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, SunMedium, PiggyBank, Heart } from "lucide-react";

const stats = [
  { value: 500, suffix: "+", label: "Projetos Instalados", icon: Zap },
  { value: 15000, suffix: "+", label: "Painéis Solares", icon: SunMedium },
  { value: 2, prefix: "R$ ", suffix: "M+", label: "Economizados pelos Clientes", icon: PiggyBank },
  { value: 98, suffix: "%", label: "Clientes Satisfeitos", icon: Heart },
];

function useCounter(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    let raf: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, start]);
  return count;
}

const StatItem = ({ stat, index, inView }: { stat: typeof stats[0]; index: number; inView: boolean }) => {
  const count = useCounter(stat.value, 2000, inView);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="text-center"
    >
      <div className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-foreground mb-2">
        {stat.prefix || ""}{count.toLocaleString("pt-BR")}{stat.suffix}
      </div>
      <p className="text-primary-foreground/70 font-medium text-sm md:text-base">{stat.label}</p>
    </motion.div>
  );
};

const StatsSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-16 md:py-20 bg-gradient-to-r from-primary to-primary/85 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 rounded-full bg-secondary blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-56 h-56 rounded-full bg-secondary blur-3xl" />
      </div>
      <div className="container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, i) => (
            <StatItem key={stat.label} stat={stat} index={i} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
