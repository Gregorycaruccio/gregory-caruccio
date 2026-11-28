import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  X,
  TrendingUp,
  Check,
  Building2,
  ExternalLink,
  ChevronRight,
  Layers,
  BarChart3,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "../config/site-config";
import { WarpCarousel, WarpCard } from "./ui/warp-carousel";

// Definição dos Serviços com Seus Respectivos Clientes e Casos de Sucesso
interface CaseStudy {
  id: string;
  cliente: string;
  subtitulo: string;
  nicho: string;
  localizacao: string;
  metricas: { label: string; valor: string }[];
  oqueFoiFeito: string;
  resultado: string;
  tags?: string[];
}

interface ServicePortfolio {
  id: string;
  serviceIndex: number;
  nome: string;
  categoria: string;
  badge: string;
  descricaoCurta: string;
  destaqueMetrica: string;
  cor: {
    accent: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    glow: string;
  };
  warpCard: WarpCard;
  cases: CaseStudy[];
}

const PORTFOLIO_DATA: ServicePortfolio[] = [
  {
    id: "trafego-pago",
    serviceIndex: 0,
    nome: "Gestão de Tráfego Pago",
    categoria: "Aquisição & Performance",
    badge: "Meta Ads • Google Ads • Dayparting",
    descricaoCurta:
      "Campanhas hiperlocais calibradas por CEP com Dayparting estrito nos horários de pico comercial. Criativos nativos e roteamento direto para WhatsApp.",
    destaqueMetrica: "CPL R$ 2,50 a R$ 6,50",
    cor: {
      accent: "#38bdf8",
      border: "border-sky-500/40",
      badgeBg: "bg-sky-950/70",
      badgeText: "text-sky-300",
      glow: "rgba(56, 189, 248, 0.2)",
    },
    warpCard: {
      title: "Tráfego Pago\n& Performance",
      value: "01",
      unit: "º",
      footer: "Fleck, Quezia, Contini",
      detail: "slider",
      labels: ["Meta Ads", "Google Ads"],
      numeral: ["#38bdf8", "#0284c7"],
      accent: "#38bdf8",
      glow: "#0284c7",
      mesh: [
        "#022852", "#031e3f", "#031934", "#021831", "#021b36", "#022246",
        "#022345", "#020e1e", "#01040f", "#000416", "#020b31", "#021c57",
        "#01172f", "#01010c", "#03001d", "#0a0f4c", "#112383", "#0b36af",
        "#021142", "#050b47", "#0c2e8f", "#165bd4", "#1675fd", "#167bff",
        "#03288e", "#0438af", "#0d66e7", "#107eec", "#30afff", "#71dcff",
        "#0356e8", "#0259ec", "#0945b0", "#001a49", "#3f7c9d", "#d4ffff",
        "#0365ff", "#0256ea", "#052a87", "#00001f", "#1f4c7b", "#9ee7ff"
      ],
    },
    cases: [
      {
        id: "fleck-pastel",
        cliente: "Fleck Pastel",
        subtitulo: "Sandra & Gerson (Cidreira - RS)",
        nicho: "Gastronomia & Delivery",
        localizacao: "Cidreira - RS",
        tags: ["Meta Ads", "Dayparting Noturno", "Vídeos ASMR"],
        metricas: [
          { label: "CPL Auditado", valor: "R$ 2,50 a R$ 3,80" },
          { label: "Pico Noturno", valor: "+25 a 30 pedidos/noite" },
          { label: "Taxas de App", valor: "0% Eliminadas (Pix)" },
        ],
        oqueFoiFeito:
          "Campanhas com Dayparting estrito no Meta Ads ativadas exclusivamente nos horários de funcionamento (18h às 23h30). Produção de criativos nativos gravados na cozinha: pastel crocante cortado ao meio, queijo esticando e fotos reais de bandejas. Roteamento direto com mensagens rápidas para fechar pedidos via Pix.",
        resultado:
          "CPL médio entre R$ 2,50 e R$ 3,80 por conversa qualificada. Picos consistentes de mais de 25 a 30 pedidos diretos por noite no WhatsApp via Pix, eliminando as taxas de até 27% dos aplicativos de entrega.",
      },
      {
        id: "quezia-imoveis",
        cliente: "Quezia Auler Imóveis",
        subtitulo: "Késia (Cidreira, Salinas & Nazaré - RS)",
        nicho: "Mercado Imobiliário",
        localizacao: "Litoral Norte - RS",
        tags: ["Segmentação POA", "Filtro de Entrada", "Alto Ticket"],
        metricas: [
          { label: "Venda Fechada", valor: "Imóvel R$ 210k Vendido" },
          { label: "CPL Qualificado", valor: "R$ 5,81 a R$ 6,56" },
          { label: "Taxa Clique→WPP", valor: "85,7% Conversão" },
        ],
        oqueFoiFeito:
          "Segmentação geográfica precisa em compradores de Porto Alegre, Canoas e Região Metropolitana (28 a 60 anos) para casas geminadas (R$ 200k/210k) e terrenos a R$ 80k. Roteiros de vídeo com 'Filtro Total' (anunciando valor de entrada nos primeiros 10 segundos para afastar curiosos) e triagem imediata de crédito.",
        resultado:
          "CPL estável de R$ 5,81 a R$ 6,56 com taxa de conversão clique→WhatsApp de 85,7%. Venda real de imóvel de R$ 210.000,00 concluída e confirmada diretamente da campanha, além de visitas presenciais todos os finais de semana.",
      },
      {
        id: "alex-contini",
        cliente: "Alex Contini Multimarcas",
        subtitulo: "Revenda de Seminovos (Tramandaí - RS)",
        nicho: "Revenda de Veículos Seminovos",
        localizacao: "Tramandaí - RS",
        tags: ["Walkaround Real", "Modelo Pré-preenchido", "Giro de Pátio"],
        metricas: [
          { label: "Giro de Pátio", valor: "Estoque Acelerado" },
          { label: "Lead Qualificado", valor: "Modelo Específico" },
          { label: "Comercial", valor: "Troca + Financiamento" },
        ],
        oqueFoiFeito:
          "O estoque dita o tráfego: criativos reais gravados no pátio da loja (vídeos walkaround mostrando lataria e painel, sem molduras genéricas) com mensagem de WhatsApp pré-preenchida trazendo o modelo do carro e intenção de troca ou financiamento.",
        resultado:
          "Aceleração expressiva no giro de seminovos no pátio e redução drástica do custo por comprador qualificado com real intenção de visita presencial e avaliação do veículo.",
      },
    ],
  },
  {
    id: "social-media",
    serviceIndex: 1,
    nome: "Social Media & Conteúdo",
    categoria: "Autoridade & Marca",
    badge: "Método Alfredo Soares • 4 Pilares",
    descricaoCurta:
      "Construção de autoridade autêntica com fotos reais, vídeos nativos de rotina e método de 4 pilares (Educar, Conectar, Vender e Entreter). Sem artes genéricas.",
    destaqueMetrica: "Zero No-Show & Catálogos",
    cor: {
      accent: "#c084fc",
      border: "border-purple-500/40",
      badgeBg: "bg-purple-950/70",
      badgeText: "text-purple-300",
      glow: "rgba(192, 132, 252, 0.2)",
    },
    warpCard: {
      title: "Social Media\n& Autoridade",
      value: "02",
      unit: "º",
      footer: "Agro Salinas, Helfy, Pró Corpo",
      detail: "cross",
      labels: ["4 Pilares", "Autoridade", "WhatsApp"],
      numeral: ["#e2a6ff", "#fff6ff"],
      accent: "#d9a8ff",
      glow: "#62bce8",
      mesh: [
        "#4c2d5f", "#3b2245", "#3e285b", "#33204f", "#381844", "#572571",
        "#644096", "#4f3688", "#8358f6", "#8d54f3", "#5e20ac", "#6e24b7",
        "#482e6d", "#261b48", "#825bf6", "#d48cff", "#d07bff", "#b359ff",
        "#2d1837", "#140a1b", "#2c1d66", "#3a2383", "#693bca", "#8b42ef",
        "#411c5b", "#300753", "#3b006e", "#500f79", "#7e31c1", "#9541f3",
        "#44245a", "#3f0c69", "#6f15b9", "#d17cff", "#e2a3ff", "#a668ff",
        "#4b2f60", "#4d2172", "#6819aa", "#9b48dc", "#965dc9", "#7745c4"
      ],
    },
    cases: [
      {
        id: "agro-salinas",
        cliente: "Agro Salinas",
        subtitulo: "Agropecuária & Pet Shop (Cidreira - RS)",
        nicho: "Agropecuária & Pet Shop",
        localizacao: "Cidreira - RS",
        tags: ["Arquétipo Vizinho", "Catálogo WPP", "+100 Itens"],
        metricas: [
          { label: "Itens Digitalizados", valor: "+100 Produtos" },
          { label: "Canal de Venda", valor: "Catálogo no WhatsApp" },
          { label: "Modelo de Pedido", valor: "Tele-entrega Local" },
        ],
        oqueFoiFeito:
          "Posicionamento sob o arquétipo 'O Vizinho Especialista' ('A agropecuária que conhece seu pet pelo nome'). Digitalização completa de centenas de itens de balcão (rações a granel, medicamentos veterinários e insumos) e estruturação de catálogo dinâmico de tele-entrega rápida pelo WhatsApp.",
        resultado:
          "Criação de um novo canal de vendas recorrente: dezenas de pedidos semanais de rações e medicamentos veterinários enviados direto no WhatsApp para moradores e veranistas do Litoral.",
      },
      {
        id: "helfy-io",
        cliente: "Helfy.io",
        subtitulo: "SaaS Clínico & Saúde Digital (Nacional)",
        nicho: "SaaS & Tecnologia Médica",
        localizacao: "Brasil (Nacional)",
        tags: ["B2B Clínico", "Prontuário Digital", "Geração de Demos"],
        metricas: [
          { label: "Arquétipo Central", valor: "O Copiloto Clínico" },
          { label: "Público Alvo", valor: "Médicos & Clínicas" },
          { label: "Funil Comercial", valor: "Demonstrações Ativas" },
        ],
        oqueFoiFeito:
          "Estratégia dupla de conteúdo sob o arquétipo 'O Copiloto Clínico'. Produção de carrosséis técnicos e posts atacando a dor do tempo perdido com prontuários de papel e glosas médicas, direcionando para agendamento de demonstração do software.",
        resultado:
          "Atração contínua e qualificada de médicos particulares e gestores de clínicas para demonstrações ao vivo do software, posicionando a Helfy.io como solução moderna e segura.",
      },
      {
        id: "pro-corpo",
        cliente: "Espaço Pró Corpo & Academia",
        subtitulo: "Pilates, Estética Facial & Terapias (Litoral RS)",
        nicho: "Saúde, Bem-estar & Estética",
        localizacao: "Litoral RS",
        tags: ["Refúgio do Autocuidado", "Zero No-Show", "Agenda Cheia"],
        metricas: [
          { label: "Agenda Comercial", valor: "Semanas Antecipadas" },
          { label: "Taxa de Presença", valor: "Zero No-Show" },
          { label: "Fidelização", valor: "Turmas Lotadas" },
        ],
        oqueFoiFeito:
          "Estruturação editorial nos 4 Pilares de Conteúdo sob o arquétipo 'O Refúgio do Autocuidado'. Gravação e edição de vídeos de procedimentos reais de estética, acolhimento da nova psicóloga e demonstrações práticas de pilates, humanizando a equipe.",
        resultado:
          "Preenchimento consistente da agenda de procedimentos estéticos e das turmas de pilates com semanas de antecedência, reduzindo o índice de cancelamentos a quase zero.",
      },
    ],
  },
  {
    id: "sites-lps",
    serviceIndex: 2,
    nome: "Sites & Landing Pages",
    categoria: "Desenvolvimento Web",
    badge: "React • Tailwind CSS • Carregamento <1s",
    descricaoCurta:
      "Páginas de altíssima velocidade construídas em código próprio (React + Vite + Tailwind CSS), otimizadas para mobile e focadas em converter cliques em conversas no WhatsApp.",
    destaqueMetrica: "< 1s no 4G Mobile",
    cor: {
      accent: "#34d399",
      border: "border-emerald-500/40",
      badgeBg: "bg-emerald-950/70",
      badgeText: "text-emerald-300",
      glow: "rgba(52, 211, 153, 0.2)",
    },
    warpCard: {
      title: "Sites & LPs\nde Alta Conversão",
      value: "03",
      unit: "º",
      footer: "Renova Face, Salutar, Win",
      detail: "ring",
      labels: ["React", "Tailwind", "Mobile-first"],
      numeral: ["#34d399", "#059669"],
      accent: "#34d399",
      glow: "#059669",
      mesh: [
        "#032800", "#00300f", "#043818", "#022812", "#003515", "#01421b",
        "#024d20", "#012d14", "#001a0a", "#00240d", "#023e19", "#055a26",
        "#033b19", "#001e0c", "#012a10", "#06461c", "#0d632b", "#147c38",
        "#06441b", "#0a5523", "#0e6e30", "#168a3f", "#1ea74d", "#25c25a",
        "#0b5924", "#107231", "#189242", "#22b353", "#34d36b", "#5ce58c",
        "#118037", "#179944", "#23b955", "#00471b", "#3fad6a", "#a3f7c4",
        "#1fb050", "#24bf58", "#12823a", "#00240b", "#1f6e3c", "#86efac"
      ],
    },
    cases: [
      {
        id: "renova-face",
        cliente: "Renova Face • Dra. Sandra",
        subtitulo: "Estética Facial Avançada (Litoral Norte RS)",
        nicho: "Saúde & Estética Facial",
        localizacao: "Litoral Norte RS",
        tags: ["Design Editorial Dark", "Antes/Depois", "Agendamento WPP"],
        metricas: [
          { label: "Velocidade", valor: "< 1s Carregamento" },
          { label: "Design", valor: "Editorial Dark & Clean" },
          { label: "Ação Principal", valor: "Agendamento no WPP" },
        ],
        oqueFoiFeito:
          "Criação de landing page sob medida em React e Tailwind CSS com design editorial escuro de alta autoridade, galeria comparativa de procedimentos e antes/depois explicativos, FAQ de segurança e botão de agendamento rápido via WhatsApp.",
        resultado:
          "Eliminação do abandono de página por lentidão e aumento substancial na taxa de conversão de visitantes vindos de anúncios em agendamentos presenciais confirmados.",
      },
      {
        id: "espaco-salutar",
        cliente: "Espaço Salutar",
        subtitulo: "Clínica Integrativa & Multidisciplinar",
        nicho: "Clínica Multidisciplinar",
        localizacao: "Litoral RS",
        tags: ["Multi-especialidades", "Acolhimento", "Responsivo"],
        metricas: [
          { label: "Estrutura", valor: "100% Responsiva" },
          { label: "Clareza", valor: "Especialidades Mapeadas" },
          { label: "Triagem", valor: "Fluxo Direto no WPP" },
        ],
        oqueFoiFeito:
          "Desenvolvimento de site institucional moderno e acolhedor apresentando a equipe multidisciplinar, catálogo detalhado de especialidades terapêuticas e integração com WhatsApp para triagem e agendamento de consultas.",
        resultado:
          "Presença digital consolidada para acolhimento de pacientes particulares e fechamento de planos de acompanhamento integrativo.",
      },
      {
        id: "win-comunicacao",
        cliente: "Win Comunicação Visual",
        subtitulo: "Fachadas Comerciais & ACM (Litoral Norte RS)",
        nicho: "Comunicação Visual B2B",
        localizacao: "Litoral Norte RS",
        tags: ["B2B Alto Ticket", "Projetos em ACM", "Medição Técnica"],
        metricas: [
          { label: "Perfil do Contrato", valor: "B2B Alto Ticket" },
          { label: "Conversão Física", valor: "Medições Técnicas" },
          { label: "Foco Principal", valor: "Fachadas em ACM" },
        ],
        oqueFoiFeito:
          "Landing page B2B focada em empresários e lojistas que precisam renovar suas fachadas antes do pico de temporada de verão. Portfólio fotográfico de alta densidade destacando projetos executados de fachadas em ACM e letreiros comerciais.",
        resultado:
          "Agendamento constante de visitas técnicas e medições presenciais com empresários de Cidreira, Tramandaí e Imbé, gerando propostas comerciais de alto valor.",
      },
    ],
  },
  {
    id: "automacoes-ia",
    serviceIndex: 3,
    nome: "Automações com IA & Bots",
    categoria: "Inteligência Artificial & Bots",
    badge: "SDR 24/7 • n8n • Triagem Inteligente",
    descricaoCurta:
      "Agentes inteligentes no WhatsApp treinados com o catálogo e regras da sua empresa. Atendem em menos de 10 segundos, qualificam compradores e agilizam o fechamento.",
    destaqueMetrica: "Atendimento 24/7 Ativo",
    cor: {
      accent: "#f59e0b",
      border: "border-amber-500/40",
      badgeBg: "bg-amber-950/70",
      badgeText: "text-amber-300",
      glow: "rgba(245, 158, 11, 0.2)",
    },
    warpCard: {
      title: "Bots com IA\n& Automação WPP",
      value: "04",
      unit: "º",
      footer: "Atendimento 24/7 & SDRs",
      detail: "wave",
      labels: ["IA", "SDR", "24/7"],
      numeral: ["#f59e0b", "#d97706"],
      accent: "#f59e0b",
      glow: "#d97706",
      mesh: [
        "#481e00", "#401901", "#411d01", "#4b2202", "#471e02", "#481c00",
        "#7e3500", "#8c3b00", "#4b2101", "#100600", "#1f0c01", "#391801",
        "#e86b17", "#ff7e25", "#dc5512", "#0e0600", "#090300", "#2f1102",
        "#ffb246", "#ff9033", "#a5450e", "#190a02", "#050200", "#2f1401",
        "#ff962d", "#b14807", "#000000", "#110600", "#3e1902", "#8a3707",
        "#e3630c", "#5d2700", "#3a1900", "#622a00", "#642c06", "#dc5a0b",
        "#c14a05", "#923702", "#ab4205", "#913700", "#652602", "#c04d09"
      ],
    },
    cases: [
      {
        id: "sdr-ia-leads",
        cliente: "Agente SDR Comercial com IA",
        subtitulo: "Triagem Inteligente & Qualificação 24/7",
        nicho: "Operações Comerciais & Vendas",
        localizacao: "Automação Digital",
        tags: ["Qualificação 24/7", "Zero Vácuo", "Integração CRM"],
        metricas: [
          { label: "Tempo de Resposta", valor: "< 10 Segundos" },
          { label: "Disponibilidade", valor: "24h / 7 dias" },
          { label: "Triagem", valor: "Urgência & Porte" },
        ],
        oqueFoiFeito:
          "Desenvolvimento e treinamento de agentes SDR baseados em modelos de IA e fluxos n8n, capazes de entender linguagem natural de clientes, tirar dúvidas sobre o catálogo, qualificar se o lead tem perfil comprador e passar o contato pronto para o consultor humano.",
        resultado:
          "Eliminação total do tempo ocioso e de leads perdidos fora do horário de expediente. Aumento na taxa de agendamentos e reuniões com compradores já aquecidos.",
      },
      {
        id: "catalogo-interativo",
        cliente: "Automação de Catálogo & Cardápio",
        subtitulo: "Envio Dinâmico de Produtos no WhatsApp",
        nicho: "Delivery, Comércio & Varejo",
        localizacao: "Litoral RS & Brasil",
        tags: ["Envio Automático", "Pix Direto", "Facilidade"],
        metricas: [
          { label: "Velocidade", valor: "Instantâneo" },
          { label: "Redução de Fricção", valor: "Menos Cliques" },
          { label: "Retenção", valor: "Pedido Rápido" },
        ],
        oqueFoiFeito:
          "Configuração de fluxos interativos de respostas rápidas que identificam palavras-chave do cliente (cardápio, preço, rações, imóveis) e entregam o arquivo ou link do produto instantaneamente, com opção de pagamento ou direcionamento a um vendedor.",
        resultado:
          "Agilização do tempo de atendimento de 15 minutos para menos de 1 minuto, permitindo atender dezenas de pessoas simultaneamente nos horários de pico.",
      },
    ],
  },
];

