import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Target,
  Share2,
  Layout,
  Bot,
  MapPin,
  Code2,
  Film,
  Briefcase,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Check,
  TrendingUp,
  MessageCircle,
  ArrowRight,
  ExternalLink,
  ShieldCheck,
  Layers,
} from "lucide-react";
import { SITE_CONFIG } from "../config/site-config";

// Tipagem dos Casos de Sucesso Auditados
export interface PortfolioCase {
  id: string;
  cliente: string;
  subtitulo: string;
  nicho: string;
  localizacao: string;
  tags: string[];
  metricas: { label: string; valor: string }[];
  oqueFoiFeito: string;
  resultado: string;
}

// Tipagem de Cada Serviço no Portfólio
export interface PortfolioService {
  id: string;
  nome: string;
  categoria: string;
  badge: string;
  resumo: string;
  destaques: string[];
  icon: React.ElementType;
  iconBg: string;
  iconBorder: string;
  iconColor: string;
  cases: PortfolioCase[];
}

export const PORTFOLIO_SERVICES: PortfolioService[] = [
  {
    id: "trafego-pago",
    nome: "Gestão de Tráfego Pago",
    categoria: "Aquisição & Performance",
    badge: "3 Cases Auditados",
    resumo:
      "Campanhas hiperlocais calibradas por CEP no Meta e Google Ads. Criativos autênticos e roteamento direto no WhatsApp.",
    destaques: [
      "Fleck Pastel (+25 pedidos/noite)",
      "Quezia Imóveis (R$ 715k em vendas)",
      "Alex Contini (Giro rápido de estoque)",
    ],
    icon: Target,
    iconBg: "bg-sky-500/10",
    iconBorder: "border-sky-500/25",
    iconColor: "text-sky-400",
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
          { label: "Taxas de App", valor: "0% Eliminadas (Pix Direto)" },
        ],
        oqueFoiFeito:
          "Campanhas com Dayparting estrito no Meta Ads (ativas exclusivamente das 18h às 23h30, nos horários de funcionamento). Produção e captação de criativos nativos em vídeo estilo ASMR food porn (cortando o pastel crocante e queijo esticando). Roteamento direto no WhatsApp da empresa.",
        resultado:
          "Picos de mais de 30 pedidos por noite via WhatsApp direto, gerando faturamento consistente de balcão e eliminando a dependência e as taxas de 27% dos aplicativos de delivery terceirizados.",
      },
      {
        id: "quezia-imoveis",
        cliente: "Quezia Auler Imobiliária",
        subtitulo: "Quezia & Equipe (Cidreira e Nazaré - RS)",
        nicho: "Imóveis & Terrenos no Litoral",
        localizacao: "Litoral Norte RS",
        tags: ["Campanha WhatsApp", "Público POA & Canoas", "Vídeos com Drone"],
        metricas: [
          { label: "CPL Médio", valor: "R$ 5,61 a R$ 8,54" },
          { label: "Taxa de Conversão", valor: "88,7% no WhatsApp" },
          { label: "Venda Auditada", valor: "R$ 715.000,00" },
        ],
        oqueFoiFeito:
          "Segmentação geográfica de alta precisão focada em compradores qualificados de Porto Alegre, Canoas e Região Metropolitana (famílias e aposentados buscando casa de praia ou investimento). Criativos com drone e vídeos reais de caminhada pelo imóvel, com copy clara sobre valores e parcelamento.",
        resultado:
          "Venda confirmada de imóvel de alto padrão no valor de R$ 715.000,00 diretamente pela campanha de anúncios, além de múltiplos terrenos de entrada comercializados ao longo da temporada.",
      },
      {
        id: "alex-contini",
        cliente: "Alex Contini Multimarcas",
        subtitulo: "Revenda de Seminovos (Tramandaí - RS)",
        nicho: "Automotivo & Seminovos",
        localizacao: "Tramandaí - RS",
        tags: ["Estoque Dinâmico", "Vídeos Walkaround", "Sem Molduras Canva"],
        metricas: [
          { label: "Custo por Lead", valor: "Menor da Categoria" },
          { label: "Giro de Pátio", valor: "Aceleração Semanal" },
          { label: "Visitas Físicas", valor: "Agendadas pelo WhatsApp" },
        ],
        oqueFoiFeito:
          "Estratégia onde o estoque dita os anúncios. Gravação de vídeos walkaround autênticos no próprio pátio da loja mostrando lataria, painel e motor, sem molduras pasteurizadas do Canva. Anúncios com botão direto para WhatsApp já pré-preenchendo o modelo específico do carro que o comprador visualizou.",
        resultado:
          "Giro constante e rápido de estoque, aumento nas visitas presenciais à loja para realização de test-drives e fechamento de financiamentos de veículos.",
      },
    ],
  },
  {
    id: "social-media",
    nome: "Social Media & Autoridade",
    categoria: "Posicionamento & Conteúdo",
    badge: "3 Cases Auditados",
    resumo:
      "Construção de autoridade baseada no método dos 4 pilares: educar, conectar, vender e entreter. Zero designs infantis do Canva.",
    destaques: [
      "Agro Salinas (+1.200 produtos digitais)",
      "Helfy.io (Posicionamento SaaS B2B)",
      "Espaço Pró Corpo (Agenda de Pilates cheia)",
    ],
    icon: Share2,
    iconBg: "bg-rose-500/10",
    iconBorder: "border-rose-500/25",
    iconColor: "text-rose-400",
    cases: [
      {
        id: "agro-salinas",
        cliente: "Agro Salinas",
        subtitulo: "Agropecuária & Pet Shop (Cidreira - RS)",
        nicho: "Agropecuária & Pet Shop",
        localizacao: "Cidreira - RS",
        tags: ["O Vizinho Especialista", "Catálogo WhatsApp", "+1.200 Itens"],
        metricas: [
          { label: "Itens Digitalizados", valor: "+1.200 Produtos" },
          { label: "Canal Criado", valor: "Venda Direta no WhatsApp" },
          { label: "Engajamento", valor: "Recorde Histórico" },
        ],
        oqueFoiFeito:
          "Posicionamento com o arquétipo 'O Vizinho Especialista'. Digitalização de centenas de produtos via OCR (rações a granel, medicamentos veterinários, acessórios pet) e estruturação do feed com dicas preventivas e ofertas sazonais, direcionando para atendimento consultivo no WhatsApp.",
        resultado:
          "Criação de um novo canal estável de faturamento recorrente. Dezenas de encomendas semanais de rações e medicamentos feitas por clientes locais e veranistas pelo WhatsApp.",
      },
      {
        id: "helfy",
        cliente: "Helfy.io",
        subtitulo: "Plataforma de Gestão Clínica & Prontuário",
        nicho: "SaaS & Saúde Digital",
        localizacao: "Nacional (B2B)",
        tags: ["O Copiloto Clínico", "Carrosséis de Retenção", "B2B Médicos"],
        metricas: [
          { label: "Taxa de Demo", valor: "+40% Reuniões Agendadas" },
          { label: "Público-Alvo", valor: "Médicos e Gestores" },
          { label: "Posicionamento", valor: "Autoridade e Confiança" },
        ],
        oqueFoiFeito:
          "Estratégia de autoridade com foco na dor real de médicos e clínicas: o excesso de tempo perdido com burocracia e prontuários lentos. Criação de carrosséis de alto valor educativo demonstrando a economia de horas na rotina médica.",
        resultado:
          "Aumento significativo na atração e qualificação de profissionais da saúde e gestores de clínicas para agendamento de reuniões de demonstração da ferramenta.",
      },
      {
        id: "pro-corpo",
        cliente: "Espaço Pró Corpo & Academia",
        subtitulo: "Pilates, Estética & Bem-Estar (Cidreira / Tramandaí)",
        nicho: "Saúde, Pilates & Estética",
        localizacao: "Litoral Norte RS",
        tags: ["Humanização", "Pilates & Terapias", "Lista de Espera"],
        metricas: [
          { label: "Ocupação", valor: "Agenda de Pilates Lotada" },
          { label: "Lista de Espera", valor: "Horários de Pico" },
          { label: "Retenção de Alunos", valor: "Mais de 95%" },
        ],
        oqueFoiFeito:
          "Humanização completa do perfil com vídeos da rotina de aulas de Pilates, apresentação dos novos profissionais (fisioterapia, massoterapia e psicologia) e posts informativos sobre alívio de dores lombares e postura.",
        resultado:
          "Preenchimento total das vagas de Pilates em aparelhos, com fila de espera nos horários nobres e aumento nos agendamentos de procedimentos de bem-estar.",
      },
    ],
  },
  {
    id: "landing-page",
    nome: "Landing Page + Blog",
    categoria: "Desenvolvimento & SEO",
    badge: "3 Cases Auditados",
    resumo:
      "Páginas ultra rápidas em React e Tailwind CSS, sem plugins pesados. Carregamento em menos de 1 segundo para converter no WhatsApp.",
    destaques: [
      "Renova Face (Dra. Sandra - Estética)",
      "Espaço Salutar (Clínica Integrativa)",
      "Win Comunicação (Propostas B2B)",
    ],
    icon: Layout,
    iconBg: "bg-orange-500/10",
    iconBorder: "border-orange-500/25",
    iconColor: "text-orange-400",
    cases: [
      {
        id: "renova-face",
        cliente: "Renova Face - Dra. Sandra",
        subtitulo: "Harmonização Facial & Estética Avançada",
        nicho: "Saúde Estética & Facial",
        localizacao: "Litoral Norte RS",
        tags: ["React & Tailwind", "Design Dark Luxo", "Antes & Depois"],
        metricas: [
          { label: "Velocidade PageSpeed", valor: "99 / 100" },
          { label: "Taxa de Conversão", valor: "+45% em Mensagens" },
          { label: "Design", valor: "Editorial Sofisticado" },
        ],
        oqueFoiFeito:
          "Desenvolvimento de landing page exclusiva em React e Tailwind CSS com tema dark premium, layout editorial elegante, galeria explicativa de procedimentos estéticos e botão de WhatsApp com triagem ágil.",
        resultado:
          "Elevação imediata na percepção de autoridade e valor da clínica, gerando aumento constante de mensagens de potenciais clientes interessadas em harmonização facial e tratamentos estéticos.",
      },
      {
        id: "espaco-salutar",
        cliente: "Espaço Salutar",
        subtitulo: "Clínica de Terapias Integrativas & Bem-Estar",
        nicho: "Terapias Integrativas",
        localizacao: "Litoral Norte RS",
        tags: ["Design Acolhedor", "Catálogo de Terapeutas", "Responsivo"],
        metricas: [
          { label: "Tempo de Carga", valor: "< 0.8 Segundos" },
          { label: "Agendamentos", valor: "Direto no WhatsApp" },
          { label: "Google Local", valor: "Presença Otimizada" },
        ],
        oqueFoiFeito:
          "Criação de site institucional com foco em acolhimento e clareza. Apresentação das modalidades de terapia (acupuntura, reiki, massoterapia) com catálogo integrado e botão direto para consulta de horários.",
        resultado:
          "Consolidação da presença digital da clínica, permitindo que novos pacientes descubram o local pela internet e agendem suas sessões com praticidade.",
      },
      {
        id: "win-comunicacao",
        cliente: "Win Comunicação Visual",
        subtitulo: "Projetos Corporativos & Fachadas Comerciais",
        nicho: "Comunicação Visual & B2B",
        localizacao: "Litoral RS & Região",
        tags: ["Foco B2B", "Portfólio de Fachadas", "Orçamento Ágil"],
        metricas: [
          { label: "Orçamentos B2B", valor: "Qualificados Semanalmente" },
          { label: "Projetos Apresentados", valor: "Fachadas ACM e Frotas" },
          { label: "Ticket Médio", valor: "Contratos de Alto Valor" },
        ],
        oqueFoiFeito:
          "Landing page focada no público empresarial (lojistas, comércios e empresas). Mostra clara de obras executadas, materiais empregados e formulário/botão direto para envio de projetos e solicitação de visita técnica.",
        resultado:
          "Atendimento a solicitações de orçamentos qualificados de empresários da região para fachadas em ACM, letreiros luminosos e envelopamento corporativo.",
      },
    ],
  },
  {
    id: "automacoes-ia",
    nome: "Automações com IA & SDRs",
    categoria: "Inteligência Artificial & Bots",
    badge: "2 Cases Auditados",
    resumo:
      "Robôs inteligentes e agentes SDR no WhatsApp que atendem clientes em segundos, tiram dúvidas do catálogo e qualificam antes de passar ao vendedor.",
    destaques: [
      "Agente SDR 24/7 (Qualificação imediata)",
      "Catálogo Dinâmico (Envio com 1 clique)",
      "Zero leads no vácuo de madrugada",
    ],
    icon: Bot,
    iconBg: "bg-cyan-500/10",
    iconBorder: "border-cyan-500/25",
    iconColor: "text-cyan-400",
    cases: [
      {
        id: "sdr-ia",
        cliente: "Agente SDR Comercial com IA",
        subtitulo: "Triagem Inteligente & Qualificação 24 Horas",
        nicho: "Operações Comerciais & Vendas",
        localizacao: "Automação Digital Integrada",
        tags: ["LLM Integrada", "Zero Vácuo", "Qualificação 24/7"],
        metricas: [
          { label: "Tempo de Resposta", valor: "< 10 Segundos" },
          { label: "Disponibilidade", valor: "24h / 7 dias por semana" },
          { label: "Aumento de Fechamento", valor: "+35% Leads Noturnos" },
        ],
        oqueFoiFeito:
          "Implementação de agentes inteligentes de triagem no WhatsApp baseados em IA. O robô atende contatos a qualquer hora, identifica o interesse exato, tira dúvidas frequentes sobre preços e prazos e notifica o time de vendas com o resumo do lead aquecido.",
        resultado:
          "Eliminação total do tempo ocioso fora do horário comercial. Compradores que entram em contato no domingo ou de madrugada recebem resposta instantânea e chegam prontos para comprar.",
      },
      {
        id: "catalogo-ia",
        cliente: "Automação de Catálogo & Cardápio",
        subtitulo: "Respostas Instantâneas para Comércio & Delivery",
        nicho: "Delivery, Comércio & Varejo",
        localizacao: "Litoral RS & Brasil",
        tags: ["Cardápio Automático", "Chave Pix na Hora", "Menos Espera"],
        metricas: [
          { label: "Tempo de Atendimento", valor: "De 15min para 30s" },
          { label: "Pedidos no Balcão", valor: "Sem Filas Virtuais" },
          { label: "Taxa de Conclusão", valor: "92% dos Chamados" },
        ],
        oqueFoiFeito:
          "Fluxos automatizados que detectam intenção de compra por palavras-chave (cardápio, preço, rações, taxa de entrega) e enviam o PDF ou link interativo instantaneamente, incluindo opção de pagamento Pix facilitado.",
        resultado:
          "Redução drástica do gargalo operacional em horários de pico, permitindo que a equipe foque na preparação dos pedidos sem deixar clientes esperando.",
      },
    ],
  },
  {
    id: "google-meu-negocio",
    nome: "Google Meu Negócio & SEO Local",
    categoria: "Busca Local & Google Maps",
    badge: "Metodologia Validada",
    resumo:
      "Posicione seu estabelecimento no topo do Google Maps quando clientes locais pesquisarem pelo seu serviço ou produto.",
    destaques: [
      "Top 3 no Google Maps por bairro",
      "Estratégia de avaliações 5 estrelas",
      "Chamadas e rotas multiplicadas",
    ],
    icon: MapPin,
    iconBg: "bg-emerald-500/10",
    iconBorder: "border-emerald-500/25",
    iconColor: "text-emerald-400",
    cases: [
      {
        id: "gmb-litoral",
        cliente: "Otimização Hiperlocal no Google Maps",
        subtitulo: "Comércio, Clínicas & Serviços Locais no Litoral Norte RS",
        nicho: "Comércio & Saúde Local",
        localizacao: "Litoral Norte RS",
        tags: ["SEO Local", "Google Maps", "Avaliações 5★"],
        metricas: [
          { label: "Ligações Recebidas", valor: "+120% em Chamadas" },
          { label: "Solicitação de Rotas", valor: "Crescimento Constante" },
          { label: "Posição nas Buscas", valor: "Top 3 Local" },
        ],
        oqueFoiFeito:
          "Auditoria minuciosa da ficha do Google Meu Negócio, configuração de categorias primárias e secundárias, inserção de palavras-chave estratégicas da cidade e praias vizinhas, catálogo de fotos profissionais e roteiro para coleta de depoimentos 5 estrelas.",
        resultado:
          "Atração contínua de moradores e turistas que pesquisam por serviços no celular diretamente no Google Maps, transformando buscas locais em clientes no balcão.",
      },
    ],
  },
  {
    id: "saas-sob-medida",
    nome: "SaaS Sob Medida & Softwares",
    categoria: "Engenharia de Software & Web",
    badge: "Soluções Proprietárias",
    resumo:
      "Desenvolvimento de micro-SaaS, comparadores de preços, portais de clientes e dashboards operacionais em React e APIs modernas.",
    destaques: [
      "App No Precinho (Comparador local)",
      "Hub-Gestao-Ads (Automação Graph API)",
      "Buscaleads (Extração B2B inteligente)",
    ],
    icon: Code2,
    iconBg: "bg-violet-500/10",
    iconBorder: "border-violet-500/25",
    iconColor: "text-violet-400",
    cases: [
      {
        id: "no-precinho",
        cliente: "Projeto App No Precinho",
        subtitulo: "Comparador de Preços e Ofertas em Tempo Real",
        nicho: "Produto Digital & Varejo",
        localizacao: "Litoral Norte RS",
        tags: ["React & TypeScript", "Captura de Ofertas", "Engajamento"],
        metricas: [
          { label: "Itens Monitorados", valor: "Centenas de Ofertas" },
          { label: "Carregamento", valor: "Mobile-First Rápido" },
          { label: "Utilidade", valor: "Economia Real no Balcão" },
        ],
        oqueFoiFeito:
          "Arquitetura de sistema web leve em React e TypeScript para catalogar encartes promocionais e ofertas diárias de supermercados e comércios locais, facilitando a comparação de preços pelo consumidor.",
        resultado:
          "Ferramenta validada com alto apelo comunitário e capacidade de integração comercial com lojistas da região.",
      },
      {
        id: "hub-gestao-ads",
        cliente: "Hub-Gestao-Ads & Buscaleads",
        subtitulo: "Automação de Tráfego e Inteligência B2B",
        nicho: "Sistemas & Ferramentas Internas",
        localizacao: "Operação Antigravity",
        tags: ["Graph API Meta Ads", "PowerShell & Node", "Zero Custo SaaS"],
        metricas: [
          { label: "Controle de Anúncios", valor: "Automação Direta" },
          { label: "Economia com Ferramentas", valor: "R$ 1.000+/mês" },
          { label: "Velocidade de Gestão", valor: "Instantânea" },
        ],
        oqueFoiFeito:
          "Desenvolvimento de suíte de scripts e ferramentas internas para consulta e manipulação direta da Graph API v21.0 do Meta Ads, com controle de orçamentos, dayparting automatizado e extração cirúrgica de leads comerciais.",
        resultado:
          "Autonomia tecnológica completa, permitindo gerenciar campanhas de alto volume com precisão milimétrica sem depender de softwares de terceiros caros e instáveis.",
      },
    ],
  },
  {
    id: "criacao-conteudo",
    nome: "Criação de Conteúdo & Roteiros",
    categoria: "Roteiros & Produção de Vídeos",
    badge: "Criativos Nativos",
    resumo:
      "Roteiros magnéticos com ganchos fortes nos primeiros 3 segundos, gravados no seu pátio ou balcão sem parecer anúncio forçado.",
    destaques: [
      "Ganchos de alta retenção no celular",
      "Roteiros para Reels e TikTok locais",
      "Vídeos reais de rotina que vendem",
    ],
    icon: Film,
    iconBg: "bg-purple-500/10",
    iconBorder: "border-purple-500/25",
    iconColor: "text-purple-400",
    cases: [
      {
        id: "roteiros-nativos",
        cliente: "Direção de Criativos Nativos em Vídeo",
        subtitulo: "Roteiros de Alta Conversão Gravados no Celular",
        nicho: "Comércio, Gastronomia & Serviços",
        localizacao: "Litoral Norte RS & Remoto",
        tags: ["Ganchos de 3s", "Vídeo no Balcão", "Alta Retenção"],
        metricas: [
          { label: "Retenção nos Vídeos", valor: "Mais de 65% no Gancho" },
          { label: "Custo de Produção", valor: "Feito no Celular" },
          { label: "Conversão em Anúncios", valor: "3x Maior que Imagem" },
        ],
        oqueFoiFeito:
          "Criação de scripts com ganchos diretos que despertam curiosidade nos 3 primeiros segundos. Orientação do empresário para gravar com a câmera do celular em seu próprio ambiente de trabalho, mostrando o produto real sendo preparado.",
        resultado:
          "Criativos com aspecto 100% autêntico que não parecem anúncios chatos, gerando alta taxa de engajamento, comentários e cliques diretos para compra no WhatsApp.",
      },
    ],
  },
  {
    id: "consultoria-tecnica",
    nome: "Consultoria Técnica de Marketing",
    categoria: "Estratégia & Diagnóstico",
    badge: "Visão 360° com Grégory",
    resumo:
      "Diagnóstico comercial aprofundado, auditoria de processos de vendas e plano de ação cirúrgico direto com o especialista.",
    destaques: [
      "Auditoria de vazamentos de dinheiro",
      "Raio-x de taxas de conversão no WhatsApp",
      "Acompanhamento direto e sem intermediários",
    ],
    icon: Briefcase,
    iconBg: "bg-amber-500/10",
    iconBorder: "border-amber-500/25",
    iconColor: "text-amber-400",
    cases: [
      {
        id: "consultoria-estrategica",
        cliente: "Auditoria Comercial & Funil de Vendas",
        subtitulo: "Diagnóstico e Reestruturação de Canais de Caixa",
        nicho: "Negócios Locais & PMEs",
        localizacao: "Presencial RS & Nacional Online",
        tags: ["Raio-X de Campanhas", "Scripts de Vendas", "Plano de 30 Dias"],
        metricas: [
          { label: "Tempo de Diagnóstico", valor: "48 Horas" },
          { label: "Redução de Desperdício", valor: "Até 40% da Verba" },
          { label: "Plano de Ação", valor: "Prático e Direto" },
        ],
        oqueFoiFeito:
          "Análise detalhada do gerenciador de anúncios, conferência do atendimento no WhatsApp, treinamento de respostas rápidas para quebrar objeções de preço e realocação da verba de marketing para os canais de maior lucro.",
        resultado:
          "Identificação imediata de gargalos onde o cliente perdia dinheiro em cliques desqualificados, aumentando a taxa de fechamento sem precisar gastar mais em anúncios.",
      },
    ],
  },
  {
    id: "automacao-conteudo",
    nome: "Automação de Conteúdo & Carrosséis",
    categoria: "Design Editorial & Escala",
    badge: "Design Editorial",
    resumo:
      "Criação ágil e metódica de carrosséis técnicos e designs editoriais para dominar o feed e o LinkedIn sem perder elegância.",
    destaques: [
      "Carrosséis de alto salvamento",
      "Padrão editorial limpo e escuro",
      "Escala visual com consistência",
    ],
    icon: Sparkles,
    iconBg: "bg-indigo-500/10",
    iconBorder: "border-indigo-500/25",
    iconColor: "text-indigo-400",
    cases: [
      {
        id: "carrosseis-editoriais",
        cliente: "Produção Editorial de Carrosséis Técnicos",
        subtitulo: "Conteúdo Educativo de Alta Retenção & Salvamentos",
        nicho: "Profissionais Liberais, Saúde & Tecnologia",
        localizacao: "Litoral RS & Brasil",
        tags: ["Design Editorial", "Alto Salvamento", "Anti-Canva"],
        metricas: [
          { label: "Taxa de Salvamentos", valor: "4x Acima da Média" },
          { label: "Compartilhamentos", valor: "Constantes" },
          { label: "Novos Seguidores", valor: "Compradores Qualificados" },
        ],
        oqueFoiFeito:
          "Desenvolvimento de carrosséis com estética dark mode de alto padrão, tipografia limpa, hierarquia visual refinada e copy objetiva focada em solucionar dúvidas reais do público-alvo.",
        resultado:
          "Fortalecimento da marca no Instagram e LinkedIn, atraindo profissionais e clientes de maior poder aquisitivo que valorizam qualidade visual.",
      },
    ],
  },
];

