/* =============================================================
   PublicSite — GymManager Landing Page
   Design: "Clean Authority" — Dark hero + light sections
   Sections: Hero, Stats, Plans, Classes, CTA, Footer
   ============================================================= */

import { useState } from "react";
import { useLocation } from "wouter";
import {
  Dumbbell,
  Check,
  ChevronRight,
  Phone,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
  Star,
  Clock,
  Users,
  Shield,
  Zap,
} from "lucide-react";
import { toast } from "sonner";

const plans = [
  {
    name: "Mensal",
    price: "89,90",
    period: "mês",
    features: ["Acesso livre à academia", "Vestiário completo", "Wi-Fi gratuito", "App do aluno"],
    highlight: false,
  },
  {
    name: "Trimestral",
    price: "239,90",
    period: "trimestre",
    features: ["Tudo do Mensal", "Avaliação física", "Desconto de 11%", "Prioridade nas turmas"],
    highlight: true,
    badge: "Mais Popular",
  },
  {
    name: "Semestral",
    price: "449,90",
    period: "semestre",
    features: ["Tudo do Trimestral", "1 Aula coletiva/semana", "Desconto de 17%", "Congelamento 1x"],
    highlight: false,
  },
  {
    name: "Anual",
    price: "799,90",
    period: "ano",
    features: ["Tudo do Semestral", "Aulas coletivas ilimitadas", "Personal 1x/mês", "Desconto de 26%"],
    highlight: false,
  },
];

const classes = [
  { name: "Spinning", schedule: "Seg/Qua/Sex — 07h", instructor: "Prof. Carlos", spots: 2 },
  { name: "Yoga", schedule: "Ter/Qui — 09h", instructor: "Prof. Ana", spots: 5 },
  { name: "Funcional", schedule: "Seg a Sex — 18h", instructor: "Prof. Marcos", spots: 0 },
  { name: "Pilates", schedule: "Ter/Qui/Sáb — 10h", instructor: "Prof. Juliana", spots: 3 },
  { name: "Zumba", schedule: "Seg/Qua/Sex — 19h", instructor: "Prof. Fernanda", spots: 8 },
  { name: "Musculação", schedule: "Todos os dias", instructor: "Equipe técnica", spots: 99 },
];

const testimonials = [
  { name: "Carla M.", text: "Melhor academia da região! Equipamentos de qualidade e professores atenciosos.", stars: 5 },
  { name: "Ricardo S.", text: "Comecei há 6 meses e já perdi 12kg. A equipe é incrível e muito motivadora.", stars: 5 },
  { name: "Patrícia L.", text: "As aulas de Spinning são fantásticas! Ambiente super acolhedor.", stars: 5 },
];

