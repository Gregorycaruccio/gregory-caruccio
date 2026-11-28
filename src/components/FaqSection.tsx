import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { SITE_CONFIG } from "../config/site-config";

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section
      id="faq"
      className="scroll-mt-28 py-20 md:py-28 bg-[#050812] text-white border-t border-slate-800/80 relative overflow-hidden"
    >
      {/* Glow Suave de Fundo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/3 w-[650px] h-[500px] bg-blue-600/10 rounded-full blur-3xl -z-10"
      />

      <div className="mx-auto max-w-4xl px-5 sm:px-8 relative z-10">
        {/* Header Direto e Sóbrio */}
        <div className="max-w-2xl mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 border border-blue-500/30 bg-blue-950/60 text-blue-400 text-xs px-3.5 py-1.5 rounded-full font-bold uppercase tracking-wider mb-4 shadow-sm">
            <span>Perguntas Frequentes</span>
          </div>

          <h2 className="font-heading font-extrabold text-2xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-tight">
            Dúvidas frequentes sobre <span className="text-blue-400">a assessoria comercial.</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300 font-sans">
            Informações claras sobre investimento em anúncios, rotina de entregas, bots e contratos.
          </p>
        </div>

        {/* Accordions com Cards Dark e Destaque Azul */}
        <div className="space-y-3.5">
          {SITE_CONFIG.faq.map((item, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border border-blue-500/50 bg-[#0E1528] shadow-lg shadow-blue-950/50"
                    : "border border-white/[0.08] bg-[#080C18] hover:border-slate-700 hover:bg-[#0B1020]"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-5 sm:p-6 text-left cursor-pointer"
                >
                  <span className="font-heading font-extrabold text-sm sm:text-base text-white pr-4">
                    {item.pergunta}
                  </span>
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? "border-blue-400 bg-blue-500/20 text-blue-300 rotate-180"
                        : "border-slate-700 bg-slate-800/80 text-slate-400"
                    }`}
                  >
                    <ChevronDown className="h-4 w-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 sm:px-6 sm:pb-6 text-xs sm:text-sm text-slate-300 font-sans leading-relaxed border-t border-white/[0.06] pt-4 animate-in fade-in duration-150">
                    {item.resposta}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
