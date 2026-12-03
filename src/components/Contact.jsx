import React, { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', problem: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.problem) return;
    setSent(true);
    setFormData({ name: '', email: '', problem: '' });
  };

  return (
    <section id="contact" className="py-20 px-6 max-w-5xl mx-auto scroll-mt-16">
      <div className="grid md:grid-cols-12 gap-10 items-start">
        <div className="md:col-span-5">
          <p className="text-xs font-mono uppercase tracking-wider text-purple-400">
            Entre em contato!
          </p>
          <h2 className="text-3xl font-bold text-white tracking-tight mt-2">
            Leve a Trico IA para a sua empresa.
          </h2>
          <p className="text-sm text-zinc-400 mt-4 leading-relaxed">
            Quer integrar nossa API de verificação de dados ou contratar a Tech & Studio TechLab para um projeto? Envie os detalhes ao lado.
          </p>

          <div className="mt-8 space-y-2.5 text-xs font-mono text-zinc-400 border-t border-zinc-800/80 pt-6">
            <p>studiotechlab@contato.com.br</p>
            <p>Guarulhos, SP — Brasil</p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="md:col-span-7 bg-[#0d0d12] border border-zinc-800/90 rounded-2xl p-6 md:p-8 space-y-5"
        >
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">Nome</label>
              <input
                type="text"
                required
                placeholder="Seu nome completo aqui"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full bg-[#08080b] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-zinc-400 mb-1.5">E-mail</label>
              <input
                type="email"
                required
                placeholder="empresa@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full bg-[#08080b] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-400 mb-1.5">
              Situação
            </label>
            <textarea
              rows="4"
              required
              placeholder="Descreva brevemente como podemos ajudar..."
              value={formData.problem}
              onChange={(e) => setFormData({ ...formData, problem: e.target.value })}
              className="w-full bg-[#08080b] border border-zinc-800 rounded-lg px-3.5 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-purple-600 hover:bg-purple-500 border border-purple-400/30 text-sm font-semibold text-white transition cursor-pointer"
          >
            Enviar proposta.
          </button>

          {sent && (
            <p className="text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 text-center">
              A mensagem foi enviada com sucesso! A equipe da Tech & Studio TechLab retornará em breve.
            </p>
          )}
        </form>
      </div>
    </section>
  );
}