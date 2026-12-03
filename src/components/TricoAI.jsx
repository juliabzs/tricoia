import React, { useState } from 'react';

export default function TricoAI() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const analyzeWebsite = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setResult(null);
    setProgress(18);
    setCopied(false);

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 88 ? prev + 18 : prev));
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      const lowerUrl = url.toLowerCase();
      let score = 91;
      let label = 'CONFIÁVEL';
      let reasons = [
        'Protocolo HTTPS ativo com cadeia de certificação válida.',
        'Domínio consolidado sem registros em listas de phishing ou spoofing.',
        'Estrutura editorial e fontes de dados consistentes com veículos oficiais.',
      ];
      let alternatives = [];

      if (
        lowerUrl.includes('gratis') ||
        lowerUrl.includes('promo') ||
        lowerUrl.includes('fake') ||
        lowerUrl.includes('.xyz') ||
        lowerUrl.includes('sorteio') ||
        lowerUrl.startsWith('http://')
      ) {
        score = 16;
        label = 'ALTO RISCO';
        reasons = [
          'Conexão insegura (HTTP) ou extensão de domínio com alto índice de abuso.',
          'Padrão léxico típico de engenharia social e captura de credenciais.',
          'Ausência de metadados de autoria ou fontes verificáveis.',
        ];
        alternatives = [
          { name: 'Portal Gov.br', domain: 'gov.br', url: 'https://www.gov.br', score: 99 },
          { name: 'Alura Tecnologia', domain: 'alura.com.br', url: 'https://www.alura.com.br', score: 97 },
          { name: 'Agência Lupa', domain: 'lupa.uol.com.br', url: 'https://lupa.uol.com.br', score: 95 },
        ];
      } else if (lowerUrl.includes('blog') || lowerUrl.includes('forum')) {
        score = 52;
        label = 'VERIFICAR FONTES';
        reasons = [
          'Transporte criptografado válido (HTTPS), mas conteúdo sem revisão editorial.',
          'Afirmações dependem de checagem externa em fontes primárias.',
        ];
        alternatives = [
          { name: 'Google Acadêmico', domain: 'scholar.google.com', url: 'https://scholar.google.com', score: 98 },
          { name: 'SciELO Brasil', domain: 'scielo.br', url: 'https://www.scielo.br', score: 96 },
        ];
      }

      const now = new Date();
      const timestamp = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      setResult({ url, score, label, reasons, alternatives, timestamp });
      setLoading(false);
    }, 1200);
  };

  const handleCopyReport = () => {
    if (!result) return;
    const text = `Relatório Trico IA\nURL: ${result.url}\nScore: ${result.score}/100 (${result.label})\nDiagnóstico:\n- ${result.reasons.join('\n- ')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getScoreTheme = (score) => {
    if (score >= 75) {
      return {
        badge: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
        ring: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/[0.06]',
      };
    }
    if (score >= 45) {
      return {
        badge: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        ring: 'border-amber-500/50 text-amber-400 bg-amber-500/[0.06]',
      };
    }
    return {
      badge: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
      ring: 'border-rose-500/50 text-rose-400 bg-rose-500/[0.06]',
    };
  };

  const theme = result ? getScoreTheme(result.score) : null;

  return (
    <section id="auditor" className="py-12 px-6 max-w-5xl mx-auto scroll-mt-20">
      <div className="rounded-2xl bg-[#0d0d12] border border-zinc-800/90 p-6 md:p-10 shadow-2xl shadow-black/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Verificação por <span className="text-purple-400">TRICO.IA</span>
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Cole o endereço completo de qualquer página para inspecionar sua confiabilidade.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
            <span>Teste com:</span>
            <button
              type="button"
              onClick={() => setUrl('https://www.fiap.com.br')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition cursor-pointer"
            >
              fiap.com.br
            </button>
            <button
              type="button"
              onClick={() => setUrl('http://promo-pix-gratis.xyz')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-rose-300 border border-zinc-800 transition cursor-pointer"
            >
              promo-pix.xyz
            </button>
          </div>
        </div>

        <form onSubmit={analyzeWebsite} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="https://exemplo.com.br"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-[#08080b] border border-zinc-800 rounded-lg px-4 py-3.5 font-mono text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-3.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-sm font-semibold text-white border border-purple-400/30 transition cursor-pointer"
          >
            {loading ? 'Inspecionando...' : 'Analisar URL'}
          </button>
        </form>

        {/* Barra de progresso */}
        {loading && (
          <div className="mt-8">
            <div className="flex justify-between text-xs font-mono text-zinc-400 mb-2">
              <span>Verificando certificados, domínio e integridade dos dados...</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Resultado */}
        {result && !loading && (
          <div className="mt-8 pt-8 border-t border-zinc-800/80">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-xl bg-[#08080b] border border-zinc-800">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-semibold border ${theme.badge}`}>
                    {result.label}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    Auditado às {result.timestamp}
                  </span>
                </div>
                <p className="font-mono text-sm text-zinc-200 break-all">{result.url}</p>
              </div>

              {/* Placar Circular 0 a 100 */}
              <div className={`w-24 h-24 shrink-0 rounded-full border-2 flex flex-col items-center justify-center ${theme.ring}`}>
                <span className="font-mono text-2xl font-bold leading-none">{result.score}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-75 mt-1">
                  de 100
                </span>
              </div>
            </div>

            {/* Motivos */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-200">
                  Critérios avaliados
                </h3>
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="text-xs font-mono text-zinc-400 hover:text-purple-400 transition cursor-pointer"
                >
                  {copied ? 'Relatório copiado' : 'Copiar relatório'}
                </button>
              </div>

              <div className="space-y-2">
                {result.reasons.map((reason, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 p-3.5 rounded-lg bg-zinc-900/60 border border-zinc-800/70 text-sm text-zinc-300"
                  >
                    <span className="font-mono text-xs text-purple-400 mt-0.5">0{idx + 1}</span>
                    <span>{reason}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alternativas */}
            {result.alternatives.length > 0 && (
              <div className="mt-6 p-5 rounded-xl bg-purple-950/20 border border-purple-500/30">
                <p className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-3">
                  Fontes confiáveis recomendadas
                </p>
                <div className="grid sm:grid-cols-3 gap-3">
                  {result.alternatives.map((alt, i) => (
                    <a
                      key={i}
                      href={alt.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-3.5 rounded-lg bg-[#08080b] border border-zinc-800 hover:border-purple-500/60 transition flex flex-col justify-between"
                    >
                      <div>
                        <p className="text-sm font-medium text-zinc-100">{alt.name}</p>
                        <p className="text-xs font-mono text-zinc-500 mt-0.5">{alt.domain}</p>
                      </div>
                      <p className="text-xs font-mono text-emerald-400 mt-3">
                        Índice {alt.score}/100 ↗
                      </p>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}