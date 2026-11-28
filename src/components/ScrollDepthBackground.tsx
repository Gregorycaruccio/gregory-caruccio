import React, { useEffect, useState } from "react";

export const ScrollDepthBackground: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState("Início");

  useEffect(() => {
    let ticking = false;

    const sections = [
      { id: "inicio", label: "Início" },
      { id: "metodo", label: "Método A.C.C.O" },
      { id: "servicos", label: "Nossos Serviços" },
      { id: "portfolio", label: "Portfólio & Cases" },
      { id: "sobre", label: "Sobre o Grégory" },
      { id: "processo", label: "Como Funciona" },
      { id: "faq", label: "Dúvidas Frequentes" },
      { id: "contato", label: "Contato & Proposta" },
    ];

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScroll = window.scrollY;
          const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;
          setScrollY(currentScroll);
          setScrollProgress(
            maxScroll > 0 ? (currentScroll / maxScroll) * 100 : 0
          );

          // Identifica qual seção está mais visível no viewport
          const scrollMiddle = currentScroll + window.innerHeight * 0.35;
          for (let i = sections.length - 1; i >= 0; i--) {
            const sec = sections[i];
            const el = document.getElementById(sec.id);
            if (el && el.offsetTop <= scrollMiddle) {
              setActiveSection(sec.label);
              break;
            }
          }

          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      {/* =========================================================================
          1. BARRA DE PROGRESSO DE SCROLL SUPERIOR COM CABEÇA LUMINOSA
         ========================================================================= */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 pointer-events-none bg-slate-900/40 backdrop-blur-xs"
      >
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-indigo-500 to-cyan-400 relative transition-all duration-75 ease-out shadow-[0_0_10px_rgba(56,189,248,0.5)]"
          style={{ width: `${scrollProgress}%` }}
        >
          {/* Cabeça de laser luminoso na ponta da barra */}
          <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-3 h-3 rounded-full bg-cyan-300 blur-[1px] shadow-[0_0_12px_#38bdf8,0_0_24px_#818cf8]" />
        </div>
      </div>

      {/* =========================================================================
          2. FLOATING SCROLL HUD / INDICADOR DE PROFUNDIDADE (BOTTOM-LEFT)
         ========================================================================= */}
      <div
        data-ui
        className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#05070E]/85 backdrop-blur-md border border-white/[0.08] shadow-2xl text-[11px] font-mono text-slate-400 select-none pointer-events-none transition-all duration-200"
      >
        <span className="flex h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse shadow-[0_0_6px_#60a5fa]" />
        <span className="text-slate-300 font-semibold tracking-wider">
          PROFUNDIDADE {Math.round(scrollProgress)}%
        </span>
        <span className="text-slate-600">•</span>
        <span className="text-blue-400/90 font-medium tracking-tight uppercase">
          {activeSection}
        </span>
      </div>

      {/* =========================================================================
          3. CAMADA DE PROFUNDIDADE FIXA DE FUNDO (Z-0)
         ========================================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {/* Matriz técnica de pontos de profundidade */}
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(56, 189, 248, 0.25) 1px, transparent 1px)`,
            backgroundSize: "36px 36px",
          }}
        />

        {/* Gradiente de vinheta radial */}
        <div className="absolute inset-0 bg-radial from-transparent via-[#040711]/40 to-[#040711]/80" />

        {/* Orb Parallax 1: Topo / Hero */}
        <div
          className="absolute -top-36 left-1/2 -translate-x-1/2 w-[950px] h-[600px] rounded-full bg-gradient-to-tr from-blue-500/15 via-indigo-500/15 to-cyan-400/12 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(-50%, ${scrollY * 0.12}px, 0)`,
          }}
        />

        {/* Orb Parallax 2: Meio Direita */}
        <div
          className="absolute top-[28%] -right-36 w-[750px] h-[750px] rounded-full bg-gradient-to-bl from-blue-600/12 via-indigo-600/12 to-purple-600/10 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${-scrollY * 0.07}px, 0)`,
          }}
        />

        {/* Orb Parallax 3: Meio Esquerda */}
        <div
          className="absolute top-[56%] -left-36 w-[700px] h-[700px] rounded-full bg-gradient-to-tr from-cyan-500/10 via-blue-600/12 to-indigo-600/10 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollY * 0.06}px, 0)`,
          }}
        />

        {/* Orb Parallax 4: Rodapé */}
        <div
          className="absolute top-[82%] right-[10%] w-[850px] h-[800px] rounded-full bg-gradient-to-tl from-indigo-600/12 via-blue-500/10 to-cyan-500/08 blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${-scrollY * 0.04}px, 0)`,
          }}
        />
      </div>

      {/* =========================================================================
          4. CAMADA ÓPTICA AMBIENTE SUPERIOR (Z-20, MIX-BLEND-SCREEN)
          Projeta luz volumétrica e profundidade atmosférica sobre as seções
         ========================================================================= */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-20 overflow-hidden select-none mix-blend-screen opacity-40"
      >
        {/* Feixe dinâmico de luz volumétrica que se desloca suavemente com o scroll */}
        <div
          className="absolute -top-40 right-10 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-blue-500/20 via-indigo-400/10 to-transparent blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollY * 0.08}px, 0)`,
          }}
        />
        <div
          className="absolute top-[45%] -left-20 w-[550px] h-[550px] rounded-full bg-gradient-to-tr from-cyan-400/15 via-blue-500/10 to-transparent blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${-scrollY * 0.05}px, 0)`,
          }}
        />
        <div
          className="absolute top-[75%] right-1/4 w-[700px] h-[700px] rounded-full bg-gradient-to-tl from-indigo-500/15 via-purple-500/10 to-transparent blur-3xl will-change-transform"
          style={{
            transform: `translate3d(0, ${scrollY * 0.04}px, 0)`,
          }}
        />
      </div>
    </>
  );
};
