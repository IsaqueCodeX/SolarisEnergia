import { useState } from "react";
import { motion } from "framer-motion";
import { Calculator, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const CalculatorSection = () => {
  const [billValue, setBillValue] = useState(500);
  const [propertyType, setPropertyType] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const estimatedSavings = Math.round(billValue * 0.92);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!propertyType || !whatsapp.trim()) return;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="contato" className="py-20 md:py-28 bg-gradient-to-br from-primary to-primary/80 relative overflow-hidden">
      {/* Decorative circles */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-secondary/10 -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-secondary/5 translate-y-1/2 -translate-x-1/2" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calculator className="w-6 h-6 text-secondary" />
            <span className="text-secondary font-heading font-bold text-sm uppercase tracking-wider">
              Calculadora Solar
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-primary-foreground">
            Descubra seu potencial de economia agora.
          </h2>
          <p className="mt-4 text-primary-foreground/80 text-lg max-w-xl mx-auto">
            Calculadora rápida. Receba um pré-orçamento em segundos.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-lg mx-auto"
        >
          <form
            onSubmit={handleSubmit}
            className="bg-card rounded-2xl p-8 shadow-2xl space-y-6"
          >
            {/* Bill slider */}
            <div className="space-y-3">
              <Label className="text-foreground font-heading font-semibold">
                Valor médio da sua conta de luz
              </Label>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">
                  R$ {billValue}
                </span>
                <span className="text-sm text-muted-foreground">/mês</span>
              </div>
              <Slider
                value={[billValue]}
                onValueChange={([v]) => setBillValue(v)}
                min={100}
                max={5000}
                step={50}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>R$ 100</span>
                <span>R$ 5.000</span>
              </div>
            </div>

            {/* Estimated savings preview */}
            <div className="bg-muted rounded-xl p-4 flex items-center gap-3">
              <Zap className="w-8 h-8 text-secondary flex-shrink-0" />
              <div>
                <p className="text-sm text-muted-foreground">Economia estimada mensal</p>
                <p className="text-2xl font-bold text-primary">R$ {estimatedSavings}</p>
              </div>
            </div>

            {/* Property type */}
            <div className="space-y-2">
              <Label className="text-foreground font-heading font-semibold">
                Tipo de Imóvel
              </Label>
              <Select value={propertyType} onValueChange={setPropertyType}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="residencial">Residencial</SelectItem>
                  <SelectItem value="comercial">Comercial</SelectItem>
                  <SelectItem value="rural">Rural</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* WhatsApp */}
            <div className="space-y-2">
              <Label className="text-foreground font-heading font-semibold">
                Seu WhatsApp
              </Label>
              <Input
                type="tel"
                placeholder="(00) 00000-0000"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                required
                aria-label="Seu número de WhatsApp"
              />
            </div>

            <Button
              type="submit"
              variant="hero"
              size="lg"
              className="w-full text-base py-6"
              disabled={submitted}
            >
              {submitted ? "✓ Simulação Enviada!" : "Calcular Minha Economia"}
            </Button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default CalculatorSection;
