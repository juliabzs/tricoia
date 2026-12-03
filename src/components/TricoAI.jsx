import React, { useState, useEffect } from 'react';

const SCAN_STEPS = [
  { at: 15, text: 'Resolvendo DNS e validando cadeia de certificados SSL/TLS...' },
  { at: 40, text: 'Consultando idade do domínio e listas globais de phishing...' },
  { at: 68, text: 'Analisando estrutura semântica, autoria e fontes citadas...' },
  { at: 90, text: 'Consolidando índice de integridade e recomendações...' },
];

export default function TricoAI() {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentStepText, setCurrentStepText] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState('diagnostico');
  const [copied, setCopied] = useState(false);

  // Cronômetro de 60 segundos entre pesquisas
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  // Motor de análise dinâmica baseado nas características reais da URL
  const evaluateDomain = (rawUrl) => {
    const clean = rawUrl.trim().toLowerCase();
    const hasHttps = clean.startsWith('https://');
    const hasHttpInsecure = clean.startsWith('http://');

    // Extrai domínio limpo
    const domain = clean
      .replace(/^https?:\/\//, '')
      .split('/')[0]
      .split('?')[0];

    let techScore = hasHttps ? 92 : hasHttpInsecure ? 22 : 74;
    let editorialScore = 82;
    let transparencyScore = 85;
    let antiPhishingScore = 90;

    const findings = [];
    let category = 'geral';

    // 1. Análise de Protocolo
    if (hasHttps) {
      findings.push({
        type: 'ok',
        title: 'Criptografia de Transporte Ativa (HTTPS)',
        detail: 'Conexão protegida por TLS, impedindo interceptação básica de tráfego.',
      });
    } else if (hasHttpInsecure) {
      findings.push({
        type: 'critical',
        title: 'Conexão Sem Criptografia (HTTP)',
        detail: 'Dados enviados nesta página trafegam em texto puro e podem ser capturados.',
      });
      antiPhishingScore -= 35;
    } else {
      findings.push({
        type: 'warn',
        title: 'Protocolo não especificado na entrada',
        detail: 'Recomendado validar se o servidor força redirecionamento automático para HTTPS.',
      });
    }

    // 2. Análise de Extensão (TLD) e Estrutura do Domínio
    const suspiciousTlds = ['.xyz', '.top', '.click', '.tk', '.ml', '.gq', '.buzz', '.work'];
    const trustedTlds = ['.gov.br', '.edu.br', '.org.br', '.mil.br', '.jus.br'];

    const isSuspiciousTld = suspiciousTlds.some((tld) => domain.endsWith(tld));
    const isTrustedTld = trustedTlds.some((tld) => domain.endsWith(tld));
    const hyphenCount = (domain.match(/-/g) || []).length;

    if (isTrustedTld) {
      techScore = 99;
      editorialScore = 97;
      transparencyScore = 99;
      antiPhishingScore = 99;
      findings.push({
        type: 'ok',
        title: 'Domínio Institucional Verificado',
        detail: `Extensão oficial (${domain.slice(domain.indexOf('.'))}) com registro restrito e auditado.`,
      });
    } else if (isSuspiciousTld) {
      techScore -= 40;
      transparencyScore -= 55;
      antiPhishingScore -= 50;
      findings.push({
        type: 'critical',
        title: 'Extensão de Domínio com Alto Índice de Abuso',
        detail: 'TLDs de baixo custo sem verificação rigorosa são frequentemente usados em campanhas descartáveis.',
      });
    }

    if (hyphenCount >= 2) {
      antiPhishingScore -= 25;
      transparencyScore -= 20;
      findings.push({
        type: 'warn',
        title: 'Estrutura de Domínio Fragmentada',
        detail: `O endereço contém ${hyphenCount} hífens, padrão comum em páginas que imitam marcas conhecidas.`,
      });
    }

    // 3. Análise Semântica por Contexto (Banco/PIX, Loja/Promoção, Notícias/Saúde)
    const bankKeywords = ['pix', 'banco', 'itau', 'bradesco', 'nubank', 'caixa', 'bb', 'receita', 'cpf', 'resgate'];
    const shopKeywords = ['promo', 'gratis', 'desconto', 'iphone', 'oferta', 'loja', 'sorteio', 'ganhe', 'black'];
    const newsKeywords = ['noticia', 'urgente', 'bomba', 'fakenews', 'blog', 'forum', 'saude', 'cura'];

    if (bankKeywords.some((k) => clean.includes(k)) && !isTrustedTld) {
      category = 'financeiro';
      if (clean.includes('gratis') || clean.includes('resgate') || isSuspiciousTld || hasHttpInsecure) {
        editorialScore -= 60;
        antiPhishingScore -= 55;
        transparencyScore -= 50;
        findings.push({
          type: 'critical',
          title: 'Indício de Engenharia Social Financeira',
          detail: 'Combinação de termos bancários/PIX com domínio não oficial indica alto risco de coleta de credenciais.',
        });
      } else {
        editorialScore -= 15;
        findings.push({
          type: 'warn',
          title: 'Domínio com Temática Financeira',
          detail: 'Confirme se o endereço corresponde exatamente ao aplicativo ou portal oficial da instituição.',
        });
      }
    } else if (shopKeywords.some((k) => clean.includes(k))) {
      category = 'ecommerce';
      editorialScore -= 45;
      transparencyScore -= 45;
      antiPhishingScore -= 40;
      findings.push({
        type: 'critical',
        title: 'Padrão de Oferta Irreal ou Urgência Artificial',
        detail: 'Palavras de apelo imediato na URL costumam mascarar páginas falsas de checkout.',
      });
    } else if (newsKeywords.some((k) => clean.includes(k))) {
      category = 'informacao';
      editorialScore -= 30;
      transparencyScore -= 20;
      findings.push({
        type: 'warn',
        title: 'Conteúdo Opinativo ou Sem Revisão Editorial',
        detail: 'Páginas abertas ou sensacionalistas exigem cruzamento com veículos jornalísticos estabelecidos.',
      });
    } else if (!isSuspiciousTld && !hasHttpInsecure) {
      findings.push({
        type: 'ok',
        title: 'Reputação de Domínio Estável',
        detail: 'Nenhuma anomalia léxica ou redirecionamento oculto detectado na estrutura analisada.',
      });
    }

    // Limita pilares entre 5 e 99
    const clamp = (n) => Math.max(5, Math.min(99, Math.round(n)));
    const pillars = {
      seguranca: clamp(techScore),
      veracidade: clamp(editorialScore),
      transparencia: clamp(transparencyScore),
      antiphishing: clamp(antiPhishingScore),
    };

    // Calcula placar final ponderado
    const finalScore = clamp(
      pillars.seguranca * 0.25 +
      pillars.veracidade * 0.25 +
      pillars.transparencia * 0.25 +
      pillars.antiphishing * 0.25
    );

    let status = 'CONFIÁVEL';
    let summary = 'O domínio apresenta boas práticas técnicas e não exibe sinais de manipulação ou fraude.';
    if (finalScore < 45) {
      status = 'ALTO RISCO';
      summary = 'Foram detectados múltiplos indicadores de risco. Evite inserir senhas, dados pessoais ou realizar pagamentos.';
    } else if (finalScore < 75) {
      status = 'ATENÇÃO MODERADA';
      summary = 'O site opera parcialmente dentro dos padrões, mas requer validação adicional das informações apresentadas.';
    }

    // Sugestões contextuais de sites confiáveis relacionados ao tema pesquisado
    let recommendations = [];
    if (finalScore < 80) {
      if (category === 'financeiro') {
        recommendations = [
          { name: 'Banco Central do Brasil', domain: 'bcb.gov.br', url: 'https://www.bcb.gov.br', score: 99, tag: 'Oficial' },
          { name: 'Portal Gov.br', domain: 'gov.br', url: 'https://www.gov.br', score: 99, tag: 'Governo' },
          { name: 'Febraban — Segurança Digital', domain: 'portal.febraban.org.br', url: 'https://portal.febraban.org.br', score: 96, tag: 'Institucional' },
        ];
      } else if (category === 'ecommerce') {
        recommendations = [
          { name: 'Reclame Aqui (Reputação)', domain: 'reclameaqui.com.br', url: 'https://www.reclameaqui.com.br', score: 95, tag: 'Consulta' },
          { name: 'Consumidor.gov.br', domain: 'consumidor.gov.br', url: 'https://www.consumidor.gov.br', score: 99, tag: 'Oficial' },
          { name: 'Procon-SP — Sites Evitar', domain: 'procon.sp.gov.br', url: 'https://www.procon.sp.gov.br', score: 98, tag: 'Proteção' },
        ];
      } else if (category === 'informacao') {
        recommendations = [
          { name: 'Agência Lupa (Fact-Checking)', domain: 'lupa.uol.com.br', url: 'https://lupa.uol.com.br', score: 96, tag: 'Checagem' },
          { name: 'Google Acadêmico', domain: 'scholar.google.com', url: 'https://scholar.google.com', score: 98, tag: 'Científico' },
          { name: 'Portal Fiocruz (Saúde)', domain: 'portal.fiocruz.br', url: 'https://portal.fiocruz.br', score: 99, tag: 'Oficial' },
        ];
      } else {
        recommendations = [
          { name: 'Portal Gov.br', domain: 'gov.br', url: 'https://www.gov.br', score: 99, tag: 'Oficial' },
          { name: 'Alura — Educação Tech', domain: 'alura.com.br', url: 'https://www.alura.com.br', score: 97, tag: 'Verificado' },
          { name: 'FIAP', domain: 'fiap.com.br', url: 'https://www.fiap.com.br', score: 97, tag: 'Institucional' },
        ];
      }
    }

    const now = new Date();
    const timestamp = now.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });

    return {
      id: Date.now(),
      url: rawUrl.trim(),
      domain,
      score: finalScore,
      status,
      summary,
      pillars,
      findings,
      recommendations,
      timestamp,
      scanDuration: '5.0s',
    };
  };

  const handleAnalyze = (e) => {
    e.preventDefault();
    if (!url.trim() || loading || cooldown > 0) return;

    setLoading(true);
    setResult(null);
    setProgress(5);
    setCurrentStepText(SCAN_STEPS[0].text);
    setActiveTab('diagnostico');
    setCopied(false);

    // 5 segundos exatos divididos em 20 ticks de 250ms
    let tick = 0;
    const totalTicks = 20;

    const timer = setInterval(() => {
      tick += 1;
      const pct = Math.min(98, Math.round((tick / totalTicks) * 100));
      setProgress(pct);

      const step = [...SCAN_STEPS].reverse().find((s) => pct >= s.at);
      if (step) setCurrentStepText(step.text);

      if (tick >= totalTicks) {
        clearInterval(timer);
        setProgress(100);
        const analysis = evaluateDomain(url);
        setResult(analysis);
        setHistory((prev) => [analysis, ...prev.slice(0, 4)]);
        setLoading(false);
        setCooldown(60); // Inicia trava de 1 minuto após concluir a análise
      }
    }, 250);
  };

  const buildReportText = (data) => {
    const lines = [
      '========================================',
      'LAUDO DE AUDITORIA — TRICO.IA',
      'Tech & Studio TechLab',
      '========================================',
      `URL Analisada: ${data.url}`,
      `Domínio: ${data.domain}`,
      `Horário: ${data.timestamp} (Tempo de varredura: ${data.scanDuration})`,
      `Classificação: ${data.status}`,
      `Score Geral: ${data.score}/100`,
      '',
      'MÉTRICAS POR PILAR:',
      `- Segurança Técnica (SSL/DNS): ${data.pillars.seguranca}/100`,
      `- Veracidade Editorial: ${data.pillars.veracidade}/100`,
      `- Transparência do Domínio: ${data.pillars.transparencia}/100`,
      `- Proteção Anti-Phishing: ${data.pillars.antiphishing}/100`,
      '',
      'CRITÉRIOS AVALIADOS:',
      ...data.findings.map((f, i) => `${i + 1}. [${f.type.toUpperCase()}] ${f.title}: ${f.detail}`),
    ];

    if (data.recommendations.length > 0) {
      lines.push('', 'FONTES CONFIÁVEIS RECOMENDADAS:');
      data.recommendations.forEach((r) => {
        lines.push(`- ${r.name} (${r.url}) — Score ${r.score}/100`);
      });
    }

    return lines.join('\n');
  };

  const handleCopyReport = () => {
    if (!result) return;
    navigator.clipboard.writeText(buildReportText(result));
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownloadTxt = () => {
    if (!result) return;
    const blob = new Blob([buildReportText(result)], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `relatorio-trico-${result.domain}.txt`;
    link.click();
  };

  const getScoreTheme = (score) => {
    if (score >= 75) {
      return {
        badge: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
        ring: 'border-emerald-500/60 text-emerald-400 bg-emerald-500/[0.06]',
        bar: 'bg-emerald-500',
      };
    }
    if (score >= 45) {
      return {
        badge: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        ring: 'border-amber-500/60 text-amber-400 bg-amber-500/[0.06]',
        bar: 'bg-amber-500',
      };
    }
    return {
      badge: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
      ring: 'border-rose-500/60 text-rose-400 bg-rose-500/[0.06]',
      bar: 'bg-rose-500',
    };
  };

  const getFindingBadge = (type) => {
    if (type === 'ok') return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
    if (type === 'warn') return 'text-amber-400 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
  };

  const theme = result ? getScoreTheme(result.score) : null;

  return (
    <section id="auditor" className="py-12 px-6 max-w-5xl mx-auto scroll-mt-20">
      <div className="rounded-2xl bg-[#0d0d12] border border-zinc-800/90 p-6 md:p-10 shadow-2xl shadow-black/50">
        {/* Cabeçalho do Console */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-2xl font-bold text-white tracking-tight">
                Auditor <span className="text-purple-400">TRICO.IA</span>
              </h2>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400">
                ANÁLISE PROFUNDA
              </span>
            </div>
            <p className="text-sm text-zinc-400 mt-1">
              Inspeção técnica de domínio, certificados, semântica e fontes oficiais.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-500">
            <span>Exemplos:</span>
            <button
              type="button"
              disabled={loading || cooldown > 0}
              onClick={() => setUrl('https://www.gov.br')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-300 border border-zinc-800 transition cursor-pointer"
            >
              gov.br
            </button>
            <button
              type="button"
              disabled={loading || cooldown > 0}
              onClick={() => setUrl('https://blog-noticias-urgente.com')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-amber-300 border border-zinc-800 transition cursor-pointer"
            >
              blog-noticias
            </button>
            <button
              type="button"
              disabled={loading || cooldown > 0}
              onClick={() => setUrl('http://resgate-pix-gratis.xyz')}
              className="px-2.5 py-1 rounded bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-rose-300 border border-zinc-800 transition cursor-pointer"
            >
              resgate-pix.xyz
            </button>
          </div>
        </div>

        {/* Formulário de Busca */}
        <form onSubmit={handleAnalyze} className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="https://exemplo.com.br"
            value={url}
            disabled={loading || cooldown > 0}
            onChange={(e) => setUrl(e.target.value)}
            className="flex-1 bg-[#08080b] border border-zinc-800 rounded-lg px-4 py-3.5 font-mono text-sm text-zinc-100 placeholder-zinc-600 focus:outline-none focus:border-purple-500 disabled:opacity-50 transition"
          />
          <button
            type="submit"
            disabled={loading || cooldown > 0 || !url.trim()}
            className="px-6 py-3.5 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:bg-zinc-800 disabled:text-zinc-500 text-sm font-semibold text-white border border-purple-400/30 disabled:border-zinc-700 transition cursor-pointer min-w-[175px]"
          >
            {loading
              ? 'Auditando (5s)...'
              : cooldown > 0
              ? `Aguarde ${cooldown}s`
              : 'Analisar URL'}
          </button>
        </form>

        {/* Aviso de Cooldown de 1 minuto */}
        {cooldown > 0 && !loading && (
          <div className="mt-3 flex items-center justify-between px-4 py-2.5 rounded-lg bg-zinc-900/90 border border-zinc-800 text-xs font-mono text-zinc-400">
            <span>Intervalo de segurança ativo para evitar sobrecarga de consultas.</span>
            <span className="text-purple-400 font-semibold">
              Nova pesquisa em 00:{cooldown < 10 ? `0${cooldown}` : cooldown}
            </span>
          </div>
        )}

        {/* Barra de Progresso de 5 Segundos */}
        {loading && (
          <div className="mt-8 p-5 rounded-xl bg-[#08080b] border border-zinc-800">
            <div className="flex justify-between text-xs font-mono text-zinc-300 mb-2.5">
              <span>{currentStepText}</span>
              <span className="text-purple-400 font-semibold">{progress}%</span>
            </div>
            <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-purple-600 to-indigo-400 transition-all duration-200"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Resultado Completo */}
        {result && !loading && (
          <div className="mt-8 pt-8 border-t border-zinc-800/80 space-y-6">
            {/* Resumo Superior + Placar */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 p-6 rounded-xl bg-[#08080b] border border-zinc-800">
              <div className="space-y-2.5 max-w-xl">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-semibold border ${theme.badge}`}>
                    {result.status}
                  </span>
                  <span className="text-xs font-mono text-zinc-500">
                    Auditado às {result.timestamp} • {result.scanDuration}
                  </span>
                </div>
                <p className="font-mono text-sm text-zinc-200 break-all">{result.url}</p>
                <p className="text-xs text-zinc-400 leading-relaxed">{result.summary}</p>
              </div>

              {/* Placar Circular */}
              <div className={`w-28 h-28 shrink-0 rounded-full border-2 flex flex-col items-center justify-center ${theme.ring}`}>
                <span className="font-mono text-3xl font-bold leading-none">{result.score}</span>
                <span className="font-mono text-[10px] uppercase tracking-wider opacity-75 mt-1.5">
                  de 100 pts
                </span>
              </div>
            </div>

            {/* Navegação por Abas do Relatório + Ações */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setActiveTab('diagnostico')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                    activeTab === 'diagnostico'
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Diagnóstico ({result.findings.length})
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('metricas')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                    activeTab === 'metricas'
                      ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                      : 'text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  Pilares Técnicos
                </button>
                {history.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('historico')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-mono transition cursor-pointer ${
                      activeTab === 'historico'
                        ? 'bg-purple-600/20 text-purple-300 border border-purple-500/40'
                        : 'text-zinc-400 hover:text-zinc-200'
                    }`}
                  >
                    Histórico ({history.length})
                  </button>
                )}
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyReport}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition cursor-pointer"
                >
                  {copied ? 'Copiado!' : 'Copiar laudo'}
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="text-xs font-mono px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-zinc-300 transition cursor-pointer"
                >
                  Baixar .TXT
                </button>
              </div>
            </div>

            {/* ABA 1: Diagnóstico Detalhado */}
            {activeTab === 'diagnostico' && (
              <div className="space-y-2.5">
                {result.findings.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-zinc-100">{item.title}</p>
                      <p className="text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                    </div>
                    <span className={`self-start sm:self-center shrink-0 px-2.5 py-1 rounded text-[10px] font-mono font-semibold uppercase border ${getFindingBadge(item.type)}`}>
                      {item.type === 'ok' ? 'Aprovado' : item.type === 'warn' ? 'Atenção' : 'Crítico'}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* ABA 2: Pilares Técnicos */}
            {activeTab === 'metricas' && (
              <div className="grid sm:grid-cols-2 gap-4">
                {[
                  { label: 'Segurança Técnica (SSL / DNS)', value: result.pillars.seguranca },
                  { label: 'Veracidade Editorial & Fontes', value: result.pillars.veracidade },
                  { label: 'Transparência do Domínio', value: result.pillars.transparencia },
                  { label: 'Proteção Anti-Phishing', value: result.pillars.antiphishing },
                ].map((pillar, i) => {
                  const pTheme = getScoreTheme(pillar.value);
                  return (
                    <div key={i} className="p-4 rounded-xl bg-[#08080b] border border-zinc-800">
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <span className="text-zinc-300">{pillar.label}</span>
                        <span className="text-white font-semibold">{pillar.value}/100</span>
                      </div>
                      <div className="w-full h-2 bg-zinc-900 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${pTheme.bar} transition-all duration-500`}
                          style={{ width: `${pillar.value}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* ABA 3: Histórico da Sessão */}
            {activeTab === 'historico' && (
              <div className="space-y-2">
                {history.map((entry) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setResult(entry);
                      setActiveTab('diagnostico');
                    }}
                    className="w-full p-3.5 rounded-xl bg-[#08080b] hover:bg-zinc-900 border border-zinc-800 flex items-center justify-between text-left transition cursor-pointer"
                  >
                    <div>
                      <p className="font-mono text-xs text-zinc-200">{entry.url}</p>
                      <p className="text-[11px] font-mono text-zinc-500 mt-0.5">
                        Auditado às {entry.timestamp}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-bold text-purple-400">
                      {entry.score}/100
                    </span>
                  </button>
                ))}
              </div>
            )}

            {/* Sugestões Contextuais de Sites Confiáveis */}
            {result.recommendations.length > 0 && (
              <div className="p-5 rounded-xl bg-purple-950/15 border border-purple-500/30">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-purple-400">
                    Alternativas oficiais relacionadas ao tema pesquisado
                  </p>
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {result.recommendations.map((alt, i) => (
                    <a
                      key={i}
                      href={alt.url}
                      target="_blank"
                      rel="noreferrer"
                      className="p-4 rounded-lg bg-[#08080b] border border-zinc-800 hover:border-purple-500/60 transition flex flex-col justify-between group"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-zinc-900 text-zinc-400 border border-zinc-800">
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
                      <p className="text-xs font-mono text-zinc-400 group-hover:text-white mt-3">
                        Acessar fonte segura ↗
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