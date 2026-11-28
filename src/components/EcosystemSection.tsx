import React from "react";
import { ArrowRight, Compass, Layers, PhoneCall, TrendingUp } from "lucide-react";
import { SITE_CONFIG } from "../config/site-config";

export const EcosystemSection: React.FC = () => {
  const getIconBadge = (index: number) => {
    switch (index) {
      case 0:
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-sky-500/10 text-sky-400 border border-sky-500/25 shadow-inner">
            <Compass className="h-5 w-5" />
          </div>
        );
      case 1:
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 border border-purple-500/25 shadow-inner">
            <Layers className="h-5 w-5" />
          </div>
        );
      case 2:
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shadow-inner">
            <PhoneCall className="h-5 w-5" />
          </div>
        );
      default:
        return (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 shadow-inner">
            <TrendingUp className="h-5 w-5" />
          </div>
        );
    }
  };

  return (
    <section
      id="metodo"
      className="scroll-mt-28 py-20 md:py-28 bg-[#060914] text-white border-t border-slate-800/80 relative overflow-hidden"
    >
      {/* Glow Suave de Fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 w-[600px] h-[500px] bg-blue-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-6xl px-5 sm:px-8 relative z-10">
        {/* Header Direto e Sóbrio com Método A.C.C.O */}
        <div className="max-w-3xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span>MÉTODO A.C.C.O</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight max-w-3xl">
            Um ecossistema integrado, <span className="text-blue-400">não ações isoladas.</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-slate-300 font-sans leading-relaxed">
            Contratar posts avulsos ou rodar anúncios sem autoridade no perfil desperdiça orçamento. No Método A.C.C.O (Atrair, Construir, Converter e Otimizar), cada etapa cumpre uma função direta na decisão de compra do cliente.
          </p>
        </div>

        {/* Pipeline em 4 Cards Dark com Profundidade e Destaques Suaves */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {SITE_CONFIG.ecossistema.map((item, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/[0.08] bg-[#0A0F1E] p-6 sm:p-7 flex flex-col justify-between hover:border-blue-500/50 hover:bg-[#0E1528] transition-all duration-300 hover:-translate-y-1.5 shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  {getIconBadge(idx)}
                  <span className="font-mono text-xs font-bold text-slate-500 group-hover:text-blue-400 transition-colors">
                    Fase 0{idx + 1}
                  </span>
                </div>

                <span className="text-xs font-mono font-bold uppercase tracking-wider text-blue-400 block mb-1">
                  {item.fase}
                </span>

                <h3 className="font-heading font-extrabold text-lg text-white mb-2 tracking-tight">
                  {item.subtitulo}
                </h3>

                <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
                  {item.descricao}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-white/[0.06]">
                <ul className="space-y-1.5">
                  {item.canais.map((canal, cIdx) => (
                    <li
                      key={cIdx}
                      className="text-xs text-slate-300 flex items-center gap-2"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                      <span>{canal}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
