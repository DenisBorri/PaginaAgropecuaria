import React, { useState, useEffect, useCallback } from 'react';
import {
  FALLBACK_GRAIN_DATA,
  readCachedPrices,
  fetchGrainPrices,
  formatUSD,
  formatARS,
  formatVariation,
} from '../../services/grainMarketService.js';

const GRAIN_ORDER = ['trigo', 'maiz', 'soja'];

export const GrainTicker = () => {
  const [market, setMarket] = useState(FALLBACK_GRAIN_DATA);
  const [loading, setLoading] = useState(false);
  const [mobileCurrency, setMobileCurrency] = useState('both'); // 'usd' | 'ars' | 'both'

  const loadPrices = useCallback(async () => {
    setLoading(true);
    try {
      const data = await fetchGrainPrices();
      setMarket(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const cached = readCachedPrices();
    if (cached) {
      setMarket(cached);
    }
    loadPrices();

    const intervalId = window.setInterval(loadPrices, 15 * 60 * 1000);
    return () => window.clearInterval(intervalId);
  }, [loadPrices]);

  const isLive = market.status === 'live';
  const statusLabel = isLive
    ? `BCR ${market.date}`
    : market.status === 'cached'
      ? `Última actualización (${market.date})`
      : market.status === 'fx-fallback'
        ? 'Última actualización · TC Vivo'
        : 'Última actualización · Ref.';

  const variationTone = (direction) => {
    if (direction === 'up') return 'text-[var(--accent-agro-text)] bg-[var(--accent-agro-soft)]';
    if (direction === 'down') return 'text-[var(--accent-harvest-text)] bg-[var(--accent-harvest-soft)]';
    return 'text-[var(--text-muted)] bg-[var(--bg-subtle)]';
  };

  return (
    <div
      className="w-full bg-[var(--bg-ticker)] border-b border-[var(--border-color)] text-[var(--text-primary)] transition-colors duration-300"
      role="region"
      aria-label="Cotización de cereales en dólares y pesos argentinos"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        {/* ── Vista Escritorio / Tablet (1 línea compacta USD + ARS) ── */}
        <div className="hidden md:flex items-center justify-between gap-4 py-1.5 text-xs">
          <div className="flex items-center gap-2 shrink-0" title={`Fuente: ${market.source}`}>
            <span
              className={`w-2 h-2 rounded-full ${
                isLive ? 'bg-[#22C55E] animate-pulse' : 'bg-[var(--accent-harvest)]'
              }`}
              aria-hidden="true"
            />
            <span className="font-semibold tracking-wide uppercase text-[11px] text-[var(--text-secondary)]">
              Pizarra Granos
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-muted)]">
              {statusLabel}
            </span>
          </div>

          <div className="flex items-center justify-center gap-4 lg:gap-6 flex-1 min-w-0">
            {GRAIN_ORDER.map((key) => {
              const item = market[key];
              const trend = formatVariation(item.variation);
              return (
                <div
                  key={key}
                  className="flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-[var(--bg-surface)]/80 border border-[var(--border-color)] tabular-nums"
                >
                  <span className="font-bold text-[var(--text-primary)]">{item.name}</span>
                  <span className="text-[var(--accent-agro-text)] font-semibold" title="Referencia Exportación / USD por tonelada">
                    {formatUSD(item.usd)}/tn
                  </span>
                  <span className="text-[var(--border-strong)]" aria-hidden="true">·</span>
                  <span className="text-[var(--text-primary)] font-semibold" title="Pizarra Argentina / ARS por tonelada">
                    {formatARS(item.ars)}/tn
                  </span>
                  <span className={`text-[10px] font-semibold px-1.5 py-0.5 rounded ${variationTone(trend.direction)}`}>
                    {trend.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] text-[var(--text-muted)] tabular-nums" title="Tipo de cambio mayorista / BNA Divisas">
              TC <strong className="text-[var(--text-secondary)]">${Math.round(market.fxRate).toLocaleString('es-AR')}</strong>
            </span>
            <button
              type="button"
              onClick={loadPrices}
              disabled={loading}
              className="p-1.5 rounded-md text-[var(--text-secondary)] hover:text-[var(--accent-agro-text)] hover:bg-[var(--bg-surface)] border border-transparent hover:border-[var(--border-color)] transition-colors disabled:opacity-50 min-w-[28px] min-h-[28px] flex items-center justify-center"
              aria-label="Actualizar cotizaciones de cereales"
              title="Actualizar cotizaciones"
            >
              <svg
                className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* ── Vista Móvil (< md): 2 líneas limpias sin desborde ── */}
        <div className="md:hidden py-1.5 space-y-1">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <div className="flex items-center gap-1.5 min-w-0">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isLive ? 'bg-[#22C55E]' : 'bg-[var(--accent-harvest)]'
                }`}
                aria-hidden="true"
              />
              <span className="font-semibold uppercase tracking-wide text-[var(--text-secondary)] truncate">
                {statusLabel}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0" role="group" aria-label="Formato de moneda">
              {[
                { id: 'both', label: 'USD/ARS' },
                { id: 'usd', label: 'USD' },
                { id: 'ars', label: 'ARS' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setMobileCurrency(opt.id)}
                  aria-pressed={mobileCurrency === opt.id}
                  className={`px-2 py-0.5 rounded font-semibold transition-colors min-h-[24px] ${
                    mobileCurrency === opt.id
                      ? 'bg-[var(--accent-agro)] text-white'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-color)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-[11px] tabular-nums">
            {GRAIN_ORDER.map((key) => {
              const item = market[key];
              const trend = formatVariation(item.variation);
              return (
                <div
                  key={key}
                  className="px-2 py-1 rounded bg-[var(--bg-surface)] border border-[var(--border-color)] flex flex-col leading-tight"
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-bold text-[var(--text-primary)]">{item.name}</span>
                    <span className={`text-[9px] font-semibold px-1 rounded ${variationTone(trend.direction)}`}>
                      {trend.direction === 'up' ? '▲' : trend.direction === 'down' ? '▼' : '•'}
                    </span>
                  </div>
                  {(mobileCurrency === 'both' || mobileCurrency === 'usd') && (
                    <span className="text-[10px] font-semibold text-[var(--accent-agro-text)] truncate">
                      {formatUSD(item.usd)}
                    </span>
                  )}
                  {(mobileCurrency === 'both' || mobileCurrency === 'ars') && (
                    <span className="text-[10px] font-medium text-[var(--text-secondary)] truncate">
                      {formatARS(item.ars)}/tn
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