export default function PublicSite() {
  const [, navigate] = useLocation();
  const [leadForm, setLeadForm] = useState({ name: "", phone: "", email: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 800));
    setSubmitting(false);
    toast.success("Recebemos seu contato! Em breve nossa equipe entrará em touch.");
    setLeadForm({ name: "", phone: "", email: "" });
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A2E]/95 backdrop-blur-sm border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
              <Dumbbell size={16} className="text-white" />
            </div>
            <span className="text-white font-bold text-lg">Academia Fitness Pro</span>
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm text-white/70">
            <a href="#planos" className="hover:text-white transition-colors">Planos</a>
            <a href="#turmas" className="hover:text-white transition-colors">Turmas</a>
            <a href="#contato" className="hover:text-white transition-colors">Contato</a>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="hidden md:block text-sm text-white/70 hover:text-white transition-colors"
            >
              Área do Aluno
            </button>
            <a
              href="#contato"
              className="bg-[#2563EB] hover:bg-blue-500 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors"
            >
              Matricule-se
            </a>
          </div>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="relative min-h-screen bg-[#1A1A2E] flex items-center overflow-hidden pt-16">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)",
            backgroundSize: "40px 40px"
          }} />
        </div>
        {/* Gradient orb */}
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#2563EB]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-blue-400/10 rounded-full blur-2xl" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-24">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-[#2563EB]/20 border border-[#2563EB]/30 text-blue-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-6 uppercase tracking-widest">
              <Zap size={12} /> Academia Premium — Desde 2010
            </div>
            <h1 className="text-5xl sm:text-6xl font-extrabold text-white leading-tight mb-6">
              Transforme seu<br />
              <span className="text-[#2563EB]">corpo e sua vida</span>
            </h1>
            <p className="text-lg text-white/60 mb-8 max-w-xl leading-relaxed">
              Equipamentos de última geração, professores especializados e um ambiente motivador para você alcançar seus objetivos.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contato"
                className="inline-flex items-center justify-center gap-2 bg-[#2563EB] hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-all duration-150 text-base shadow-lg shadow-blue-500/25"
              >
                Começar Agora <ChevronRight size={18} />
              </a>
              <a
                href="#planos"
                className="inline-flex items-center justify-center gap-2 border border-white/20 text-white/80 hover:text-white hover:border-white/40 font-semibold px-8 py-4 rounded-xl transition-all duration-150 text-base"
              >
                Ver Planos
              </a>
            </div>
          </div>
        </div>

        {/* Stats bar */}
        <div className="absolute bottom-0 left-0 right-0 bg-white/5 backdrop-blur-sm border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: <Users size={18} />, value: "1.200+", label: "Alunos Ativos" },
              { icon: <Dumbbell size={18} />, value: "50+", label: "Equipamentos" },
              { icon: <Star size={18} />, value: "4.9★", label: "Avaliação Google" },
              { icon: <Clock size={18} />, value: "5h - 23h", label: "Horário de Funcionamento" },
            ].map(stat => (
              <div key={stat.label} className="flex items-center gap-3">
                <div className="text-[#2563EB]">{stat.icon}</div>
                <div>
                  <p className="text-white font-bold text-lg leading-tight">{stat.value}</p>
                  <p className="text-white/50 text-xs">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIFERENCIAIS ── */}
      <section className="py-20 bg-[#F8F9FB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Por que escolher a Academia Fitness Pro?</h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">Oferecemos muito mais do que uma academia comum</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: <Dumbbell size={24} />, title: "Equipamentos Premium", desc: "Equipamentos das melhores marcas mundiais, renovados regularmente para garantir sua segurança e performance." },
              { icon: <Users size={24} />, title: "Professores Especializados", desc: "Equipe com formação acadêmica e certificações internacionais, sempre prontos para orientar seu treino." },
              { icon: <Shield size={24} />, title: "Ambiente Seguro", desc: "Câmeras de segurança, catraca com biometria e equipe treinada para garantir sua tranquilidade." },
            ].map(item => (
              <div key={item.title} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="w-12 h-12 bg-[#1A1A2E] text-white rounded-xl flex items-center justify-center mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLANOS ── */}
      <section id="planos" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Planos para todos os objetivos</h2>
            <p className="text-gray-500 mt-3">Escolha o plano ideal para você</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {plans.map(plan => (
              <div
                key={plan.name}
                className={`rounded-xl border p-6 flex flex-col ${
                  plan.highlight
                    ? "bg-[#1A1A2E] border-[#1A1A2E] shadow-xl shadow-[#1A1A2E]/20"
                    : "bg-white border-gray-200 shadow-sm hover:shadow-md"
                } transition-shadow`}
              >
                {plan.badge && (
                  <span className="inline-block bg-[#2563EB] text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-widest mb-3 w-fit">
                    {plan.badge}
                  </span>
                )}
                <h3 className={`font-bold text-lg mb-1 ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                  {plan.name}
                </h3>
                <div className="mb-4">
                  <span className={`text-3xl font-extrabold ${plan.highlight ? "text-white" : "text-gray-900"}`}>
                    R$ {plan.price}
                  </span>
                  <span className={`text-sm ml-1 ${plan.highlight ? "text-white/60" : "text-gray-400"}`}>
                    /{plan.period}
                  </span>
                </div>
                <ul className="space-y-2 flex-1 mb-6">
                  {plan.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check size={14} className={plan.highlight ? "text-blue-400" : "text-green-500"} />
                      <span className={plan.highlight ? "text-white/80" : "text-gray-600"}>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#contato"
                  className={`block text-center font-semibold text-sm py-3 rounded-lg transition-colors ${
                    plan.highlight
                      ? "bg-[#2563EB] hover:bg-blue-500 text-white"
                      : "bg-[#1A1A2E] hover:bg-[#2563EB] text-white"
                  }`}
                >
                  Escolher Plano
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TURMAS ── */}
      <section id="turmas" className="py-20 bg-[#F8F9FB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Aulas Coletivas</h2>
            <p className="text-gray-500 mt-3">Diversidade de modalidades para você nunca enjoar</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {classes.map(c => (
              <div key={c.name} className="bg-white rounded-xl border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="font-bold text-gray-900 text-lg">{c.name}</h3>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase ${
                    c.spots === 0 ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                  }`}>
                    {c.spots === 0 ? "Lotada" : `${c.spots} vagas`}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mb-1">{c.schedule}</p>
                <p className="text-xs text-gray-400">{c.instructor}</p>
                <button
                  onClick={() => toast.info("Entre em contato para reservar sua vaga!")}
                  className="mt-4 w-full text-sm font-semibold text-[#2563EB] border border-[#2563EB]/30 hover:bg-blue-50 py-2 rounded-lg transition-colors"
                >
                  Reservar Vaga
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DEPOIMENTOS ── */}
      <section className="py-20 bg-[#1A1A2E]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white">O que nossos alunos dizem</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map(t => (
              <div key={t.name} className="bg-white/5 border border-white/10 rounded-xl p-6">
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: t.stars }).map((_, i) => (
                    <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <p className="text-white/50 text-xs font-semibold">{t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTATO / LEAD ── */}
      <section id="contato" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Pronto para começar?</h2>
              <p className="text-gray-500 mb-8 leading-relaxed">
                Deixe seus dados e nossa equipe entrará em contato para apresentar os planos e agendar sua visita gratuita.
              </p>
              <div className="space-y-4">
                {[
                  { icon: <Phone size={16} />, text: "(11) 3333-4444" },
                  { icon: <Mail size={16} />, text: "contato@academiafitnesspr.com" },
                  { icon: <MapPin size={16} />, text: "Rua das Flores, 123 — São Paulo, SP" },
                  { icon: <Clock size={16} />, text: "Segunda a Sexta: 5h–23h | Sábado: 7h–20h | Domingo: 8h–14h" },
                ].map(item => (
                  <div key={item.text} className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="text-[#2563EB] mt-0.5">{item.icon}</div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-[#F8F9FB] rounded-2xl border border-gray-200 p-8">
              <h3 className="text-lg font-bold text-gray-900 mb-5">Fale conosco</h3>
              <form onSubmit={handleLeadSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Nome Completo *</label>
                  <input
                    type="text"
                    required
                    value={leadForm.name}
                    onChange={e => setLeadForm(p => ({ ...p, name: e.target.value }))}
                    placeholder="Seu nome"
                    className="w-full px-3 py-3 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">WhatsApp *</label>
                  <input
                    type="tel"
                    required
                    value={leadForm.phone}
                    onChange={e => setLeadForm(p => ({ ...p, phone: e.target.value }))}
                    placeholder="(11) 99999-9999"
                    className="w-full px-3 py-3 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">E-mail</label>
                  <input
                    type="email"
                    value={leadForm.email}
                    onChange={e => setLeadForm(p => ({ ...p, email: e.target.value }))}
                    placeholder="seu@email.com"
                    className="w-full px-3 py-3 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  />
                </div>
                <div className="flex items-start gap-2">
                  <input type="checkbox" required id="lgpd-site" className="mt-0.5 cursor-pointer" />
                  <label htmlFor="lgpd-site" className="text-xs text-gray-400 cursor-pointer">
                    Concordo com o armazenamento dos meus dados conforme a LGPD para fins de contato comercial.
                  </label>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#1A1A2E] hover:bg-[#2563EB] disabled:opacity-60 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
                >
                  {submitting ? "Enviando..." : "Quero me Matricular"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#1A1A2E] border-t border-white/10 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 bg-[#2563EB] rounded-lg flex items-center justify-center">
                <Dumbbell size={14} className="text-white" />
              </div>
              <span className="text-white font-bold">Academia Fitness Pro</span>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Instagram size={18} /></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-white/40 hover:text-white transition-colors"><Youtube size={18} /></a>
            </div>
            <p className="text-white/30 text-xs">© 2026 Academia Fitness Pro. Powered by GymManager.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
