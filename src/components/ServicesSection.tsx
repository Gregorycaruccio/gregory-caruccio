import React, { useRef, useState, useEffect } from "react";
import {
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Target,
  Share2,
  Film,
  Layout,
  Bot,
  MapPin,
  Code2,
  Briefcase,
  Sparkles,
} from "lucide-react";
import { SITE_CONFIG } from "../config/site-config";

interface ServiceItem {
  id: string;
  nome: string;
  resumo: string;
  descricao: string;
  bullets: string[];
  icon: React.ElementType;
  iconBg: string;
  iconColor: string;
  badge?: string;
}

export const ServicesSection: React.FC = () => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const servicos: ServiceItem[] = [
    {
      id: "landing-page",
      nome: "Landing Page + Blog",
      resumo:
        "Páginas de alta conversão para suas campanhas de tráfego pago, aliadas a blogs para geração de tráfego orgânico.",
      descricao:
        "Desenvolvemos landing pages otimizadas para carregamento ultra rápido e conversão de leads, integradas com blogs dinâmicos focados em SEO técnico e autoridade nos motores de busca e de IA.",
      bullets: [
        "Foco em Conversão e Vendas Rápidas",
        "SEO Técnico & GEO para Motores de IA",
        "Performance Extrema em React / Tailwind",
      ],
      icon: Layout,
      iconBg: "bg-orange-500/15 border-orange-500/30",
      iconColor: "text-orange-400",
      badge: "Alta Conversão",
    },
    {
      id: "trafego-pago",
      nome: "Gestão de Tráfego Pago",
      resumo:
        "Campanhas hiperlocais no Meta e Google Ads com foco cirúrgico em conversas no WhatsApp e menor CPL.",
      descricao:
        "Planejamento comercial, segmentação precisa por CEP e cidade, dayparting estratégico (anúncios ativos nos horários de pico) e otimização diária com foco em fechamento e lucro real de caixa.",
      bullets: [
        "Meta Ads & Google Ads Hiperlocal",
        "Dayparting & Otimização Diária de CPL",
        "Foco em Conversas e Pedidos no WhatsApp",
      ],
      icon: Target,
      iconBg: "bg-blue-500/15 border-blue-500/30",
      iconColor: "text-blue-400",
      badge: "Carro-Chefe",
    },
    {
      id: "social-media",
      nome: "Social Media & Autoridade",
      resumo:
        "Gestão estratégica das suas redes sociais com conteúdo que engaja, educa e converte seguidores em clientes.",
      descricao:
        "Calendário editorial completo baseado nos 4 pilares (Educar, Conectar, Vender, Entreter). Criativos autênticos extraídos da sua rotina para gerar confiança imediata e presença dominante no feed.",
      bullets: [
        "Calendário Editorial Estratégico",
        "Posicionamento & Autoridade Digital",
        "Design Editorial Anti-Canva Pasteurisado",
      ],
      icon: Share2,
      iconBg: "bg-rose-500/15 border-rose-500/30",
      iconColor: "text-rose-400",
      badge: "Construção de Marca",
    },
    {
      id: "criacao-conteudo",
      nome: "Criação de Conteúdo & Roteiros",
      resumo:
        "Roteiros persuasivos para Reels, vídeos curtos e criativos gravados direto do seu pátio ou balcão.",
      descricao:
        "Estruturação de ganchos magnéticos nos 3 primeiros segundos, copies com técnicas de retenção e direção prática para gravação no celular, transformando a rotina da sua empresa em anúncios que vendem.",
      bullets: [
        "Ganchos de Alta Retenção (Primeiros 3s)",
        "Roteiros para Reels, TikTok e Stories",
        "Direção e Orientação de Vídeos Nativos",
      ],
      icon: Film,
      iconBg: "bg-purple-500/15 border-purple-500/30",
      iconColor: "text-purple-400",
    },
    {
      id: "automacoes-ia",
      nome: "Automações com IA & SDRs",
      resumo:
        "Agentes inteligentes no WhatsApp que atendem 24/7, qualificam leads e agilizam o fechamento de vendas.",
      descricao:
        "Criação de fluxos inteligentes com IA que tiram dúvidas, solicitam dados, filtram clientes curiosos e entregam os contatos mais quentes prontos para o seu time comercial fechar negócio.",
      bullets: [
        "Atendimento 24/7 no WhatsApp sem Fila",
        "Qualificação Automática de Leads",
        "Integração com CRM e Notificações em Tempo Real",
      ],
      icon: Bot,
      iconBg: "bg-cyan-500/15 border-cyan-500/30",
      iconColor: "text-cyan-400",
      badge: "Inovação",
    },
    {
      id: "google-meu-negocio",
      nome: "Google Meu Negócio & SEO Local",
      resumo:
        "Posicione sua empresa no topo das buscas do Google e do Maps quando clientes locais procurarem seu produto.",
      descricao:
        "Configuração técnica completa, otimização de categorias, palavras-chave locais, publicação de produtos, gestão estratégica de avaliações e relatórios detalhados de chamadas e rotas.",
      bullets: [
        "Destaque no Google Maps & Busca Local",
        "Otimização de Palavras-Chave por Bairro e Cidade",
        "Gestão de Avaliações e Prova Social Forte",
      ],
      icon: MapPin,
      iconBg: "bg-emerald-500/15 border-emerald-500/30",
      iconColor: "text-emerald-400",
    },
    {
      id: "saas-sob-medida",
      nome: "SaaS Sob Medida & Softwares",
      resumo:
        "Desenvolvimento de micro-SaaS, plataformas web e ferramentas digitais personalizadas para seu modelo de negócio.",
      descricao:
        "Criamos sistemas sob medida, comparadores de preços, portais de clientes e dashboards operacionais em React, TypeScript e APIs modernas para automatizar gargalos da sua operação.",
      bullets: [
        "Aplicações Web Modernas em React e Node",
        "Dashboards e Ferramentas Operacionais",
        "Integrações de APIs e Automação de Processos",
      ],
      icon: Code2,
      iconBg: "bg-violet-500/15 border-violet-500/30",
      iconColor: "text-violet-400",
    },
    {
      id: "consultoria-tecnica",
      nome: "Consultoria Técnica de Marketing",
      resumo:
        "Diagnóstico comercial aprofundado, auditoria de processos e acompanhamento estratégico direto com o especialista.",
      descricao:
        "Raio-x completo das suas campanhas, taxas de conversão no balcão e no WhatsApp, identificação de vazamentos de lucro e plano de ação cirúrgico para destravar o crescimento do seu negócio.",
      bullets: [
        "Auditoria Completa de Funil e Campanhas",
        "Análise de Métricas de Caixa Real",
        "Acompanhamento Estratégico Direto com Grégory",
      ],
      icon: Briefcase,
      iconBg: "bg-amber-500/15 border-amber-500/30",
      iconColor: "text-amber-400",
    },
    {
      id: "automacao-conteudo",
      nome: "Automação de Conteúdo & Carrosséis",
      resumo:
        "Produção ágil e sistemática de carrosséis técnicos e designs editoriais para dominar o feed e o LinkedIn.",
      descricao:
        "Criação de carrosséis orientados a retenção e salvamentos, estruturados com base em pesquisas de mercado e temas quentes do seu nicho, garantindo presença consistente e de alto valor.",
      bullets: [
        "Carrosséis de Alta Retenção e Salvamento",
        "Formatos Otimizados para Instagram e LinkedIn",
        "Escala de Produção Visual sem Perda de Qualidade",
      ],
      icon: Sparkles,
      iconBg: "bg-indigo-500/15 border-indigo-500/30",
      iconColor: "text-indigo-400",
    },
  ];

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, []);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = Math.max(340, scrollContainerRef.current.clientWidth * 0.75);
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      setTimeout(checkScroll, 350);
    }
  };

  return (
    <section
      id="servicos"
      className="scroll-mt-28 py-20 md:py-28 bg-[#05070E] text-white border-t border-slate-800/80 relative overflow-hidden"
    >
      {/* Glow Superior Suave de Profundidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-blue-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        
        {/* Header Centralizado Inspirado no Layout de Referência */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-4 py-1.5 rounded-full font-bold uppercase tracking-wider mb-5">
            <span>Soluções Completas de Vendas & Tecnologia</span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Nossos <span className="text-blue-400">Serviços</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base lg:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
            Escalamos seu negócio com tráfego pago de alta performance e automação inteligente com IA. Estratégias comprovadas que geram leads qualificados e aumentam suas vendas.
          </p>

          {/* Chips / Pills de Especialidades no Topo (Estilo Exato da Imagem de Referência) */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold">
            <span className="rounded-full border border-blue-500/40 bg-blue-950/40 px-4 py-1.5 text-blue-300 backdrop-blur-sm">
              SEO & GEO: Posicionamento no Google e Motores de IA
            </span>
            <span className="rounded-full border border-indigo-500/40 bg-indigo-950/40 px-4 py-1.5 text-indigo-300 backdrop-blur-sm">
              Consultoria em IA: Diagnóstico, Viabilidade e Piloto Operacional
            </span>
            <span className="rounded-full border border-purple-500/40 bg-purple-950/40 px-4 py-1.5 text-purple-300 backdrop-blur-sm">
              Automação de Conteúdo: Carrosséis e Vídeos Curtos
            </span>
          </div>
        </div>

        {/* Controles de Navegação do Carrossel (Setas Direita e Esquerda) */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
            Deslize para ver todos os serviços ({servicos.length})
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              disabled={!canScrollLeft}
              className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all ${
                canScrollLeft
                  ? "border-slate-700 bg-slate-900/90 text-white hover:bg-blue-600 hover:border-blue-500 shadow-lg active:scale-95"
                  : "border-slate-800 bg-slate-950/50 text-slate-600 cursor-not-allowed opacity-40"
              }`}
              aria-label="Rolar para esquerda"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={() => scroll("right")}
              disabled={!canScrollRight}
              className={`h-10 w-10 rounded-full border flex items-center justify-center transition-all ${
                canScrollRight
                  ? "border-slate-700 bg-slate-900/90 text-white hover:bg-blue-600 hover:border-blue-500 shadow-lg active:scale-95"
                  : "border-slate-800 bg-slate-950/50 text-slate-600 cursor-not-allowed opacity-40"
              }`}
              aria-label="Rolar para direita"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Trilha do Carrossel com Scroll Suave e Snap */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-5 sm:gap-6 overflow-x-auto pb-6 pt-2 scroll-smooth snap-x snap-mandatory focus:outline-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 px-5 sm:mx-0 sm:px-0"
        >
          {servicos.map((servico) => {
            const whatsappServicoHref = `https://wa.me/${SITE_CONFIG.telefoneRaw}?text=Ol%C3%A1%20Gr%C3%A9gory!%20Gostaria%20de%20conversar%20sobre%20o%20servi%C3%A7o%20de%20*${encodeURIComponent(
              servico.nome
            )}*%20para%20minha%20empresa.`;

            const IconComponent = servico.icon;

            return (
              <div
                key={servico.id}
                className="w-[85vw] sm:w-[360px] lg:w-[380px] shrink-0 snap-start rounded-3xl border border-slate-800/90 bg-[#0B0F19] p-7 sm:p-8 flex flex-col justify-between hover:border-blue-500/50 hover:bg-[#0D1222] transition-all duration-300 shadow-xl group"
              >
                <div>
                  {/* Topo do Card: Ícone em Badge e Badge Opcional */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`h-12 w-12 rounded-2xl border flex items-center justify-center shadow-md ${servico.iconBg}`}
                    >
                      <IconComponent className={`h-6 w-6 ${servico.iconColor}`} />
                    </div>

                    {servico.badge && (
                      <span className="rounded-full bg-blue-950/80 border border-blue-500/30 px-3 py-1 text-[11px] font-bold text-blue-300 tracking-tight">
                        {servico.badge}
                      </span>
                    )}
                  </div>

                  {/* Nome do Serviço */}
                  <h3 className="mt-6 font-heading font-extrabold text-xl sm:text-2xl text-white group-hover:text-blue-300 transition-colors">
                    {servico.nome}
                  </h3>

                  {/* Resumo Direto de Impacto */}
                  <p className="mt-2.5 text-xs sm:text-sm font-semibold text-slate-300 leading-snug">
                    {servico.resumo}
                  </p>

                  {/* Descrição Detalhada */}
                  <p className="mt-3.5 text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                    {servico.descricao}
                  </p>

                  {/* Lista de Bullets com Pontos de Destaque */}
                  <div className="mt-6 pt-5 border-t border-slate-800/80">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500 block mb-3">
                      Entregáveis & Destaques:
                    </span>
                    <ul className="space-y-2">
                      {servico.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed"
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0 mt-2" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Botão de Solicitar Proposta via WhatsApp */}
                <div className="mt-8 pt-5 border-t border-slate-800/80">
                  <a
                    href={whatsappServicoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900/90 border border-slate-700/80 hover:bg-blue-600 hover:border-blue-500 px-5 py-3 text-xs sm:text-sm font-bold text-white transition-all duration-200 group-hover:border-blue-500/70 shadow-sm"
                  >
                    <span>Solicitar Proposta</span>
                    <ArrowRight className="h-4 w-4 text-blue-300 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Rodapé do Carrossel com CTA Rápido */}
        <div className="mt-12 text-center pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400">
            Precisa de um pacote integrado com múltiplos serviços?
          </p>
          <a
            href="#combo-growth"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Conheça nosso plano completo Combo Growth</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
