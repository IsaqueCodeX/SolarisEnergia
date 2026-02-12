import { Phone, Mail, Shield } from "lucide-react";
import { scrollToElement } from "@/lib/scroll";
import logo from "@/assets/logo.svg";

const SolarisFooter = () => {
  return (
    <footer className="bg-foreground text-primary-foreground/80 py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Logo & tagline */}
          <div>
            <button onClick={() => scrollToElement("#inicio")} className="flex items-center gap-2 mb-4" aria-label="Voltar ao início">
              <img
                src={logo}
                alt="Solaris Logo"
                className="w-7 h-7"
              />
              <span className="font-heading font-bold text-xl text-primary-foreground">SOLARIS</span>
            </button>
            <p className="text-sm leading-relaxed text-primary-foreground/60">
              Energia solar acessível para residências, comércios e propriedades rurais em todo o Brasil.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Navegação</h4>
            <ul className="space-y-2 text-sm">
              {["Início", "Vantagens", "Como Funciona", "Projetos", "Contato"].map((label) => (
                <li key={label}>
                  <button
                    onClick={() => scrollToElement(`#${label.toLowerCase().replace(/ /g, "-").normalize("NFD").replace(/[\u0300-\u036f]/g, "")}`)}
                    className="hover:text-secondary transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-primary-foreground mb-4">Contato</h4>
            <div className="space-y-3 text-sm">
              <a href="https://wa.me/5500000000000" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Phone className="w-4 h-4" /> (00) 00000-0000
              </a>
              <a href="mailto:contato@solarisenergia.com.br" className="flex items-center gap-2 hover:text-secondary transition-colors">
                <Mail className="w-4 h-4" /> contato@solarisenergia.com.br
              </a>
            </div>
          </div>
        </div>

        {/* Badge */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-sm text-primary-foreground/50">
            <Shield className="w-4 h-4 text-secondary" />
            Equipamentos Tier 1 com 25 anos de garantia de performance.
          </div>
          <p className="text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} Solaris Energia Renovável. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default SolarisFooter;
