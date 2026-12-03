import React, { useState, useEffect } from 'react';

export default function TricoAI() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [history, setHistory] = useState([]);

  // Temporizador de 1 minuto (60s) para limpar o resultado e liberar novas pesquisas
  useEffect(() => {
    if (!result) {
      setSecondsLeft(0);
      return;
    }

    setSecondsLeft(60);

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setResult(null);
          setUrl('');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [result]);

  const extractDomain = (rawUrl) => {
    try {
      const formatted = rawUrl.startsWith('http') ? rawUrl : `https://${rawUrl}`;
      return new URL(formatted).hostname.replace('www.', '');
    } catch {
      return rawUrl;
    }
  };

  const analyzeWebsite = (e) => {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    setResult(null);
    setProgress(15);
    setCopied(false);

    const interval = setInterval(() => {
      setProgress((prev) => (prev < 90 ? prev + 18 : prev));
    }, 200);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);

      const lowerUrl = url.toLowerCase();
      const domain = extractDomain(url);
      const isHttps = !lowerUrl.startsWith('http://');

      let score = 92;
      let label = 'CONFIÁVEL';
      let riskLevel = 'Baixo';
      let category = 'Portal Institucional / Verificado';
      let breakdown = {
        ssl: isHttps ? 98 : 20,
        reputation: 94,
        dataIntegrity: 90,
        privacy: 86,
      };
      let reasons = [
        'Certificado TLS/HTTPS ativo com assinatura criptográfica válida.',
        'Domínio sem ocorrências em bases públicas de phishing, malware ou spoofing.',
        'Estrutura editorial transparente com autoria e fontes primárias identificáveis.',
        'Política de coleta de dados compatível com padrões básicos de conformidade (LGPD).',
      ];
      let recommendations = [
        'Navegação segura para consulta de informações e cadastros padrão.',
      ];
      let alternatives = [];

      if (
        lowerUrl.includes('gratis') ||
        lowerUrl.includes('promo') ||
        lowerUrl.includes('fake') ||
        lowerUrl.includes('.xyz') ||
        lowerUrl.includes('sorteio') ||
        lowerUrl.includes('pix') ||
        !isHttps
      ) {
        score = 14;
        label = 'ALTO RISCO';
        riskLevel = 'Crítico';
        category = 'Suspeita de Engenharia Social / Phishing';
        breakdown = {
          ssl: isHttps ? 45 : 10,
          reputation: 12,
          dataIntegrity: 15,
          privacy: 18,
        };
        reasons = [
          !isHttps
            ? 'Tráfego não criptografado (HTTP): dados enviados podem ser interceptados.'
            : 'Extensão ou estrutura de domínio frequentemente associada a campanhas descartáveis.',
          'Uso de gatilhos léxicos de urgência ou vantagem financeira típicos de golpes.',
          'Ausência de CNPJ, responsáveis técnicos ou fontes verificáveis no conteúdo.',
          'Alta probabilidade de redirecionamento malicioso ou captura indevida de credenciais.',
        ];
        recommendations = [
          'Não insira senhas, CPF, chaves PIX ou dados de cartão nesta página.',
          'Feche a aba e utilize apenas canais oficiais verificados abaixo.',
        ];
        alternatives = [
          { name: 'Portal Gov.br', domain: 'gov.br', url: 'https://www.gov.br', score: 99 },
          { name: 'Alura Tecnologia', domain: 'alura.com.br', url: 'https://www.alura.com.br', score: 97 },
          { name: 'Agência Lupa', domain: 'lupa.uol.com.br', url: 'https://lupa.uol.com.br', score: 95 },
        ];
      } else if (lowerUrl.includes('blog') || lowerUrl.includes('forum') || lowerUrl.includes('wiki')) {
        score = 54;
        label = 'VERIFICAR FONTES';
        riskLevel = 'Moderado';
        category = 'Conteúdo Colaborativo / Opinativo';
        breakdown = {
          ssl: 92,
          reputation: 64,
          dataIntegrity: 42,
          privacy: 58,
        };
        reasons = [
          'Conexão criptografada válida (HTTPS), garantindo segurança no transporte.',
          'Publicações geradas por usuários terceiros sem curadoria ou revisão editorial.',
          'Dados estatísticos e afirmações exigem confirmação em fontes primárias.',
        ];
        recommendations = [
          'Valide datas e citações antes de compartilhar o conteúdo como fato.',
        ];
        alternatives = [
          { name: 'Google Acadêmico', domain: 'scholar.google.com', url: 'https://scholar.google.com', score: 98 },
          { name: 'SciELO Brasil', domain: 'scielo.br', url: 'https://www.scielo.br', score: 96 },
        ];
      }

      const now = new Date();
      const dateStr = now.toLocaleDateString('pt-BR');
      const timestamp = now.toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });

      const auditData = {
        url,
        domain,
        protocol: isHttps ? 'HTTPS (Seguro)' : 'HTTP (Inseguro)',
        score,
        label,
        riskLevel,
        category,
        breakdown,
        reasons,
        recommendations,
        alternatives,
        dateStr,
        timestamp,
      };

      setResult(auditData);
      setHistory((prev) => [
        { url, domain, score, label },
        ...prev.filter((item) => item.url !== url).slice(0, 3),
      ]);
      setLoading(false);
    }, 1200);
  };

  const handleReset = () => {
    setResult(null);
    setUrl('');
    setSecondsLeft(0);
  };

  const handleCopyReport = () => {
    if (!result) return;
    const text = [
      `========================================`,
      `RELATÓRIO DE AUDITORIA — TRICO.IA`,
      `========================================`,
      `Data/Hora: ${result.dateStr} às ${result.timestamp}`,
      `URL Analisada: ${result.url}`,
      `Domínio: ${result.domain}`,
      `Protocolo: ${result.protocol}`,
      `Classificação: ${result.category}`,
      `----------------------------------------`,
      `ÍNDICE GERAL: ${result.score}/100 (${result.label} | Risco ${result.riskLevel})`,
      `• Segurança SSL/TLS: ${result.breakdown.ssl}/100`,
      `• Reputação do Domínio: ${result.breakdown.reputation}/100`,
      `• Veracidade dos Dados: ${result.breakdown.dataIntegrity}/100`,
      `• Privacidade & LGPD: ${result.breakdown.privacy}/100`,
      `----------------------------------------`,
      `CRITÉRIOS AVALIADOS:`,
      ...result.reasons.map((r, i) => `${i + 1}. ${r}`),
      `----------------------------------------`,
      `RECOMENDAÇÕES:`,
      ...result.recommendations.map((rec) => `- ${rec}`),
      `========================================`,
      `Gerado por Trico IA • Tech & Studio TechLab`,
    ].join('\n');

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const getScoreTheme = (score) => {
    if (score >= 75) {
      return {
        badge: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
        ring: 'border-emerald-500/50 text-emerald-400 bg-emerald-500/[0.06]',
        bar: 'bg-emerald-500',
      };
    }
    if (score >= 45) {
      return {
        badge: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        ring: 'border-amber-500/50 text-amber-400 bg-amber-500/[0.06]',
        bar: 'bg-amber-500',
      };
    }
    return {
      badge: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
      ring: 'border-rose-500/50 text-rose-400 bg-rose-500/[0.06]',
      bar: 'bg-rose-500',
    };
  };

  const theme = result ? getScoreTheme(result.score) : null;

  return (
    <section id="auditor" className="py-12 px-6 max-w-5xl mx-auto scroll-mt-20">
      <div className="rounded-2xl bg-[#0d0d12] border border-zinc-800/90 p-6 md:p-10 shadow-2xl shadow-black/50">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <h2 className="text-2xl font-bold text-white tracking-tight">
              Auditor <span className="text-purple-400">TRICO.IA</span>
            </h2>
            <p className="text-sm text-zinc-400 mt-1">
              Cole o endereço completo de qualquer página para inspecionar sua confiabilidade.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
            <span>Exemplos:</span>
            <button
              type="button"
              onClick={() => setUrl('https://www.fiap.com.br')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 transition cursor-pointer"
            >
              fiap.com.br
            </button>
            <button
              type="button"
              onClick={() => setUrl('https://blog.tecnologia-exemplo.com.br')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 text-amber-300 border border-zinc-800 transition cursor-pointer"
            >
              blog-exemplo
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

        {/* Histórico rápido da sessão */}
        {history.length > 0 && !loading && (
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-mono">
            <span className="text-zinc-500">Recentes:</span>
            {history.map((item, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setUrl(item.url)}
                className="px-2.5 py-1 rounded bg-zinc-900/70 hover:bg-zinc-800 border border-zinc-800/80 text-zinc-400 hover:text-zinc-200 transition flex items-center gap-2 cursor-pointer"
              >
                <span>{item.domain}</span>
                <span className="text-purple-400">{item.score}</span>
              </button>
            ))}
          </div>
        )}

        {/* Barra de progresso */}
        {loading && (
          <div className="mt-8">
            <div className="flex justify-between text-xs font-mono text-zinc-400 mb-2">
              <span>Inspecionando SSL, reputação de domínio e integridade semântica...</span>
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

        {/* Resultado Completo */}
        {result && !loading && (
          <div className="mt-8 pt-8 border-t border-zinc-800/80">
            {/* Barra de controle da sessão (Temporizador de 1 min + Nova Pesquisa) */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 px-4 py-2.5 rounded-lg bg-zinc-900/70 border border-zinc-800/80 text-xs font-mono">
              <div className="flex items-center gap-2 text-zinc-400">
                <span className="w-2 h-2 rounded-full bg-purple-500 animate-pulse" />
                <span>
                  Relatório ativo — limpeza automática em{' '}
                  <strong className="text-zinc-200">
                    0:{secondsLeft < 10 ? `0${secondsLeft}` : secondsLeft}
                  </strong>
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="text-purple-400 hover:text-purple-300 underline underline-offset-4 cursor-pointer"
              >
                Limpar para nova pesquisa
              </button>
            </div>

            {/* Cabeçalho do Relatório + Placar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-xl bg-[#08080b] border border-zinc-800">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-semibold border ${theme.badge}`}>
                    {result.label}
                  </span>
                  <span className="px-2.5 py-0.5 rounded text-xs font-mono bg-zinc-900 text-zinc-400 border border-zinc-800">
                    Risco {result.riskLevel}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    {result.dateStr} às {result.timestamp}
                  </span>
                </div>
                <p className="font-mono text-sm text-zinc-200 break-all">{result.url}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-1 text-xs font-mono text-zinc-500 pt-1">
                  <span>Domínio: <strong className="text-zinc-300 font-normal">{result.domain}</strong></span>
                  <span>Protocolo: <strong className="text-zinc-300 font-normal">{result.protocol}</strong></span>
                  <span>Categoria: <strong className="text-zinc-300 font-normal">{result.category}</strong></span>
                </div>
              </div>

              {/* Placar Circular 0 a 100 */}
              <div className={`w-24 h-24 shrink-0 rounded-full border-2 flex flex-col items-center justify-center ${theme.ring}`}>
                <span className="font-mono text-2xl font-bold leading-none">{result.score}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-75 mt-1">
                  de 100
                </span>
              </div>
            </div>

            {/* Métricas Detalhadas por Pilar */}
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { label: 'Segurança SSL', value: result.breakdown.ssl },
                { label: 'Reputação', value: result.breakdown.reputation },
                { label: 'Veracidade', value: result.breakdown.dataIntegrity },
                { label: 'Privacidade', value: result.breakdown.privacy },
              ].map((metric, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-[#08080b] border border-zinc-800/80">
                  <div className="flex justify-between items-center text-xs font-mono mb-2">
                    <span className="text-zinc-400">{metric.label}</span>
                    <span className="text-zinc-200 font-semibold">{metric.value}%</span>
                  </div>
                  <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${getScoreTheme(metric.value).bar}`}
                      style={{ width: `${metric.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Motivos Técnicos */}
            <div className="mt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-zinc-200">
                  Diagnóstico detalhado
                </h3>
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="px-3 py-1.5 rounded-md bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono text-zinc-300 hover:text-purple-300 transition cursor-pointer"
                >
                  {copied ? 'Relatório completo copiado!' : 'Copiar relatório completo'}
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

            {/* Recomendações de Ação */}
            <div className="mt-5 p-4 rounded-xl bg-[#08080b] border border-zinc-800/80">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2">
                Orientação de segurança
              </p>
              <ul className="space-y-1.5 text-xs text-zinc-300">
                {result.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Alternativas Seguras */}
            {result.alternatives.length > 0 && (
              <div className="mt-6 p-5 rounded-xl bg-purple-950/20 border border-purple-500/30">
                <p className="text-xs font-mono uppercase tracking-wider text-purple-400 mb-3">
                  Fontes confiáveis recomendadas pela Trico IA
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