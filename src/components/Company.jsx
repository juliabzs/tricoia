import React from 'react';

export default function Company() {
  return (
    <section id="company" className="py-16 px-6 max-w-5xl mx-auto scroll-mt-16">
      <div className="rounded-2xl bg-[#0d0d12] border border-zinc-800/90 p-8 md:p-10 grid md:grid-cols-12 gap-8 items-center">
        <div className="md:col-span-7">
          <p className="text-xs font-mono uppercase tracking-wider text-purple-400">
            Nossa Empresa
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight mt-2">
            Tech & <span className="text-purple-400">Studio LabTech</span>
          </h2>
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
            Unimos engenharia de software e design de produto para resolver problemas reais de confiança digital e tornar a internet mais verdadeira.
          </p>

          <div className="mt-6 grid sm:grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-[#08080b] border border-zinc-800/80">
              <h4 className="text-sm font-semibold text-purple-400">Tech</h4>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Arquitetura de IA, segurança de dados e infraestrutura escalável B2B.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-[#08080b] border border-zinc-800/80">
              <h4 className="text-sm font-semibold text-purple-400">Studio TechLab</h4>
              <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                Design de interface (UX/UI), prototipagem rápida e experiência do usuário.
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 bg-[#08080b] border border-zinc-800 rounded-xl p-5 font-mono text-xs space-y-3">
          <div className="flex justify-between text-zinc-500 border-b border-zinc-800/80 pb-2.5">
            <span>STATUS</span>
            <span className="text-emerald-400">● ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Organização</span>
            <span className="text-zinc-200">TechLab</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Produto</span>
            <span className="text-purple-400">Trico IA</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Foco</span>
            <span className="text-zinc-200">Integridade de Dados Web</span>
          </div>
          <div className="flex justify-between">
            <span className="text-zinc-500">Edição</span>
            <span className="text-zinc-200">LabTech 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}