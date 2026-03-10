import { useState, useEffect } from 'react';
import {
  PawPrint as PetIcon,
  Menu,
  X,
  MessageCircle,
  Stethoscope,
  Syringe,
  Home,
  Microscope,
  Activity,
  HeartPulse,
  Check,
  MapPin,
  Phone,
  Clock,
  Instagram,
  Facebook,
  Navigation,
  Scissors
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const WHATSAPP_LINK = "https://api.whatsapp.com/send/?phone=553134954493&text=Gostaria+de+agendar+uma+consulta%21&type=phone_number&app_absent=0";

const WhatsAppIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="currentColor"
  >
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.937 3.659 1.432 5.631 1.433h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);


export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      icon: <Stethoscope className="w-8 h-8" />,
      title: "Consultas",
      description: "Atendimento clínico especializado para rotina e diagnósticos iniciais."
    },
    {
      icon: <Syringe className="w-8 h-8" />,
      title: "Cirurgias",
      description: "Procedimentos cirúrgicos seguros com monitoramento anestésico avançado."
    },
    {
      icon: <Home className="w-8 h-8" />,
      title: "Internação",
      description: "Monitoramento 24 horas em ambiente controlado e confortável."
    },
    {
      icon: <Microscope className="w-8 h-8" />,
      title: "Laboratório",
      description: "Coleta de exames no local para agilidade nos resultados críticos."
    },
    {
      icon: <Activity className="w-8 h-8" />,
      title: "Raio-X",
      description: "Equipamentos digitais de última geração para diagnósticos precisos."
    },
    {
      icon: <HeartPulse className="w-8 h-8" />,
      title: "Ultrassom",
      description: "Exames de ultrassonografia com agendamento rápido ou emergencial."
    },
    {
      icon: <Scissors className="w-8 h-8" />,
      title: "Banho e Tosa",
      description: "Cuidado e estética para seu pet com produtos de alta qualidade e carinho."
    }
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f8f7] text-slate-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      {/* Navigation */}
      <nav className={`fixed top-0 z-50 w-full transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-emerald-100 py-3 shadow-sm' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <img src="/favicon-32x32.png" alt="Logo" className="w-8 h-8 rounded-lg shadow-sm" />
            <span className="text-xl font-extrabold tracking-tight text-slate-900">Cantinho do Animal</span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <button onClick={() => scrollToSection('servicos')} className="hover:text-emerald-600 transition-colors">Serviços</button>
            <button onClick={() => scrollToSection('contato')} className="hover:text-emerald-600 transition-colors">Localização</button>
            <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-full transition-all shadow-md shadow-emerald-200">
              WhatsApp
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden text-slate-900" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-2xl font-bold">
              <button onClick={() => scrollToSection('servicos')} className="text-left py-2 border-b border-slate-100">Serviços</button>
              <button onClick={() => scrollToSection('contato')} className="text-left py-2 border-b border-slate-100">Localização</button>
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 text-white p-4 rounded-2xl flex items-center justify-center gap-3 mt-4">
                <WhatsAppIcon size={24} />
                Falar no WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-600 text-xs font-bold uppercase tracking-widest">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Aberto 24 horas
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-slate-900">
                Cuidado veterinário 24 horas para quem você <span className="text-emerald-500 italic">ama</span>
              </h1>
              <p className="text-lg md:text-xl text-slate-600 max-w-xl leading-relaxed">
                Atendimento completo para cães e gatos a qualquer hora do dia. Uma equipe apaixonada pronta para emergências e consultas de rotina.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-emerald-200 group">
                  <WhatsAppIcon size={28} />
                  Falar no WhatsApp agora
                </a>
                <button
                  onClick={() => scrollToSection('servicos')}
                  className="bg-white border border-slate-200 hover:bg-slate-50 px-8 py-5 rounded-2xl font-bold transition-all"
                >
                  Nossos Serviços
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="aspect-[4/5] md:aspect-square rounded-[2.5rem] bg-slate-200 overflow-hidden shadow-2xl relative">
                <img
                  src="/hero-logo.png"
                  alt="Logo Cantinho do Animal"
                  className="w-full h-full object-contain"
                />
              </div>

            </motion.div>
          </div>
        </div>

        {/* Background elements */}
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-emerald-50/50 rounded-bl-[10rem]"></div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white" id="servicos">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900">Nossos Serviços</h2>
            <p className="text-slate-500 text-lg max-w-2xl mx-auto">Infraestrutura completa para diagnósticos precisos e tratamentos eficazes.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -10 }}
                className="p-10 rounded-3xl border border-slate-100 bg-[#fbfcfb] hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-50 transition-all group"
              >
                <div className="h-16 w-16 rounded-2xl bg-emerald-50 text-emerald-500 flex items-center justify-center mb-8 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4 text-slate-900">{service.title}</h3>
                <p className="text-slate-500 leading-relaxed">{service.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


      {/* Location Section */}
      <section className="py-24 bg-white" id="contato">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div className="space-y-12">
              <h2 className="text-4xl font-black text-slate-900">Onde estamos</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-slate-900">Endereço</p>
                    <p className="text-slate-500 mt-1 leading-relaxed">Avenida General Carlos Guedes, 50<br />Bairro Planalto - Belo Horizonte/MG</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-slate-900">Telefone 24h</p>
                    <p className="text-slate-500 mt-1">(31) 3495-4493</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="h-12 w-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-500 shrink-0">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-slate-900">Horário</p>
                    <p className="text-slate-500 mt-1">Aberto todos os dias, 24 horas</p>
                  </div>
                </div>
              </div>

            </div>

            <div className="rounded-[2.5rem] overflow-hidden h-[500px] border border-slate-100 shadow-2xl relative bg-slate-50 group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3752.548450123456!2d-43.9510123!3d-19.8249!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xa69033306db365%3A0xc3f58a9c370216b!2sAv.%20Gen.%20Carlos%20Guedes%2C%2050%20-%20Planalto%2C%20Belo%20Horizonte%20-%20MG%2C%2031720-500!5e0!3m2!1spt-BR!2sbr!4v1711234567890!5m2!1spt-BR!2sbr"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização Cantinho do Animal"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-white py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12">
            <div className="flex items-center gap-3">
              <img src="/favicon-32x32.png" alt="Logo" className="w-8 h-8 rounded-lg" />
              <span className="text-2xl font-black tracking-tight">Cantinho do Animal</span>
            </div>
            <div className="flex gap-10">
              <a href="https://www.instagram.com/cantinhodoanimalplanalto/" target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                <Instagram size={20} />
                <span className="hidden sm:inline">Instagram</span>
              </a>

              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2">
                <WhatsAppIcon size={20} />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
            <p className="text-sm text-slate-500 font-medium">© 2026 Cantinho do Animal. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>

      {/* Fixed WhatsApp CTA (Mobile) */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-40 md:hidden"
      >
        <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="h-16 w-16 rounded-full bg-emerald-500 text-white shadow-2xl flex items-center justify-center animate-bounce">
          <WhatsAppIcon size={32} />
        </a>
      </motion.div>
    </div>
  );
}
