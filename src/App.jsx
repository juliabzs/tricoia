import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TricoAI from './components/TricoAI';
import About from './components/About';
import Company from './components/Company';
import Contact from './components/Contact';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08080b] text-zinc-100 font-sans antialiased selection:bg-purple-600/40 selection:text-purple-200 overflow-x-hidden">
      {/* Iluminação sutil de estúdio no topo (sem poluir o resto da tela) */}
      <div className="fixed top-[-180px] left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-purple-700/15 rounded-full blur-[140px] pointer-events-none" />

      {/* Textura de grid discreta */}
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '56px 56px',
        }}
      />

      <Navbar />
      <main className="relative z-10">
        <Hero />
        <TricoAI />
        <About />
        <Company />
        <Contact />
      </main>

      <footer className="border-t border-zinc-900 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-zinc-500">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-sm bg-purple-500 rotate-45" />
            <span className="font-mono font-semibold text-zinc-300">TRICO.IA</span>
            <span>— Tech & Studio TechLab</span>
          </div>
          <p className="font-mono">Ideathon FIAP + Start by Alura • 2026</p>
        </div>
      </footer>
    </div>
  );
}
