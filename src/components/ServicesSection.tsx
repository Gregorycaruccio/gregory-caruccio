import React, { useRef, useState, useEffect, useCallback } from "react";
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
  iconBorder: string;
  iconColor: string;
  badge?: string;
  badgeBorder?: string;
}

export const ServicesSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);
  const [hasMoved, setHasMoved] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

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
      iconBg: "bg-orange-500/10",
      iconBorder: "border-orange-500/25",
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
      iconBg: "bg-sky-500/10",
      iconBorder: "border-sky-500/25",
      iconColor: "text-sky-400",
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
        "Design Editorial Anti-Canva Pasteurizado",
      ],
      icon: Share2,
      iconBg: "bg-rose-500/10",
      iconBorder: "border-rose-500/25",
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
      iconBg: "bg-purple-500/10",
      iconBorder: "border-purple-500/25",
      iconColor: "text-purple-400",
      badge: "Engajamento Real",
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
      iconBg: "bg-cyan-500/10",
      iconBorder: "border-cyan-500/25",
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
      iconBg: "bg-emerald-500/10",
      iconBorder: "border-emerald-500/25",
      iconColor: "text-emerald-400",
      badge: "Busca Local",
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
      iconBg: "bg-violet-500/10",
      iconBorder: "border-violet-500/25",
      iconColor: "text-violet-400",
      badge: "Sistemas & Apps",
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
      iconBg: "bg-amber-500/10",
      iconBorder: "border-amber-500/25",
      iconColor: "text-amber-400",
      badge: "Estratégia 360°",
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
      iconBg: "bg-indigo-500/10",
      iconBorder: "border-indigo-500/25",
      iconColor: "text-indigo-400",
      badge: "Design Editorial",
    },
  ];

  // Triplicamos a lista para criar o buffer infinito contínuo e sem interrupções
  const infiniteServicos = [...servicos, ...servicos, ...servicos];

  // Garante que o scroll inicial fique posicionado no conjunto central
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    // Inicializa no meio exato após a montagem
    const timer = setTimeout(() => {
      if (el) {
        const singleSetWidth = el.scrollWidth / 3;
        el.scrollLeft = singleSetWidth;
      }
    }, 50);

    return () => clearTimeout(timer);
  }, []);

  // Monitora o scroll contínuo e faz o teletransporte imperceptível nas extremidades
  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    const singleSetWidth = el.scrollWidth / 3;
    if (singleSetWidth <= 0) return;

    // Se chegar muito perto do início, joga para o conjunto do meio
    if (el.scrollLeft < 20) {
      el.scrollLeft += singleSetWidth;
    }
    // Se chegar muito perto do fim, joga de volta para o conjunto do meio
    else if (el.scrollLeft >= singleSetWidth * 2 - 20) {
      el.scrollLeft -= singleSetWidth;
    }
  }, []);

  // Efeito de movimento contínuo infinito suave (auto-scroll) que pausa com hover ou toque
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animationFrameId: number;
    let lastTime = performance.now();

    const step = (time: number) => {
      const delta = time - lastTime;
      lastTime = time;

      if (!isPaused && !isDragging && el) {
        // Velocidade suave de deslocamento (cerca de 25px por segundo)
        el.scrollLeft += (delta * 0.035);
        handleScroll();
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [isPaused, isDragging, handleScroll]);

  // Navegação manual por botões com loop infinito
  const scrollStep = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;

    const cardWidth = 380; // largura aproximada do card + gap
    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });

    // Checa o reposicionamento logo após a animação
    setTimeout(handleScroll, 350);
  };

  // Suporte a Arrastar com Mouse (Click & Drag)
  const handleMouseDown = (e: React.MouseEvent) => {
    const el = containerRef.current;
    if (!el) return;

    setIsDragging(true);
    setHasMoved(false);
    setStartX(e.pageX - el.offsetLeft);
    setScrollLeftState(el.scrollLeft);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const el = containerRef.current;
    if (!el) return;

    const x = e.pageX - el.offsetLeft;
    const walk = (x - startX) * 1.5; // multiplicador de sensibilidade do drag
    if (Math.abs(walk) > 5) {
      setHasMoved(true);
    }
    el.scrollLeft = scrollLeftState - walk;
    handleScroll();
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      id="servicos"
      className="scroll-mt-28 py-20 md:py-28 bg-[#040711] text-white border-t border-slate-800/80 relative overflow-hidden"
    >
      {/* Glow Superior de Profundidade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[400px] bg-blue-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Centralizado */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-4 py-1.5 rounded-full font-bold uppercase tracking-wider mb-5 shadow-sm">
            <span>Soluções Completas de Vendas & Tecnologia</span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Nossos <span className="text-blue-400">Serviços</span>
          </h2>

          <p className="mt-5 text-sm sm:text-base lg:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
            Escalamos seu negócio com tráfego pago de alta performance e automação inteligente com IA. Estratégias comprovadas que geram leads qualificados e aumentam suas vendas.
          </p>

          {/* Chips / Pills de Especialidades */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold">
            <span className="rounded-full border border-blue-500/30 bg-blue-950/40 px-4 py-1.5 text-blue-300 backdrop-blur-sm">
              SEO & GEO: Posicionamento no Google e Motores de IA
            </span>
            <span className="rounded-full border border-indigo-500/30 bg-indigo-950/40 px-4 py-1.5 text-indigo-300 backdrop-blur-sm">
              Consultoria em IA: Diagnóstico, Viabilidade e Piloto Operacional
            </span>
            <span className="rounded-full border border-purple-500/30 bg-purple-950/40 px-4 py-1.5 text-purple-300 backdrop-blur-sm">
              Automação de Conteúdo: Carrosséis e Vídeos Curtos
            </span>
          </div>
        </div>

        {/* Controles do Carrossel Infinito com Setas Direita e Esquerda */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
              Carrossel infinito • Arraste para os lados ou use as setas
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollStep("left")}
              className="h-10 w-10 rounded-full border border-slate-700 bg-[#0A0F1E] text-slate-200 hover:text-white hover:bg-blue-600 hover:border-blue-500 flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer"
              aria-label="Rolar para esquerda"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              onClick={() => scrollStep("right")}
              className="h-10 w-10 rounded-full border border-slate-700 bg-[#0A0F1E] text-slate-200 hover:text-white hover:bg-blue-600 hover:border-blue-500 flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer"
              aria-label="Rolar para direita"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TRILHA DO CARROSSEL INFINITO COM DRAG E CARDS MINIMALISTAS
         ========================================================================= */}
      <div className="relative w-full">
        {/* Sombras de fade suave nas bordas laterais */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-r from-[#040711] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 bottom-0 w-8 sm:w-20 bg-gradient-to-l from-[#040711] to-transparent z-10"
        />

        <div
          ref={containerRef}
          onScroll={handleScroll}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => {
            setIsPaused(false);
            handleMouseUp();
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onTouchStart={() => setIsPaused(true)}
          onTouchEnd={() => setIsPaused(false)}
          className={`flex gap-5 sm:gap-6 overflow-x-auto pb-6 pt-2 select-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-5 sm:px-8 ${
            isDragging ? "cursor-grabbing" : "cursor-grab"
          }`}
        >
          {infiniteServicos.map((servico, idx) => {
            const whatsappServicoHref = `https://wa.me/${SITE_CONFIG.telefoneRaw}?text=Ol%C3%A1%20Gr%C3%A9gory!%20Gostaria%20de%20conversar%20sobre%20o%20servi%C3%A7o%20de%20*${encodeURIComponent(
              servico.nome
            )}*%20para%20minha%20empresa.`;

            const IconComponent = servico.icon;

            return (
              <div
                key={`${servico.id}-${idx}`}
                className="w-[85vw] sm:w-[350px] lg:w-[370px] shrink-0 rounded-3xl border border-slate-800/80 bg-[#070B16] p-6 sm:p-7 flex flex-col justify-between hover:border-blue-500/40 hover:bg-[#0A1020] transition-all duration-200 shadow-xl group"
              >
                <div>
                  {/* Topo do Card Minimalista: Ícone em Squircle e Badge */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`h-11 w-11 rounded-2xl border flex items-center justify-center shadow-inner ${servico.iconBg} ${servico.iconBorder}`}
                    >
                      <IconComponent className={`h-5 w-5 ${servico.iconColor}`} />
                    </div>

                    {servico.badge && (
                      <span className="rounded-full bg-blue-950/70 border border-blue-500/30 px-3 py-1 text-[11px] font-semibold text-blue-300 tracking-tight">
                        {servico.badge}
                      </span>
                    )}
                  </div>

                  {/* Nome do Serviço */}
                  <h3 className="mt-5 font-heading font-extrabold text-xl sm:text-2xl text-white group-hover:text-blue-300 transition-colors tracking-tight">
                    {servico.nome}
                  </h3>

                  {/* Resumo Direto de Impacto */}
                  <p className="mt-3 text-xs sm:text-sm font-medium text-slate-300 leading-relaxed font-sans">
                    {servico.resumo}
                  </p>

                  {/* Descrição Detalhada em Tom Minimalista */}
                  <p className="mt-2.5 text-xs text-slate-400 font-sans leading-relaxed">
                    {servico.descricao}
                  </p>

                  {/* Entregáveis & Destaques com Bullets */}
                  <div className="mt-6 pt-5 border-t border-white/[0.06]">
                    <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-3">
                      ENTREGÁVEIS & DESTAQUES:
                    </span>
                    <ul className="space-y-2">
                      {servico.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start text-xs sm:text-[13px] text-slate-300 font-sans leading-relaxed"
                        >
                          <span className="text-blue-400 font-bold mr-2 select-none">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Botão de Solicitar Proposta (Estilo Exato da Referência) */}
                <div className="mt-6 pt-5 border-t border-white/[0.06]">
                  <a
                    href={whatsappServicoHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      if (hasMoved) {
                        e.preventDefault();
                      }
                    }}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D1426] border border-slate-800 hover:border-blue-500 hover:bg-blue-600 px-5 py-3 text-xs sm:text-sm font-bold text-white transition-all duration-200 group-hover:border-blue-500/70 shadow-sm"
                  >
                    <span>Solicitar Proposta</span>
                    <ArrowRight className="h-4 w-4 text-blue-300 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Rodapé da Seção com Link Direto para o Portfólio */}
      <div className="mx-auto max-w-6xl px-5 sm:px-8 mt-10">
        <div className="text-center pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-400 font-sans">
            Precisa de um pacote integrado com múltiplos serviços?
          </p>
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors"
          >
            <span>Ver Casos Reais no Portfólio</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
