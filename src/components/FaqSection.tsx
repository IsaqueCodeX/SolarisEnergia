import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Como funciona a energia solar fotovoltaica?",
    answer:
      "Os painéis solares captam a luz do sol e convertem em energia elétrica através do efeito fotovoltaico. Um inversor transforma a corrente contínua em corrente alternada, pronta para uso. O excedente é enviado para a rede da concessionária, gerando créditos na sua conta de luz.",
  },
  {
    question: "Quanto custa instalar um sistema solar?",
    answer:
      "O investimento varia de acordo com o consumo energético, tipo de telhado e localização. Para uma residência média (conta de R$ 400-600), o investimento fica entre R$ 15.000 e R$ 25.000. Oferecemos condições de financiamento com parcelas menores que a economia gerada.",
  },
  {
    question: "Existem opções de financiamento?",
    answer:
      "Sim! Trabalhamos com as principais linhas de financiamento do mercado, incluindo bancos parceiros com taxas especiais para energia solar. Em muitos casos, a parcela do financiamento é menor que a economia na conta de luz, ou seja, você já começa economizando desde o primeiro mês.",
  },
  {
    question: "Qual a garantia dos equipamentos?",
    answer:
      "Utilizamos apenas equipamentos Tier 1 (os melhores do mundo). Os painéis possuem garantia de 25 anos de performance (mantendo pelo menos 80% da eficiência) e 12 anos contra defeitos de fabricação. Os inversores possuem garantia de 10 a 15 anos, dependendo do fabricante.",
  },
  {
    question: "Quanto tempo leva a instalação?",
    answer:
      "A instalação física é concluída em 2 a 3 dias para sistemas residenciais. O processo completo, incluindo projeto, aprovação e homologação na concessionária, leva em média 30 a 60 dias. Cuidamos de toda a burocracia para você.",
  },
  {
    question: "O sistema funciona em dias nublados ou chuvosos?",
    answer:
      "Sim! Os painéis geram energia mesmo em dias nublados, apenas com menor eficiência (cerca de 10-25% da capacidade). O sistema é dimensionado para compensar essas variações ao longo do ano, garantindo a economia projetada.",
  },
];

const FaqSection = () => {
  return (
    <section id="faq" className="py-20 md:py-28 bg-background">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <HelpCircle className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-heading font-bold text-sm uppercase tracking-wider">
              Dúvidas Frequentes
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-foreground">
            Perguntas <span className="text-primary">Frequentes</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="max-w-3xl mx-auto"
        >
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:shadow-lg transition-shadow duration-300"
              >
                <AccordionTrigger className="text-left font-heading font-semibold text-foreground hover:text-primary hover:no-underline py-5 text-base">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed pb-5">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FaqSection;
