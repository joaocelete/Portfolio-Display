import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  Menu, 
  X, 
  ChevronDown, 
  ArrowRight, 
  BarChart3, 
  FileText, 
  LayoutList, 
  DollarSign, 
  Settings, 
  Users,
  MessageSquare,
  ShieldCheck,
  Zap,
  Clock
} from 'lucide-react';

// Assets
import dashboardImg from '@assets/image_1767573271909.png';
import pipelineImg from '@assets/image_1767573339157.png';
import pdfImg from '@assets/image_1767573474693.png';
import financeImg from '@assets/image_1767573401718.png';

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const stagger = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function LandingPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Header */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? 'bg-background/80 backdrop-blur-md border-b border-border py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div className="text-2xl font-bold tracking-tighter flex items-center gap-2">
            <span className="text-primary">Zoom</span> CRM
          </div>
          
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('features')} className="text-sm font-medium hover:text-primary transition-colors">Funcionalidades</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-medium hover:text-primary transition-colors">Como funciona</button>
            <button onClick={() => scrollToSection('pricing')} className="text-sm font-medium hover:text-primary transition-colors">Planos</button>
            <button onClick={() => scrollToSection('faq')} className="text-sm font-medium hover:text-primary transition-colors">FAQ</button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <button onClick={() => setModalOpen(true)} className="px-5 py-2.5 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all shadow-[0_0_20px_rgba(255,210,0,0.3)] hover:shadow-[0_0_30px_rgba(255,210,0,0.5)] transform hover:-translate-y-0.5">
              Ver demonstração
            </button>
          </div>

          <button className="md:hidden text-foreground" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-card border-b border-border overflow-hidden"
            >
              <div className="flex flex-col p-4 gap-4">
                <button onClick={() => scrollToSection('features')} className="text-left font-medium p-2 hover:bg-muted rounded-md">Funcionalidades</button>
                <button onClick={() => scrollToSection('how-it-works')} className="text-left font-medium p-2 hover:bg-muted rounded-md">Como funciona</button>
                <button onClick={() => scrollToSection('pricing')} className="text-left font-medium p-2 hover:bg-muted rounded-md">Planos</button>
                <button onClick={() => scrollToSection('faq')} className="text-left font-medium p-2 hover:bg-muted rounded-md">FAQ</button>
                <button onClick={() => { setModalOpen(true); setMobileMenuOpen(false); }} className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-lg mt-2">
                  Ver demonstração
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-4 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]" />
        </div>

        <div className="container mx-auto max-w-6xl grid lg:grid-cols-2 gap-12 items-center relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="text-left"
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6 border border-primary/20">
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              Novo: Pipeline Kanban 2.0
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              O CRM feito sob medida para <span className="gradient-text">Comunicação Visual</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-lg md:text-xl text-muted-foreground mb-8 leading-relaxed max-w-xl">
              Do primeiro "oi" ao PDF, produção e financeiro. Um sistema único que centraliza orçamentos por m², pipeline e controle de caixa.
            </motion.p>
            
            <motion.ul variants={fadeIn} className="space-y-3 mb-8">
              {[
                "Orçamento por m², preço fixo ou serviço",
                "PDF profissional com layout personalizável",
                "Pipeline Kanban do Lead à Entrega",
                "Financeiro integrado com produção"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground/90">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Check className="w-4 h-4" />
                  </div>
                  {item}
                </li>
              ))}
            </motion.ul>
            
            <motion.div variants={fadeIn} className="flex flex-col sm:flex-row gap-4">
              <button onClick={() => setModalOpen(true)} className="px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/30 flex items-center justify-center gap-2">
                Quero ver uma demonstração <ArrowRight className="w-5 h-5" />
              </button>
              <button onClick={() => scrollToSection('how-it-works')} className="px-8 py-4 bg-card border border-border text-foreground font-semibold text-lg rounded-xl hover:bg-muted transition-all flex items-center justify-center gap-2">
                Ver como funciona (2 min)
              </button>
            </motion.div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50 bg-card/50 backdrop-blur-sm group">
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent z-10 pointer-events-none" />
              <img src={dashboardImg} alt="Zoom CRM Dashboard" className="w-full h-auto transform transition-transform duration-700 group-hover:scale-105" />
              
              {/* Floating Badge */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute bottom-6 left-6 z-20 bg-card/90 backdrop-blur-md p-4 rounded-xl border border-border shadow-xl flex items-center gap-4 max-w-xs"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-bold">Faturamento Hoje</p>
                  <p className="text-xl font-bold text-foreground">R$ 10.847,02</p>
                </div>
              </motion.div>
            </div>
            
            {/* Decoration */}
            <div className="absolute -z-10 -bottom-10 -right-10 w-64 h-64 bg-primary/20 rounded-full blur-[80px]" />
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-12"
          >
            Você não perde vendas por falta de cliente. <br />
            <span className="text-red-400">Você perde por falta de processo.</span>
          </motion.h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: MessageSquare, title: "WhatsApp Caótico", desc: "Orçamentos perdidos em meio a conversas pessoais." },
              { icon: LayoutList, title: "Planilhas Confusas", desc: "Nunca sabe o que foi cobrado ou o que está pendente." },
              { icon: Clock, title: "Follow-up Esquecido", desc: "Cliente esfria porque ninguém lembrou de cobrar." },
              { icon: DollarSign, title: "Financeiro Cego", desc: "Mistura caixa da empresa com dinheiro pessoal." }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-xl bg-background border border-border hover:border-red-500/30 transition-colors group"
              >
                <div className="w-12 h-12 rounded-lg bg-red-500/10 text-red-500 flex items-center justify-center mb-4 mx-auto group-hover:bg-red-500/20 transition-colors">
                  <item.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="mt-12 text-xl font-medium"
          >
            O <span className="text-primary font-bold">Zoom CRM</span> organiza esse caos em um fluxo único.
          </motion.p>
        </div>
      </section>

      {/* Transformation (Before/After) */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <h2 className="text-3xl font-bold">Transforme sua operação</h2>
            <div className="space-y-6">
              {[
                { before: "Orçamento inconsistente", after: "Cálculo exato e padronizado" },
                { before: "Follow-up esquecido", after: "Pipeline com timeline automática" },
                { before: "Produção no grito", after: "Kanban visual de status" },
                { before: "Financeiro confuso", after: "Entradas, saídas e previsões claras" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border">
                  <div className="flex-1 text-center md:text-left">
                    <p className="text-sm text-red-400 line-through mb-1 opacity-70">{item.before}</p>
                    <div className="hidden md:block h-px w-full bg-border my-2"></div>
                  </div>
                  <div className="bg-background border border-border p-2 rounded-full">
                    <ArrowRight className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div className="flex-1 text-center md:text-right">
                    <p className="text-base font-bold text-green-400">{item.after}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] rounded-full" />
            <img src={pipelineImg} alt="Pipeline Transformation" className="relative z-10 rounded-xl shadow-2xl border border-border" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tudo o que uma CV precisa</h2>
            <p className="text-muted-foreground">Funcionalidades pensadas especificamente para o dia a dia de fachadas, adesivos e sinalização.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Orçamentos Inteligentes", 
                desc: "Cálculo automático por m², unidades ou serviços. Gere propostas em segundos.",
                icon: FileText,
                image: pdfImg
              },
              { 
                title: "Pipeline Visual", 
                desc: "Arraste e solte negociações. Saiba exatamente onde cada cliente está.",
                icon: BarChart3,
                image: pipelineImg
              },
              { 
                title: "Financeiro Integrado", 
                desc: "Controle de sinal, pagamentos parciais e fluxo de caixa real.",
                icon: DollarSign,
                image: financeImg
              },
              { 
                title: "Produção Organizada", 
                desc: "Kanban de produção. Do 'Aguardando Arte' até 'Instalado'.",
                icon: Settings,
                image: dashboardImg
              },
              { 
                title: "Base de Clientes", 
                desc: "Histórico completo de pedidos, arquivos e conversas.",
                icon: Users,
                image: dashboardImg // Placeholder, reuse dashboard for now
              },
              { 
                title: "PDF Profissional", 
                desc: "Envie links ou PDFs automáticos com a sua marca e condições.",
                icon: ShieldCheck,
                image: pdfImg
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-background rounded-2xl border border-border overflow-hidden hover:border-primary/50 transition-colors group flex flex-col h-full"
              >
                <div className="p-6 pb-0 flex-1">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
                <div className="mt-6 border-t border-border bg-card/50 overflow-hidden h-48 relative">
                  <img src={feature.image} alt={feature.title} className="w-full h-full object-cover object-top opacity-90 transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how-it-works" className="py-20 container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-16">Como funciona na prática</h2>
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-[19px] md:left-1/2 top-0 bottom-0 w-0.5 bg-border md:-translate-x-1/2" />
          
          {[
            { step: 1, title: "Configure sua empresa", desc: "Logo, dados fiscais e tabela de preços." },
            { step: 2, title: "Receba o contato", desc: "Cadastre o cliente e inicie uma negociação no Kanban." },
            { step: 3, title: "Gere o orçamento", desc: "Insira medidas (m²) e acabamentos. O sistema calcula." },
            { step: 4, title: "Envie o PDF", desc: "Link direto no WhatsApp do cliente com um clique." },
            { step: 5, title: "Aprove e Produza", desc: "Cliente aprovou? Mova para produção e gere ordem de serviço." },
            { step: 6, title: "Receba", desc: "Registre entrada de sinal e programe o restante." }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`relative flex items-center mb-12 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="hidden md:block w-1/2" />
              <div className="absolute left-0 md:left-1/2 w-10 h-10 rounded-full bg-card border-4 border-primary z-10 md:-translate-x-1/2 flex items-center justify-center font-bold text-primary text-sm shadow-[0_0_15px_rgba(255,210,0,0.4)]">
                {item.step}
              </div>
              <div className="w-full md:w-1/2 pl-16 md:pl-0 md:px-10">
                <div className="bg-card border border-border p-6 rounded-xl hover:bg-card/80 transition-colors">
                  <h3 className="text-lg font-bold text-primary mb-1">{item.title}</h3>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-card/30 border-y border-border/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Planos que cabem no bolso</h2>
            <p className="text-muted-foreground">Escolha o melhor para o seu momento.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Start */}
            <div className="bg-background border border-border p-8 rounded-2xl flex flex-col relative overflow-hidden">
              <h3 className="text-xl font-bold mb-2">Start</h3>
              <p className="text-muted-foreground text-sm mb-6">Para quem está começando agora.</p>
              <div className="text-4xl font-bold mb-6">R$ 97<span className="text-base font-normal text-muted-foreground">/mês</span></div>
              <button onClick={() => setModalOpen(true)} className="w-full py-3 border border-primary text-primary font-bold rounded-lg hover:bg-primary/10 transition-colors mb-8">
                Começar Grátis
              </button>
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Até 2 usuários</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> 50 Orçamentos/mês</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Pipeline básico</li>
                <li className="flex items-center gap-3 text-sm text-muted-foreground"><X className="w-4 h-4" /> Sem financeiro</li>
              </ul>
            </div>

            {/* Pro - Featured */}
            <div className="bg-card border border-primary/50 p-8 rounded-2xl flex flex-col relative shadow-[0_0_30px_rgba(255,210,0,0.1)] scale-105 z-10">
              <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-bl-lg">MAIS POPULAR</div>
              <h3 className="text-xl font-bold mb-2 text-primary">Pro</h3>
              <p className="text-muted-foreground text-sm mb-6">Para empresas em crescimento.</p>
              <div className="text-4xl font-bold mb-6">R$ 197<span className="text-base font-normal text-muted-foreground">/mês</span></div>
              <button onClick={() => setModalOpen(true)} className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-colors mb-8 shadow-lg">
                Assinar Pro
              </button>
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Até 5 usuários</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Orçamentos Ilimitados</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Financeiro Completo</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Pipeline Avançado</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> PDF Personalizado</li>
              </ul>
            </div>

            {/* Premium */}
            <div className="bg-background border border-border p-8 rounded-2xl flex flex-col">
              <h3 className="text-xl font-bold mb-2">Premium</h3>
              <p className="text-muted-foreground text-sm mb-6">Para grandes operações.</p>
              <div className="text-4xl font-bold mb-6">R$ 397<span className="text-base font-normal text-muted-foreground">/mês</span></div>
              <button onClick={() => setModalOpen(true)} className="w-full py-3 border border-border text-foreground font-bold rounded-lg hover:bg-muted transition-colors mb-8">
                Falar com Vendas
              </button>
              <ul className="space-y-4 flex-1">
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Usuários Ilimitados</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Tudo do Pro</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> Onboarding Assistido</li>
                <li className="flex items-center gap-3 text-sm"><Check className="w-4 h-4 text-primary" /> API de Integração</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 container mx-auto px-4 max-w-3xl">
        <h2 className="text-3xl font-bold text-center mb-12">Perguntas Frequentes</h2>
        <div className="space-y-4">
          {[
            { q: "Precisa instalar alguma coisa?", a: "Não. O Zoom CRM é 100% online. Você acessa pelo navegador do computador ou celular." },
            { q: "Funciona no celular?", a: "Sim, o sistema é responsivo e adaptado para telas menores." },
            { q: "Consigo colocar minha logo no PDF?", a: "Sim! Você configura logo, cores e dados da empresa no cabeçalho do orçamento." },
            { q: "Faz orçamento por metro quadrado?", a: "Sim. Você cadastra o material (ex: Lona), define o preço do m², e na hora do orçamento só coloca Altura x Largura. O sistema calcula sozinho." }
          ].map((item, i) => (
            <div key={i} className="border border-border rounded-lg overflow-hidden bg-card/50">
              <details className="group">
                <summary className="flex justify-between items-center font-medium cursor-pointer list-none p-4 hover:bg-card transition-colors">
                  <span>{item.q}</span>
                  <span className="transition group-open:rotate-180">
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </summary>
                <div className="text-muted-foreground text-sm p-4 pt-0 leading-relaxed border-t border-border/50 bg-background/50">
                  {item.a}
                </div>
              </details>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-primary text-primary-foreground text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-black">
            Pare de improvisar. Vire uma operação profissional.
          </h2>
          <p className="text-lg md:text-xl text-black/80 mb-10 max-w-2xl mx-auto">
            Junte-se a centenas de empresas de comunicação visual que organizaram a casa com o Zoom CRM.
          </p>
          <button onClick={() => setModalOpen(true)} className="px-10 py-5 bg-black text-white font-bold text-xl rounded-xl hover:scale-105 transition-transform shadow-2xl">
            Quero ver uma demonstração
          </button>
          <p className="mt-4 text-sm text-black/60 font-medium">Sem compromisso. Teste gratuito de 7 dias.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 bg-background border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="text-xl font-bold tracking-tighter flex items-center gap-2 mb-6">
                <span className="text-primary">Zoom</span> CRM
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                A plataforma líder em gestão para empresas de comunicação visual no Brasil. Do orçamento à instalação.
              </p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6">Produto</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-primary transition-colors">Funcionalidades</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-primary transition-colors">Como Funciona</button></li>
                <li><button onClick={() => scrollToSection('pricing')} className="hover:text-primary transition-colors">Planos e Preços</button></li>
                <li><a href="#" className="hover:text-primary transition-colors">Demonstração</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Suporte</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">Central de Ajuda</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">WhatsApp Suporte</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Status do Sistema</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Blog Zoom</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Segurança e Confiança</h4>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                  <ShieldCheck className="w-5 h-5 text-green-500" />
                  <div className="text-xs">
                    <p className="font-bold text-foreground">Dados Criptografados</p>
                    <p className="text-muted-foreground">Padrão Bancário SSL</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  <div className="text-xs">
                    <p className="font-bold text-foreground">LGPD Compliant</p>
                    <p className="text-muted-foreground">100% Seguro no Brasil</p>
                  </div>
                </div>
                <div className="flex gap-4 grayscale opacity-50 hover:opacity-100 transition-opacity">
                  <div className="h-8 w-12 bg-muted rounded flex items-center justify-center text-[8px] font-bold">PIX</div>
                  <div className="h-8 w-12 bg-muted rounded flex items-center justify-center text-[8px] font-bold">VISA</div>
                  <div className="h-8 w-12 bg-muted rounded flex items-center justify-center text-[8px] font-bold">MASTER</div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex flex-col items-center md:items-start gap-2">
              <div className="text-sm text-muted-foreground">
                © 2026 Zoom CRM. CNPJ: 00.000.000/0001-00. Feito com ❤️ no Brasil.
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Termos de Uso</a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacidade</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
            onClick={() => setModalOpen(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-card border border-border rounded-2xl p-8 max-w-md w-full shadow-2xl relative"
              onClick={e => e.stopPropagation()}
            >
              <button onClick={() => setModalOpen(false)} className="absolute top-4 right-4 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
              
              <div className="text-center mb-6">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary mx-auto mb-4">
                  <Zap className="w-6 h-6" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Agendar Demonstração</h3>
                <p className="text-muted-foreground text-sm">Preencha abaixo para receber o contato de um consultor.</p>
              </div>

              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert("Obrigado! Entraremos em contato em breve."); setModalOpen(false); }}>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase mb-1 block">Nome</label>
                  <input type="text" required className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Seu nome" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase mb-1 block">Empresa</label>
                  <input type="text" required className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Nome da sua empresa" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground uppercase mb-1 block">WhatsApp</label>
                  <input type="tel" required className="w-full bg-background border border-border rounded-lg px-4 py-2.5 focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="(00) 00000-0000" />
                </div>
                <button type="submit" className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-lg hover:bg-primary/90 transition-colors mt-2">
                  Solicitar Contato
                </button>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