export const PortfolioSection: React.FC = () => {
  const [activeServiceIndex, setActiveServiceIndex] = useState<number>(0);
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const activeService = PORTFOLIO_DATA[activeServiceIndex];

  // Gera o link de WhatsApp para o serviço ou caso
  const getWhatsAppServiceHref = (serviceName: string, clienteExemplo?: string) => {
    const text = clienteExemplo
      ? `Olá Grégory! Vi o portfólio de ${serviceName} (caso ${clienteExemplo}) e gostaria de fazer um orçamento para a minha empresa.`
      : `Olá Grégory! Vi seu portfólio de ${serviceName} e gostaria de solicitar um orçamento sob medida para a minha empresa.`;
    return `https://wa.me/${SITE_CONFIG.telefoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const warpCards = PORTFOLIO_DATA.map((s) => s.warpCard);

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 py-20 md:py-28 bg-[#050811] text-white border-t border-slate-800/90 relative overflow-hidden"
    >
      {/* Glows de Fundo da Seção */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/4 w-[650px] h-[650px] bg-blue-600/10 rounded-full blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-10 w-[550px] h-[550px] bg-indigo-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 relative z-10">
        {/* Header Sóbrio e de Alto Impacto */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider mb-4 shadow-sm">
            <Sparkles className="h-3 w-3 text-blue-400" />
            <span>Portfólio & Casos Reais Auditados</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Casos de sucesso divididos por{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-400">
              serviço e resultado.
            </span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            Nada de teorias vazias ou prints maquiados. Conheça o que foi feito na prática em cada frente de atuação — tráfego pago com retorno em caixa, social media com método de autoridade, sites de alta velocidade e automações inteligentes.
          </p>
        </div>

        {/* =========================================================================
            EFEITO VISUAL WARP CAROUSEL 3D (LOUIS STUDIOS COMPONENT)
           ========================================================================= */}
        <div className="mb-14 rounded-3xl border border-white/[0.08] bg-[#070B16]/90 p-4 sm:p-7 relative overflow-hidden shadow-2xl">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-white/[0.08]">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-blue-400" />
              <span className="text-xs font-mono font-bold text-slate-300 uppercase tracking-wider">
                Efeito 3D Interativo de Serviços • Arraste ou selecione o serviço
              </span>
            </div>
            <span className="text-[11px] font-mono text-blue-400/90 bg-blue-950/70 border border-blue-500/30 px-2.5 py-1 rounded-full">
              Serviço {activeServiceIndex + 1} de {PORTFOLIO_DATA.length}: {activeService.nome}
            </span>
          </div>

          {/* Componente Warp Carousel */}
          <div className="relative w-full h-[380px] sm:h-[420px] rounded-2xl overflow-hidden bg-[#03060E] border border-white/[0.05]">
            <WarpCarousel
              cards={warpCards}
              index={activeServiceIndex}
              onIndexChange={(newIdx) => setActiveServiceIndex(newIdx % PORTFOLIO_DATA.length)}
              background="#03060E"
              warp={0.35}
              ariaLabel="Carrossel 3D de serviços de marketing e tecnologia"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        {/* =========================================================================
            BARRA DE SELEÇÃO INTERATIVA DE SERVIÇOS (TABS)
           ========================================================================= */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10">
          {PORTFOLIO_DATA.map((serv, idx) => {
            const isSelected = idx === activeServiceIndex;
            return (
              <button
                key={serv.id}
                onClick={() => setActiveServiceIndex(idx)}
                className={`relative px-4 py-2.5 rounded-xl font-heading text-xs sm:text-sm font-bold transition-all duration-200 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? "bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 text-white shadow-lg shadow-blue-500/30 scale-[1.02]"
                    : "bg-[#090E1D] text-slate-300 hover:text-white hover:bg-[#0E162C] border border-slate-800"
                }`}
              >
                <span>{serv.nome}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {serv.cases.length} {serv.cases.length === 1 ? "caso" : "cases"}
                </span>
              </button>
            );
          })}
        </div>

        {/* =========================================================================
            CONTAINER DO SERVIÇO ATIVO & GRADE DE CLIENTES
           ========================================================================= */}
        <div className="rounded-3xl border border-blue-500/30 bg-[#070A14] p-6 sm:p-9 relative overflow-hidden shadow-2xl">
          {/* Header do Serviço Ativo */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-7 border-b border-white/[0.08]">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider mb-2.5 bg-blue-950/80 border border-blue-500/40 text-blue-300">
                <BarChart3 className="h-3 w-3 text-blue-400" />
                <span>{activeService.badge}</span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                {activeService.nome}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-300 font-sans max-w-2xl leading-relaxed">
                {activeService.descricaoCurta}
              </p>
            </div>

            {/* CTA de Orçamento do Serviço (Sem preços, apenas WhatsApp) */}
            <div className="shrink-0 flex flex-col sm:items-end">
              <span className="text-xs font-mono font-bold text-blue-400 uppercase tracking-wider">
                Investimento sob medida
              </span>
              <a
                href={getWhatsAppServiceHref(activeService.nome)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-all shadow-md shadow-blue-600/25 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Solicitar Orçamento</span>
                <ArrowRight className="h-4 w-4 text-blue-200" />
              </a>
            </div>
          </div>

          {/* Cards dos Clientes Atendidos neste Serviço */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-5">
              <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Clientes atendidos & desafios solucionados:
              </h4>
              <span className="text-[11px] text-slate-400 font-mono">
                Clique no card para abrir o estudo completo
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {activeService.cases.map((c) => (
                <div
                  key={c.id}
                  onClick={() => setSelectedCase(c)}
                  className="rounded-2xl border border-white/[0.08] bg-[#0E1527]/80 hover:bg-[#121B32] hover:border-blue-500/40 p-5 sm:p-6 flex flex-col justify-between transition-all duration-200 group cursor-pointer shadow-md hover:shadow-xl hover:shadow-blue-950/40"
                >
                  <div>
                    {/* Header do Card com Nicho & Local */}
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <span className="text-[11px] font-mono font-bold text-blue-400 bg-blue-950/60 border border-blue-500/30 px-2.5 py-0.5 rounded-full">
                        {c.nicho}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {c.localizacao}
                      </span>
                    </div>

                    <h5 className="font-heading font-extrabold text-lg text-white group-hover:text-blue-300 transition-colors">
                      {c.cliente}
                    </h5>
                    <p className="text-xs text-slate-400 font-medium mt-0.5 mb-4">
                      {c.subtitulo}
                    </p>

                    {/* Métricas Auditadas */}
                    <div className="space-y-1.5 mb-5 bg-[#070A14]/90 p-3 rounded-xl border border-white/[0.05]">
                      {c.metricas.map((m, mIdx) => (
                        <div
                          key={mIdx}
                          className="flex items-center justify-between text-xs"
                        >
                          <span className="text-slate-400 font-medium">
                            {m.label}:
                          </span>
                          <span className="font-mono font-bold text-white text-right">
                            {m.valor}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Resumo do que foi feito */}
                    <p className="text-xs text-slate-300 font-sans leading-relaxed line-clamp-3 mb-4">
                      {c.oqueFoiFeito}
                    </p>
                  </div>

                  {/* Rodapé do Card com Ação */}
                  <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-semibold text-blue-400 group-hover:text-blue-300">
                    <span>Ver detalhes do caso</span>
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          MODAL DETALHADO DO CASO DE SUCESSO (DIALOG)
         ========================================================================= */}
      {selectedCase && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedCase(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border border-blue-500/40 bg-[#090E1D] text-white p-6 sm:p-8 shadow-2xl relative"
          >
            {/* Botão de Fechar */}
            <button
              onClick={() => setSelectedCase(null)}
              className="absolute top-5 right-5 h-9 w-9 flex items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
              aria-label="Fechar"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Cabeçalho do Modal */}
            <div className="pr-12 mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950/80 border border-blue-500/30 px-3 py-1 rounded-full">
                  {selectedCase.nicho}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {selectedCase.localizacao}
                </span>
              </div>
              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                {selectedCase.cliente}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">
                {selectedCase.subtitulo}
              </p>
            </div>

            {/* Métricas Principais Auditadas */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
              {selectedCase.metricas.map((m, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-white/[0.08] bg-[#070A14] p-3.5 text-center"
                >
                  <span className="text-[11px] text-slate-400 font-medium block">
                    {m.label}
                  </span>
                  <span className="text-sm sm:text-base font-heading font-extrabold text-white mt-1 block">
                    {m.valor}
                  </span>
                </div>
              ))}
            </div>

            {/* Corpo do Estudo: O Que Foi Feito */}
            <div className="space-y-5 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
              <div className="rounded-2xl border border-white/[0.06] bg-[#0E1527]/70 p-5">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                  <Check className="h-4 w-4 text-emerald-400" />
                  <span>Estratégia e Execução em Campo</span>
                </h4>
                <p>{selectedCase.oqueFoiFeito}</p>
              </div>

              {/* Resultado Comercial Real */}
              <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-5">
                <h4 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-emerald-400" />
                  <span>Resultado Real em Caixa</span>
                </h4>
                <p className="text-emerald-100 font-medium">
                  {selectedCase.resultado}
                </p>
              </div>
            </div>

            {/* Botões de Ação no Rodapé do Modal */}
            <div className="mt-8 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
              <button
                onClick={() => setSelectedCase(null)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors"
              >
                Fechar
              </button>

              <a
                href={getWhatsAppServiceHref(activeService.nome, selectedCase.cliente)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 px-6 py-2.5 text-xs sm:text-sm font-bold text-white transition-all shadow-md shadow-blue-600/25 hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4 text-blue-200" />
                <span>Quero um resultado parecido</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
