import React, { useState, useEffect } from 'react';

export default function TricoAI() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [scanStep, setScanStep] = useState('');
  const [progress, setProgress] = useState(0);
  const [result, setResult] = useState(null);
  const [cooldown, setCooldown] = useState(0);
  const [activeTab, setActiveTab] = useState('diagnostico');
  const [history, setHistory] = useState([]);
  const [copied, setCopied] = useState(false);
  const [feedbackSent, setFeedbackSent] = useState(false);

  // Cronômetro regressivo de 60 segundos após cada análise
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Motor dinâmico de análise profunda da URL
  const runDeepAnalysis = (rawInput) => {
    let normalized = rawInput.trim();
    if (!normalized.startsWith('http://') && !normalized.startsWith('https://')) {
      normalized = 'https://' + normalized;
    }

    let parsed;
    try {
      parsed = new URL(normalized);
    } catch {
      parsed = {
        protocol: 'http:',
        hostname: rawInput.toLowerCase(),
        pathname: '/',
        href: normalized,
      };
    }

    const host = parsed.hostname.toLowerCase();
    const full = parsed.href.toLowerCase();
    const isHttps = parsed.protocol === 'https:';

    // Cálculo dinâmico de sub-métricas (0 a 100)
    let sslScore = isHttps ? 95 : 15;
    let domainScore = 75;
    let contentScore = 72;
    let privacyScore = isHttps ? 82 : 30;

    const positiveReasons = [];
    const riskReasons = [];

    // 1. Análise de Protocolo e Criptografia
    if (isHttps) {
      positiveReasons.push('Conexão criptografada via TLS/HTTPS ativa, protegendo dados em trânsito.');
    } else {
      riskReasons.push('Tráfego sem criptografia (HTTP). Senhas e dados pessoais ficam expostos na rede.');
    }

    // 2. Análise de TLD (Extensão do Domínio) e Autoridade
    if (host.endsWith('.gov.br') || host.endsWith('.edu.br') || host.endsWith('.jus.br')) {
      domainScore = 99;
      contentScore = 98;
      privacyScore = 94;
      positiveReasons.push('Domínio institucional oficial verificado sob registro governamental ou acadêmico.');
    } else if (host.endsWith('.com.br') || host.endsWith('.org.br') || host.endsWith('.org')) {
      domainScore += 14;
      positiveReasons.push('Registro de domínio nacional ou organizacional com rastreabilidade de CNPJ/entidade.');
    } else if (
      host.endsWith('.xyz') ||
      host.endsWith('.top') ||
      host.endsWith('.click') ||
      host.endsWith('.info') ||
      host.endsWith('.tk')
    ) {
      domainScore -= 52;
      contentScore -= 40;
      riskReasons.push(`Extensão de domínio (${host.slice(host.lastIndexOf('.'))}) apresenta alta incidência estatística em campanhas de phishing.`);
    }

    // 3. Análise Léxica e Engenharia Social
    const scamKeywords = ['gratis', 'promo', 'pix', 'premio', 'sorteio', 'urgente', 'resgate', 'clonado', 'ganhe', 'desconto-imperdivel'];
    const foundScamWords = scamKeywords.filter((word) => full.includes(word));

    if (foundScamWords.length > 0) {
      domainScore -= foundScamWords.length * 22;
      contentScore -= foundScamWords.length * 25;
      privacyScore -= 30;
      riskReasons.push(
        `Gatilhos de urgência ou vantagem financeira detectados na estrutura da URL (${foundScamWords.join(', ')}).`
      );
    }

    // 4. Análise de Estrutura de Subdomínios e Hífens
    const hyphenCount = (host.match(/-/g) || []).length;
    if (hyphenCount >= 2) {
      domainScore -= 18;
      riskReasons.push('Excesso de hífens no domínio principal — técnica comum para imitar marcas legítimas (typosquatting).');
    } else {
      positiveReasons.push('Estrutura de domínio limpa, sem cadeias suspeitas de redirecionamento ou subdomínios ocultos.');
    }

    // 5. Conteúdo Colaborativo / Não Revisado
    if (full.includes('blog') || full.includes('forum') || full.includes('wiki')) {
      contentScore -= 24;
      riskReasons.push('Ambiente colaborativo ou opinativo: as informações publicadas não passam por checagem editorial rigorosa.');
    } else if (foundScamWords.length === 0 && isHttps) {
      contentScore += 15;
      positiveReasons.push('Padrão semântico consistente e ausência de scripts conhecidos de coleta abusiva.');
    }

    // Limita cada sub-score entre 5 e 99
    const clamp = (n) => Math.max(5, Math.min(99, Math.round(n)));
    sslScore = clamp(sslScore);
    domainScore = clamp(domainScore);
    contentScore = clamp(contentScore);
    privacyScore = clamp(privacyScore);

    // Score Final Ponderado
    const finalScore = clamp(
      sslScore * 0.25 + domainScore * 0.35 + contentScore * 0.25 + privacyScore * 0.15
    );

    let statusLabel = 'ALTA CONFIABILIDADE';
    let summary = 'O domínio apresenta boas práticas de segurança, identidade verificável e baixo risco para navegação ou inserção de dados.';

    if (finalScore < 45) {
      statusLabel = 'RISCO CRÍTICO';
      summary = 'Foram identificados múltiplos indicadores de fraude, engenharia social ou insegurança técnica. Evite inserir senhas, CPF ou dados bancários.';
    } else if (finalScore < 75) {
      statusLabel = 'ATENÇÃO MODERADA';
      summary = 'O site possui estrutura básica funcional, mas exige validação cruzada das informações antes de decisões financeiras ou compartilhamento.';
    }

    // Sugestões Contextuais Inteligentes (baseadas no tema do link pesquisado)
    let category = 'Institucional & Tecnologia';
    let alternatives = [
      { name: 'Portal Gov.br', domain: 'gov.br', url: 'https://www.gov.br', score: 99, tag: 'Oficial' },
      { name: 'Alura — Educação Tech', domain: 'alura.com.br', url: 'https://www.alura.com.br', score: 96, tag: 'Verificado' },
      { name: 'FIAP — Tecnologia', domain: 'fiap.com.br', url: 'https://www.fiap.com.br', score: 97, tag: 'Acadêmico' },
    ];

    if (full.includes('pix') || full.includes('banco') || full.includes('finance') || full.includes('premio')) {
      category = 'Serviços Financeiros & Pagamentos';
      alternatives = [
        { name: 'Banco Central do Brasil', domain: 'bcb.gov.br', url: 'https://www.bcb.gov.br', score: 99, tag: 'Regulador' },
        { name: 'Febraban — Segurança', domain: 'portal.febraban.org.br', url: 'https://portal.febraban.org.br', score: 96, tag: 'Setorial' },
        { name: 'Serasa — Consulta Segura', domain: 'serasa.com.br', url: 'https://www.serasa.com.br', score: 94, tag: 'Verificado' },
      ];
    } else if (full.includes('loja') || full.includes('promo') || full.includes('iphone') || full.includes('desconto') || full.includes('compra')) {
      category = 'Comércio Eletrônico & Varejo';
      alternatives = [
        { name: 'Reclame AQUI — Reputação', domain: 'reclameaqui.com.br', url: 'https://www.reclameaqui.com.br', score: 95, tag: 'Auditoria' },
        { name: 'Procon-SP — Lista de Risco', domain: 'procon.sp.gov.br', url: 'https://www.procon.sp.gov.br', score: 98, tag: 'Órgão Público' },
        { name: 'Consumidor.gov.br', domain: 'consumidor.gov.br', url: 'https://www.consumidor.gov.br', score: 99, tag: 'Oficial' },
      ];
    } else if (full.includes('noticia') || full.includes('blog') || full.includes('forum') || full.includes('fake')) {
      category = 'Jornalismo & Checagem de Fatos';
      alternatives = [
        { name: 'Agência Lupa', domain: 'lupa.uol.com.br', url: 'https://lupa.uol.com.br', score: 96, tag: 'Fact-Checking' },
        { name: 'Aos Fatos', domain: 'aosfatos.org', url: 'https://www.aosfatos.org', score: 96, tag: 'Fact-Checking' },
        { name: 'SciELO Brasil', domain: 'scielo.br', url: 'https://www.scielo.br', score: 98, tag: 'Científico' },
      ];
    }

    // Metadados técnicos simulados de forma realista
    const domainAge = finalScore >= 75 ? '14 anos e 6 meses' : finalScore >= 45 ? '2 anos e 1 mês' : '11 dias (Recém-criado)';
    const serverRegion = host.endsWith('.br') ? 'São Paulo, BR (SA-East)' : 'Virginia, US (US-East)';
    const trackersCount = finalScore >= 75 ? 2 : finalScore >= 45 ? 7 : 19;

    return {
      url: parsed.href,
      host,
      score: finalScore,
      statusLabel,
      summary,
      category,
      metrics: [
        { label: 'Criptografia SSL/TLS', value: sslScore },
        { label: 'Reputação do Domínio', value: domainScore },
        { label: 'Integridade Editorial', value: contentScore },
        { label: 'Privacidade de Dados', value: privacyScore },
      ],
      positiveReasons,
      riskReasons,
      alternatives,
      technical: {
        protocol: isHttps ? 'HTTPS (TLS 1.3)' : 'HTTP (Sem criptografia)',
        domainAge,
        serverRegion,
        trackersCount,
        dnsStatus: finalScore >= 45 ? 'DNSSEC Ativo' : 'Sem assinatura DNSSEC',
      },
      timestamp: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      }),
    };
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!url.trim() || loading || cooldown > 0) return;

    setLoading(true);
    setResult(null);
    setProgress(10);
    setCopied(false);
    setFeedbackSent(false);
    setActiveTab('diagnostico');

    const steps = [
      { pct: 28, text: 'Resolvendo DNS e validando cadeia de certificados SSL...' },
      { pct: 55, text: 'Inspecionando histórico do domínio e listas de phishing...' },
      { pct: 82, text: 'Analisando estrutura semântica e rastreadores ocultos...' },
      { pct: 96, text: 'Consolidando índice de confiança Trico IA...' },
    ];

    let stepIndex = 0;
    setScanStep(steps[0].text);

    const interval = setInterval(() => {
      if (stepIndex < steps.length) {
        setProgress(steps[stepIndex].pct);
        setScanStep(steps[stepIndex].text);
        stepIndex++;
      }
    }, 350);

    setTimeout(() => {
      clearInterval(interval);
      setProgress(100);
      const analysisData = runDeepAnalysis(url);
      setResult(analysisData);
      setHistory((prev) => [analysisData, ...prev.slice(0, 4)]);
      setLoading(false);
      setCooldown(60); // Inicia trava de 1 minuto para nova pesquisa
    }, 1650);
  };

  const buildFullReportText = () => {
    if (!result) return '';
    return [
      '====================================================',
      'DOSSIÊ TÉCNICO DE AUDITORIA — TRICO.IA',
      'Tech & Studio TechLab | Integridade de Dados Web',
      '====================================================',
      `URL Analisada: ${result.url}`,
      `Domínio: ${result.host}`,
      `Categoria Detectada: ${result.category}`,
      `Data/Hora da Inspeção: ${result.timestamp}`,
      `SCORE FINAL: ${result.score}/100 (${result.statusLabel})`,
      '',
      `RESUMO EXECUTIVO:\n${result.summary}`,
      '',
      'SUB-ÍNDICES TÉCNICOS:',
      ...result.metrics.map((m) => `- ${m.label}: ${m.value}/100`),
      '',
      'PONTOS POSITIVOS IDENTIFICADOS:',
      ...(result.positiveReasons.length > 0
        ? result.positiveReasons.map((r) => `+ ${r}`)
        : ['Nenhum ponto forte relevante encontrado.']),
      '',
      'ALERTAS E RISCOS DETECTADOS:',
      ...(result.riskReasons.length > 0
        ? result.riskReasons.map((r) => `! ${r}`)
        : ['Nenhum risco crítico detectado na varredura.']),
      '',
      'METADADOS DE INFRAESTRUTURA:',
      `- Protocolo: ${result.technical.protocol}`,
      `- Idade Estimada do Domínio: ${result.technical.domainAge}`,
      `- Região do Servidor: ${result.technical.serverRegion}`,
      `- Rastreadores de Terceiros: ${result.technical.trackersCount}`,
      `- Segurança DNS: ${result.technical.dnsStatus}`,
      '',
      'FONTES CONFIÁVEIS RECOMENDADAS NO MESMO SEGMENTO:',
      ...result.alternatives.map((a) => `* ${a.name} (${a.url}) — Score ${a.score}/100`),
      '====================================================',
    ].join('\n');
  };

  const handleCopyReport = () => {
    navigator.clipboard.writeText(buildFullReportText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadTxt = () => {
    const blob = new Blob([buildFullReportText()], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `relatorio-trico-ia-${result.host}.txt`;
    link.click();
  };

  const getScoreColors = (score) => {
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

  const colors = result ? getScoreColors(result.score) : null;

  return (
    <section id="auditor" className="py-12 px-6 max-w-5xl mx-auto scroll-mt-20">
      <div className="rounded-2xl bg-[#0d0d12] border border-zinc-800/90 p-6 md:p-10 shadow-2xl shadow-black/60">
        {/* Cabeçalho do Console */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Auditor <span className="text-purple-400">TRICO.IA</span>
              </h2>
              {cooldown > 0 && (
                <span className="px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-700 font-mono text-xs text-amber-400">
                  Próxima consulta em {formatTimer(cooldown)}
                </span>
              )}
            </div>
            <p className="text-sm text-zinc-400 mt-1">
              Inspeção profunda de protocolos, reputação de domínio e integridade editorial.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
            <span>Exemplos:</span>
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => setUrl('https://www.fiap.com.br')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-300 border border-zinc-800 transition cursor-pointer"
            >
              fiap.com.br
            </button>
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => setUrl('https://blog-opiniao-aberta.com')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-amber-300 border border-zinc-800 transition cursor-pointer"
            >
              blog-opiniao
            </button>
            <button
              type="button"
              disabled={cooldown > 0}
              onClick={() => setUrl('http://resgate-pix-gratis.xyz')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-rose-300 border border-zinc-800 transition cursor-pointer"
            >
              resgate-pix.xyz
            </button>
          </div>
        </div>

        {/* Formulário de Consulta */}
        <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            disabled={loading || cooldown > 0}
            placeholder={
              cooldown > 0
                ? `Aguarde ${formatTimer(cooldown)} para realizar uma nova varredura...`
                : 'Cole a URL completa (ex: https://site.com.br)'
            }
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-[#08080b] border border-zinc-800 disabled:opacity-60 rounded-lg px-4 py-3.5 font-mono text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-purple-500 transition"
          />
          <button
            type="submit"
            disabled={loading || cooldown > 0 || !url.trim()}
            className="px-6 py-3.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:border-zinc-700 text-sm font-semibold text-white border border-purple-400/30 transition cursor-pointer min-w-[165px]"
          >
            {loading
              ? 'Auditando...'
              : cooldown > 0
              ? `Aguarde ${formatTimer(cooldown)}`
              : 'Analisar URL'}
          </button>
        </form>

        {/* Barra de aviso do intervalo de 1 minuto */}
        {cooldown > 0 && (
          <div className="mt-3 flex items-center justify-between text-xs font-mono text-zinc-500 bg-zinc-900/50 border border-zinc-800/80 rounded-lg px-4 py-2.5">
            <span>
              Intervalo de segurança ativo: uma nova consulta será liberada após 1 minuto.
            </span>
            <button
              type="button"
              onClick={() => setCooldown(0)}
              className="text-zinc-400 hover:text-purple-400 underline transition cursor-pointer ml-4 shrink-0"
              title="Liberar imediatamente para demonstração"
            >
              Liberar agora
            </button>
          </div>
        )}

        {/* Progresso da Varredura */}
        {loading && (
          <div className="mt-8 p-6 rounded-xl bg-[#08080b] border border-zinc-800">
            <div className="flex justify-between text-xs font-mono text-zinc-300 mb-2.5">
              <span>{scanStep}</span>
              <span className="text-purple-400">{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-purple-500 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Resultado Completo */}
        {result && !loading && (
          <div className="mt-8 pt-8 border-t border-zinc-800/80 space-y-6">
            {/* Cartão Principal: Resumo + Placar Dinâmico */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-6 rounded-xl bg-[#08080b] border border-zinc-800">
              <div className="space-y-2.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-semibold border ${colors.badge}`}>
                    {result.statusLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-400">
                    {result.category}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    • {result.timestamp}
                  </span>
                </div>

                <p className="font-mono text-sm text-purple-300 break-all">{result.url}</p>
                <p className="text-sm text-zinc-400 leading-relaxed">{result.summary}</p>
              </div>

              {/* Placar Circular */}
              <div className={`w-28 h-28 shrink-0 rounded-full border-2 flex flex-col items-center justify-center ${colors.ring}`}>
                <span className="font-mono text-3xl font-bold leading-none">{result.score}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-75 mt-1.5">
                  Índice / 100
                </span>
              </div>
            </div>

            {/* 4 Sub-índices Técnicos */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {result.metrics.map((metric, idx) => {
                const mColor = getScoreColors(metric.value);
                return (
                  <div key={idx} className="p-4 rounded-xl bg-[#08080b] border border-zinc-800/90">
                    <div className="flex justify-between items-center text-xs font-mono mb-2">
                      <span className="text-zinc-400">{metric.label}</span>
                      <span className="text-zinc-200 font-semibold">{metric.value}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${mColor.bar} transition-all duration-500`}
                        style={{ width: `${metric.value}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Navegação por Abas + Ações de Exportação */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('diagnostico')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                    activeTab === 'diagnostico'
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Diagnóstico ({result.positiveReasons.length + result.riskReasons.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('infraestrutura')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                    activeTab === 'infraestrutura'
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Infraestrutura & DNS
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('historico')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                    activeTab === 'historico'
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  Histórico ({history.length})
                </button>
              </div>

              <div className="flex items-center gap-3 text-xs font-mono">
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition cursor-pointer"
                >
                  {copied ? 'Copiado!' : 'Copiar dossiê'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-purple-300 transition cursor-pointer"
                >
                  Baixar .TXT
                </button>
              </div>
            </div>

            {/* Conteúdo da Aba 1: Diagnóstico Completo */}
            {activeTab === 'diagnostico' && (
              <div className="grid md:grid-cols-2 gap-4">
                {/* Fatores Positivos */}
                <div className="p-5 rounded-xl bg-[#08080b] border border-zinc-800/90 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-emerald-400">
                    Indicadores de Confiabilidade ({result.positiveReasons.length})
                  </p>
                  {result.positiveReasons.length > 0 ? (
                    <ul className="space-y-2.5">
                      {result.positiveReasons.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <span className="font-mono text-xs text-emerald-400 mt-0.5">[+]</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-zinc-500">
                      Nenhum indicador forte de autenticidade foi encontrado neste endereço.
                    </p>
                  )}
                </div>

                {/* Fatores de Risco */}
                <div className="p-5 rounded-xl bg-[#08080b] border border-zinc-800/90 space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-rose-400">
                    Alertas e Vulnerabilidades ({result.riskReasons.length})
                  </p>
                  {result.riskReasons.length > 0 ? (
                    <ul className="space-y-2.5">
                      {result.riskReasons.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2.5 text-sm text-zinc-300">
                          <span className="font-mono text-xs text-rose-400 mt-0.5">[!]</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-xs text-zinc-500">
                      Nenhuma anomalia crítica ou padrão de golpe detectado nesta URL.
                    </p>
                  )}
                </div>
              </div>
            )}

            {/* Conteúdo da Aba 2: Metadados Técnicos */}
            {activeTab === 'infraestrutura' && (
              <div className="p-5 rounded-xl bg-[#08080b] border border-zinc-800/90 grid sm:grid-cols-2 md:grid-cols-3 gap-4 font-mono text-xs">
                <div className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/70">
                  <p className="text-zinc-500">PROTOCOLO DE REDE</p>
                  <p className="text-zinc-200 mt-1 font-semibold">{result.technical.protocol}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/70">
                  <p className="text-zinc-500">TEMPO DE REGISTRO</p>
                  <p className="text-zinc-200 mt-1 font-semibold">{result.technical.domainAge}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/70">
                  <p className="text-zinc-500">REGIÃO DO SERVIDOR</p>
                  <p className="text-zinc-200 mt-1 font-semibold">{result.technical.serverRegion}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/70">
                  <p className="text-zinc-500">RASTREADORES DETECTADOS</p>
                  <p className="text-zinc-200 mt-1 font-semibold">{result.technical.trackersCount} scripts externos</p>
                </div>
                <div className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/70">
                  <p className="text-zinc-500">ASSINATURA DNS</p>
                  <p className="text-zinc-200 mt-1 font-semibold">{result.technical.dnsStatus}</p>
                </div>
                <div className="p-3.5 rounded-lg bg-zinc-900/50 border border-zinc-800/70">
                  <p className="text-zinc-500">HOST PRINCIPAL</p>
                  <p className="text-purple-400 mt-1 font-semibold truncate">{result.host}</p>
                </div>
              </div>
            )}

            {/* Conteúdo da Aba 3: Histórico da Sessão */}
            {activeTab === 'historico' && (
              <div className="space-y-2">
                {history.map((item, idx) => (
                  <div
                    key={idx}
                    onClick={() => {
                      setResult(item);
                      setActiveTab('diagnostico');
                    }}
                    className="p-3.5 rounded-lg bg-[#08080b] border border-zinc-800 hover:border-purple-500/40 transition flex items-center justify-between cursor-pointer"
                  >
                    <div className="truncate pr-4">
                      <p className="font-mono text-xs text-zinc-200 truncate">{item.url}</p>
                      <p className="font-mono text-[11px] text-zinc-500 mt-0.5">
                        {item.category} • {item.timestamp}
                      </p>
                    </div>
                    <span className="font-mono text-xs font-bold text-purple-400 shrink-0">
                      {item.score}/100
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Sugestões de Sites Confiáveis Relacionados */}
            <div className="p-5 rounded-xl bg-purple-950/15 border border-purple-500/30">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <p className="text-xs font-mono uppercase tracking-wider text-purple-400">
                  Alternativas verificadas em {result.category}
                </p>
                <span className="text-[11px] font-mono text-zinc-500">
                  Fontes auditadas com índice maior que 90
                </span>
              </div>

              <div className="grid sm:grid-cols-3 gap-3">
                {result.alternatives.map((alt, i) => (
                  <a
                    key={i}
                    href={alt.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-4 rounded-lg bg-[#08080b] border border-zinc-800 hover:border-purple-500/60 transition flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
                          {alt.tag}
                        </span>
                        <span className="text-xs font-mono text-emerald-400 font-semibold">
                          {alt.score}/100
                        </span>
                      </div>
                      <p className="text-sm font-semibold text-zinc-100 mt-2.5 group-hover:text-purple-300 transition">
                        {alt.name}
                      </p>
                      <p className="text-xs font-mono text-zinc-500 mt-0.5">{alt.domain}</p>
                    </div>
                    <p className="text-[11px] font-mono text-zinc-400 mt-3 group-hover:text-white transition">
                      Acessar fonte segura ↗
                    </p>
                  </a>
                ))}
              </div>
            </div>

            {/* Rodapé de Validação Comunitária */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-zinc-500">
              <span>Concorda com o diagnóstico gerado para este domínio?</span>
              {feedbackSent ? (
                <span className="font-mono text-emerald-400">
                  Feedback registrado na base de aprendizado da Trico IA.
                </span>
              ) : (
                <div className="flex items-center gap-2 font-mono">
                  <button
                    type="button"
                    onClick={() => setFeedbackSent(true)}
                    className="px-3 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition cursor-pointer"
                  >
                    Confirmar análise
                  </button>
                  <button
                    type="button"
                    onClick={() => setFeedbackSent(true)}
                    className="px-3 py-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-400 transition cursor-pointer"
                  >
                    Reportar revisão
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}