import React from "react";
import { SITE_CONFIG } from "../config/site-config";

export const ProcessSection: React.FC = () => {
  return (
    <section
      id="processo"
      className="scroll-mt-28 py-20 md:py-28 bg-[#050812] text-white border-t border-slate-800/80 relative overflow-hidden"
    >
      {/* Glow Suave de Fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-1/3 w-[650px] h-[500px] bg-indigo-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 relative z-10">
        {/* Header Direto e Sóbrio */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span>Metodologia Ágil</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-3xl">
            Processo ágil de trabalho, <span className="text-blue-400">do alinhamento às vendas.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            Sem reuniões enroladas ou burocracia desnecessária. Uma linha direta e estruturada para colocar sua máquina de clientes no ar no menor prazo possível.
          </p>
        </div>

        {/* Linha do Tempo em 5 Etapas Minimalistas com Cards Dark e Profundidade */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 sm:gap-5">
          {SITE_CONFIG.processo.map((p, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/[0.08] bg-[#0A0F1E] p-5 sm:p-6 flex flex-col justify-between hover:border-blue-500/50 hover:bg-[#0E1528] transition-all duration-300 hover:-translate-y-1.5 shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-3xl font-extrabold text-blue-500/30 group-hover:text-blue-400/50 transition-colors">
                    0{idx + 1}
                  </span>
                  <span className="text-xs font-semibold text-blue-300 bg-blue-950/70 border border-blue-500/30 px-2.5 py-0.5 rounded-lg">
                    Passo {idx + 1}
                  </span>
                </div>

                <h3 className="font-heading font-extrabold text-sm sm:text-base text-white tracking-tight">
                  {p.titulo}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                  {p.descricao}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-white/[0.06] text-xs sm:text-sm text-slate-400">
                Prazo: <code className="font-mono text-blue-400 font-bold">{p.prazo}</code>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