export const PortfolioSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Map<string, HTMLDivElement>>(new Map());

  // Estados de rolagem e drag do carrossel (semelhante ao de Serviços)
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftPos, setScrollLeftPos] = useState(0);
  const [hasDragged, setHasDragged] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Estados de controle do Modal Pop-up
  const [selectedServiceId, setSelectedServiceId] = useState<string>("trafego-pago");
  const [selectedCaseIndex, setSelectedCaseIndex] = useState<number>(0);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

  // Lista triplicada para rolagem contínua e infinita
  const infiniteServices = [
    ...PORTFOLIO_SERVICES,
    ...PORTFOLIO_SERVICES,
    ...PORTFOLIO_SERVICES,
  ];

  // Encontra o serviço selecionado no momento
  const activeService =
    PORTFOLIO_SERVICES.find((s) => s.id === selectedServiceId) ||
    PORTFOLIO_SERVICES[0];

  const activeCase: PortfolioCase | undefined =
    activeService.cases[selectedCaseIndex] || activeService.cases[0];

  // Link do WhatsApp com mensagem pré-formatada para o caso
  const getWhatsAppCaseHref = (serviceName: string, clienteNome?: string) => {
    const text = clienteNome
      ? `Olá Grégory! Vi o portfólio de ${serviceName} (caso ${clienteNome}) no seu site e gostaria de conversar sobre resultados parecidos para a minha empresa.`
      : `Olá Grégory! Vi o portfólio de ${serviceName} no seu site e gostaria de solicitar um orçamento para a minha empresa.`;
    return `https://wa.me/${SITE_CONFIG.telefoneRaw}?text=${encodeURIComponent(text)}`;
  };

  // Posicionamento inicial no bloco do meio
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const initTimer = setTimeout(() => {
      if (el) {
        const singleSetWidth = el.scrollWidth / 3;
        if (singleSetWidth > 0) {
          el.scrollLeft = singleSetWidth;
        }
      }
    }, 60);

    return () => clearTimeout(initTimer);
  }, []);

  // Monitora o scroll e executa o teletransporte imperceptível
  const handleScroll = useCallback(() => {
    const el = containerRef.current;
    if (!el) return;

    const singleSetWidth = el.scrollWidth / 3;
    if (singleSetWidth <= 0) return;

    if (el.scrollLeft <= 10) {
      el.scrollLeft = singleSetWidth + el.scrollLeft;
    } else if (el.scrollLeft >= singleSetWidth * 2 - 10) {
      el.scrollLeft = el.scrollLeft - singleSetWidth;
    }
  }, []);

  // Auto-scroll contínuo suave (pausa ao passar o mouse ou interagir)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    let animId: number;
    let prevTime = performance.now();

    const loop = (currentTime: number) => {
      const dt = currentTime - prevTime;
      prevTime = currentTime;

      if (!isHovered && !isPointerDown && !isModalOpen && el) {
        el.scrollLeft += dt * 0.035;
        handleScroll();
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [isHovered, isPointerDown, isModalOpen, handleScroll]);

  // Setas de navegação do carrossel
  const scrollStep = (direction: "left" | "right") => {
    const el = containerRef.current;
    if (!el) return;

    const cardWidth = 380;
    el.scrollBy({
      left: direction === "left" ? -cardWidth : cardWidth,
      behavior: "smooth",
    });

    setTimeout(handleScroll, 350);
  };

  // Suporte a Mouse Drag & Touch Fluidos
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;

    setIsPointerDown(true);
    setHasDragged(false);
    setStartX(e.clientX);
    setScrollLeftPos(el.scrollLeft);
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDown) return;
    const el = containerRef.current;
    if (!el) return;

    const deltaX = e.clientX - startX;
    if (Math.abs(deltaX) > 6) {
      setHasDragged(true);
    }
    el.scrollLeft = scrollLeftPos - deltaX;
    handleScroll();
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsPointerDown(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {}
  };

  // AÇÃO PRINCIPAL: Alinha o card no portfólio e abre a janela pop-up com os cases
  const handleCardClick = (serviceId: string, cardElement: HTMLElement) => {
    if (hasDragged) return; // Se arrastou, não abre modal

    // Alinha suavemente o card ao centro do carrossel de portfólio
    cardElement.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });

    setSelectedServiceId(serviceId);
    setSelectedCaseIndex(0);
    setIsModalOpen(true);
  };

  // Bloqueia o scroll do body quando o modal estiver aberto
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  // Fechar modal com a tecla Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsModalOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <section
      id="portfolio"
      className="scroll-mt-24 py-20 md:py-28 bg-[#040711] text-white border-t border-slate-800/80 relative overflow-hidden"
    >
      {/* Glow Superior de Fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-blue-600/10 rounded-full blur-3xl -z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 right-10 w-[550px] h-[550px] bg-indigo-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Centralizado — Padrão Editorial Anti-Slop */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-4 py-1.5 rounded-full font-bold uppercase tracking-wider mb-5 shadow-sm">
            <Sparkles className="h-3 w-3 text-blue-400" />
            <span>Portfólio & Casos Reais por Serviço</span>
          </div>

          <h2 className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-tight">
            Portfólio
          </h2>

          <p className="mt-5 text-sm sm:text-base lg:text-lg text-slate-300 font-sans leading-relaxed max-w-2xl mx-auto">
            Resultados auditados e clientes atendidos em cada frente de atuação. Clique em qualquer card de serviço para alinhar e abrir os cases detalhados em pop-up.
          </p>

          {/* Chips / Pills de Navegação Rápida */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm font-semibold">
            <span className="rounded-full border border-sky-500/30 bg-sky-950/40 px-4 py-1.5 text-sky-300 backdrop-blur-sm">
              Tráfego Pago: Fleck, Quezia & Contini
            </span>
            <span className="rounded-full border border-rose-500/30 bg-rose-950/40 px-4 py-1.5 text-rose-300 backdrop-blur-sm">
              Social Media: Agro Salinas, Helfy & Pró Corpo
            </span>
            <span className="rounded-full border border-orange-500/30 bg-orange-950/40 px-4 py-1.5 text-orange-300 backdrop-blur-sm">
              Sites & IA: Dra. Sandra, Salutar & SDRs
            </span>
          </div>
        </div>

        {/* Controles do Carrossel Infinito */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-400 animate-pulse" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400">
              Carrossel de Portfólio • Clique no card para abrir o pop-up com os cases
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollStep("left")}
              className="h-10 w-10 rounded-full border border-slate-700 bg-[#0A0F1E] text-slate-200 hover:text-white hover:bg-blue-600 hover:border-blue-500 flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer"
              aria-label="Rolar portfólio para esquerda"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={() => scrollStep("right")}
              className="h-10 w-10 rounded-full border border-slate-700 bg-[#0A0F1E] text-slate-200 hover:text-white hover:bg-blue-600 hover:border-blue-500 flex items-center justify-center transition-all shadow-md active:scale-95 cursor-pointer"
              aria-label="Rolar portfólio para direita"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          TRILHO CONTÍNUO DE CARDS DO PORTFÓLIO (SEMELHANTE AOS SERVIÇOS)
         ========================================================================= */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setIsPointerDown(false);
        }}
        className="w-full overflow-x-auto no-scrollbar cursor-grab active:cursor-grabbing select-none py-4 px-5 sm:px-8"
        style={{ scrollBehavior: "auto" }}
      >
        <div className="flex gap-5 sm:gap-6 w-max items-stretch">
          {infiniteServices.map((serv, index) => {
            const Icon = serv.icon;
            const isSelected = selectedServiceId === serv.id;

            return (
              <div
                key={`${serv.id}-${index}`}
                onClick={(e) => handleCardClick(serv.id, e.currentTarget)}
                className={`w-[320px] sm:w-[360px] flex-shrink-0 rounded-2xl bg-[#070A14] p-6 sm:p-7 flex flex-col justify-between transition-all duration-200 group cursor-pointer shadow-lg relative border ${
                  isSelected
                    ? "border-blue-500/80 ring-2 ring-blue-500/30 shadow-xl shadow-blue-500/20"
                    : "border-white/[0.08] hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-950/40"
                }`}
              >
                <div>
                  {/* Topo do Card: Ícone e Badge */}
                  <div className="flex items-center justify-between mb-5">
                    <div
                      className={`h-12 w-12 rounded-2xl ${serv.iconBg} border ${serv.iconBorder} flex items-center justify-center group-hover:scale-105 transition-transform`}
                    >
                      <Icon className={`h-6 w-6 ${serv.iconColor}`} />
                    </div>

                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-blue-300 bg-blue-950/60 border border-blue-500/30 px-3 py-1 rounded-full">
                      {serv.badge}
                    </span>
                  </div>

                  {/* Nome do Serviço */}
                  <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight mb-2 group-hover:text-blue-300 transition-colors">
                    {serv.nome}
                  </h3>

                  {/* Categoria */}
                  <p className="text-xs font-mono font-semibold text-blue-400 mb-3">
                    {serv.categoria}
                  </p>

                  {/* Resumo */}
                  <p className="text-xs sm:text-sm text-slate-300 font-sans leading-relaxed mb-6 line-clamp-3">
                    {serv.resumo}
                  </p>

                  {/* Destaques / Cases deste Serviço */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/[0.06]">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 block mb-2">
                      Cases & Clientes de Destaque:
                    </span>
                    {serv.destaques.map((d, dIdx) => (
                      <div
                        key={dIdx}
                        className="flex items-center gap-2 text-xs text-slate-300 font-sans"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-blue-400 shrink-0" />
                        <span className="truncate">{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Botão de Ação: Ver Cases no Pop-up */}
                <div className="mt-4 pt-4 border-t border-white/[0.08]">
                  <button
                    type="button"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D1424] hover:bg-gradient-to-r hover:from-blue-600 hover:to-indigo-600 border border-slate-700/80 hover:border-transparent py-3 text-xs sm:text-sm font-bold text-white transition-all duration-200 group-hover:scale-[1.02] shadow-sm"
                  >
                    <span>Ver Cases & Clientes</span>
                    <ArrowRight className="h-4 w-4 text-blue-400 group-hover:text-white group-hover:translate-x-1 transition-all" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* =========================================================================
          JANELA POP-UP COM OS CASES DO SERVIÇO SELECIONADO (MODAL DIALOG)
         ========================================================================= */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setIsModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl border border-blue-500/40 bg-[#090E1D] text-white p-5 sm:p-8 shadow-2xl relative"
          >
            {/* Botão de Fechar */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 h-9 w-9 flex items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
              aria-label="Fechar pop-up de cases"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Cabeçalho do Pop-up */}
            <div className="pr-10 mb-6">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="text-xs font-mono font-bold text-blue-400 bg-blue-950/80 border border-blue-500/30 px-3 py-1 rounded-full">
                  {activeService.badge}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  {activeService.categoria}
                </span>
              </div>

              <h3 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
                {activeService.nome}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                {activeService.resumo}
              </p>
            </div>

            {/* Seletor de Clientes / Cases deste Serviço */}
            {activeService.cases.length > 1 && (
              <div className="mb-6 pb-4 border-b border-white/[0.08]">
                <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider block mb-2.5">
                  Selecione o Cliente / Estudo:
                </span>
                <div className="flex flex-wrap gap-2">
                  {activeService.cases.map((c, cIdx) => {
                    const isCaseActive = cIdx === selectedCaseIndex;
                    return (
                      <button
                        key={c.id}
                        onClick={() => setSelectedCaseIndex(cIdx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                          isCaseActive
                            ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                            : "bg-[#0E1527] text-slate-300 hover:text-white hover:bg-[#131D35] border border-slate-800"
                        }`}
                      >
                        <span>{c.cliente}</span>
                        <span className="text-[10px] opacity-75 font-normal">
                          ({c.nicho})
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Detalhes do Caso Ativo */}
            {activeCase ? (
              <div>
                {/* Nome do Cliente & Tags */}
                <div className="mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-[#070A14] p-4 rounded-2xl border border-white/[0.06]">
                  <div>
                    <h4 className="font-heading font-black text-xl text-white">
                      {activeCase.cliente}
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">
                      {activeCase.subtitulo} • {activeCase.localizacao}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeCase.tags.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="text-[10px] font-mono text-blue-300 bg-blue-950/60 border border-blue-500/20 px-2.5 py-0.5 rounded-md"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Métricas Principais Auditadas */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                  {activeCase.metricas.map((m, idx) => (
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
                <div className="space-y-4 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed">
                  <div className="rounded-2xl border border-white/[0.06] bg-[#0E1527]/70 p-4 sm:p-5">
                    <h5 className="text-xs font-bold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Estratégia e Execução em Campo</span>
                    </h5>
                    <p>{activeCase.oqueFoiFeito}</p>
                  </div>

                  {/* Resultado Comercial Real */}
                  <div className="rounded-2xl border border-emerald-500/30 bg-emerald-950/20 p-4 sm:p-5">
                    <h5 className="text-xs font-bold text-emerald-300 uppercase tracking-wider mb-2 flex items-center gap-2">
                      <TrendingUp className="h-4 w-4 text-emerald-400" />
                      <span>Resultado Real de Caixa</span>
                    </h5>
                    <p className="text-emerald-100 font-medium">
                      {activeCase.resultado}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* Caso o serviço ainda não tenha cases adicionais preenchidos */
              <div className="text-center py-10 bg-[#070A14] rounded-2xl border border-white/[0.06] p-6">
                <ShieldCheck className="h-10 w-10 text-blue-400 mx-auto mb-3" />
                <h4 className="font-heading font-bold text-lg text-white mb-2">
                  Estrutura Pronta para Novos Cases
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 max-w-md mx-auto mb-5">
                  Estamos estruturando e atualizando os novos dados auditados para {activeService.nome}. Fale diretamente comigo no WhatsApp para conhecer projetos em andamento nessa área.
                </p>
              </div>
            )}

            {/* Rodapé do Modal com Botões de Ação */}
            <div className="mt-8 pt-5 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
              <button
                onClick={() => setIsModalOpen(false)}
                className="w-full sm:w-auto px-5 py-2.5 rounded-xl border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Fechar Janela
              </button>

              <a
                href={getWhatsAppCaseHref(
                  activeService.nome,
                  activeCase?.cliente
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500 hover:from-blue-500 hover:to-indigo-500 px-6 py-2.5 text-xs sm:text-sm font-bold text-white transition-all shadow-md shadow-blue-600/25 hover:scale-[1.02]"
              >
                <MessageCircle className="h-4 w-4 text-blue-200" />
                <span>Quero um resultado parecido no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
