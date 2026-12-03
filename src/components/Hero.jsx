import React from 'react';

export default function Hero() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-36 pb-16 px-6 max-w-5xl mx-auto">
      <div className="flex flex-col items-start md:items-center md:text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-400 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
          <span>v1.0 • TECH & STUDIO TECHLAB</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.12] max-w-4xl">
          Saiba se um site é legítimo antes de{' '}
          <span className="bg-gradient-to-r from-purple-400 via-violet-400 to-indigo-400 bg-clip-text text-transparent">
            compartilhar seus dados.
          </span>
        </h1>

        <p className="mt-6 text-zinc-400 text-base md:text-lg max-w-2xl leading-relaxed">
          A Trico IA cruza certificados, histórico de domínio e padrões de desinformação para entregar um índice de confiança de 0 a 100 em menos de dois segundos.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={(e) => scrollTo(e, 'auditor')}
            className="px-6 py-3 rounded-lg bg-purple-600 hover:bg-purple-500 border border-purple-400/30 text-sm font-semibold text-white transition cursor-pointer"
          >
            Verificar um link agora
          </button>
          <button
            type="button"
            onClick={(e) => scrollTo(e, 'contact')}
            className="px-6 py-3 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-sm font-medium text-zinc-300 transition cursor-pointer"
          >
            Licenciar API para empresas
          </button>
        </div>

        {/* Métricas integradas em barra estruturada */}
        <div className="mt-14 w-full grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800/70 border border-zinc-800/80 rounded-xl overflow-hidden">
          <div className="bg-[#0c0c10] p-5 text-left">
            <p className="font-mono text-lg md:text-xl font-semibold text-white">Menor que 2s</p>
            <p className="text-xs text-zinc-500 mt-1">Tempo médio de varredura</p>
          </div>
          <div className="bg-[#0c0c10] p-5 text-left">
            <p className="font-mono text-lg md:text-xl font-semibold text-purple-400">0 — 100</p>
            <p className="text-xs text-zinc-500 mt-1">Score de confiabilidade</p>
          </div>
          <div className="bg-[#0c0c10] p-5 text-left">
            <p className="font-mono text-lg md:text-xl font-semibold text-white">B2C & API</p>
            <p className="text-xs text-zinc-500 mt-1">Uso pessoal e corporativo</p>
          </div>
          <div className="bg-[#0c0c10] p-5 text-left">
            <p className="font-mono text-lg md:text-xl font-semibold text-emerald-400">24/7</p>
            <p className="text-xs text-zinc-500 mt-1">Monitoramento contínuo</p>
          </div>
        </div>
      </div>
    </section>
  );
}