import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 max-w-5xl mx-auto scroll-mt-16">
      <div className="mb-10">
        <p className="text-xs font-mono uppercase tracking-wider text-purple-400">
          Funcionamento
        </p>
        <h2 className="text-3xl font-bold text-white tracking-tight mt-2">
          Uma camada de proteção para o usuário e os seus dados.
        </h2>
      </div>

      {/* Bento Grid Assimétrico */}
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2 p-7 rounded-2xl bg-[#0d0d12] border border-zinc-800/90 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono text-zinc-500">01 — O PROBLEMA REAL</span>
            <h3 className="text-xl font-bold text-white mt-2">
              Desinformação e sites clonados escalaram mais rápido que a atenção humana.
            </h3>
            <p className="text-sm text-zinc-400 mt-3 leading-relaxed">
              Todos os dias, usuários entregam dados pessoais em páginas falsas e empresas sofrem danos reputacionais por links fraudulentos compartilhados em massa. A Trico IA automatiza a triagem técnica que antes exigia conhecimento em segurança da informação.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-800/80 grid grid-cols-3 gap-4 text-xs font-mono">
            <div>
              <p className="text-purple-400 font-semibold">Etapa 01</p>
              <p className="text-zinc-400 mt-1">Leitura de domínio e SSL</p>
            </div>
            <div>
              <p className="text-purple-400 font-semibold">Etapa 02</p>
              <p className="text-zinc-400 mt-1">Análise semântica dos dados</p>
            </div>
            <div>
              <p className="text-purple-400 font-semibold">Etapa 03</p>
              <p className="text-zinc-400 mt-1">Score + rotas seguras</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="p-6 rounded-2xl bg-[#0d0d12] border border-zinc-800/90 flex-1">
            <span className="text-xs font-mono text-zinc-500">02 — PARA AS PESSOAS</span>
            <h4 className="text-base font-bold text-white mt-2">
              Checagem instantânea
            </h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Consulte lojas, promoções e notícias antes de preencher cadastros ou realizar pagamentos.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#0d0d12] border border-zinc-800/90 flex-1">
            <span className="text-xs font-mono text-zinc-500">03 — PARA AS EMPRESAS</span>
            <h4 className="text-base font-bold text-white mt-2">
              Integração via API
            </h4>
            <p className="text-xs text-zinc-400 mt-2 leading-relaxed">
              Bancos, redes sociais e e-commerces podem plugar nosso motor para bloquear links maliciosos automaticamente.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}