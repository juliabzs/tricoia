import React from 'react';

export default function Navbar() {
  const scrollTo = (e, id) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#08080b]/80 backdrop-blur-md border-b border-white/[0.07]">
      <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
        <a
          href="#home"
          onClick={(e) => scrollTo(e, 'home')}
          className="font-mono text-lg font-bold tracking-tight flex items-center gap-2.5"
        >
          <span className="w-2.5 h-2.5 rounded-sm bg-purple-500 rotate-45" />
          <span className="text-white">
            TRICO<span className="text-purple-400">.IA</span>
          </span>
        </a>

        <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
          <a href="#home" onClick={(e) => scrollTo(e, 'home')} className="hover:text-white transition">
            Início
          </a>
          <a href="#auditor" onClick={(e) => scrollTo(e, 'auditor')} className="hover:text-white transition">
            Trico IA
          </a>
          <a href="#about" onClick={(e) => scrollTo(e, 'about')} className="hover:text-white transition">
            Funcionamento
          </a>
          <a href="#company" onClick={(e) => scrollTo(e, 'company')} className="hover:text-white transition">
            Empresa
          </a>
          <a href="#contact" onClick={(e) => scrollTo(e, 'contact')} className="hover:text-white transition">
            Contato
          </a>
        </div>

        <button
          type="button"
          onClick={(e) => scrollTo(e, 'auditor')}
          className="bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold px-4 py-2 rounded-lg border border-purple-400/30 transition cursor-pointer"
        >
          Verificar URL
        </button>
      </div>
    </nav>
  );
}