/**
 * Servicio resiliente de cotizaciones de cereales (Trigo, Maíz, Soja)
 * en USD/tn (referencia internacional / exportación) y ARS/tn (Pizarra Argentina).
 *
 * Estrategia de 3 niveles:
 * 1. API primaria CORS abierta (granos.ar — BCR Rosario / Consiagro + TC BNA).
 * 2. Caché persistente en localStorage ("Última actualización").
 * 3. Respaldo FX con DolarApi (mayorista) o valores de referencia estáticos.
 */

const CACHE_KEY = 'agro_grain_prices_v1';
const GRANOS_API_URL = 'https://granosar.lfcaucino.workers.dev/api/v1/pizarra';
const DOLAR_API_URL = 'https://dolarapi.com/v1/dolares/mayorista';

export const FALLBACK_GRAIN_DATA = {
  trigo: { key: 'trigo', name: 'Trigo', usd: 186.09, ars: 297000, variation: -1.98 },
  maiz: { key: 'maiz', name: 'Maíz', usd: 169.63, ars: 270725, variation: -0.10 },
  soja: { key: 'soja', name: 'Soja', usd: 357.14, ars: 570000, variation: -0.82 },
  fxRate: 1596,
  date: 'Referencia BCR',
  updatedAt: null,
  source: 'Valores de referencia',
  status: 'fallback',
};

function safePositiveNumber(value, fallback) {
  const num = Number(value);
  return Number.isFinite(num) && num > 0 ? num : fallback;
}

function safeVariation(value, fallback = 0) {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

function normalizeGrainEntry(raw, fallbackEntry, fxRate) {
  const usd = safePositiveNumber(raw?.usd_tn ?? raw?.usd, fallbackEntry.usd);
  const rawArs = raw?.ars_tn ?? raw?.ars;
  const ars = safePositiveNumber(rawArs, Math.round(usd * fxRate));
  const variation = safeVariation(
    raw?.variacion_pct_vs_rueda_anterior ?? raw?.variation,
    fallbackEntry.variation
  );

  return {
    key: fallbackEntry.key,
    name: fallbackEntry.name,
    usd,
    ars,
    variation,
  };
}

function formatApiDate(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return 'Referencia BCR';
  const parts = isoDate.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}`;
  }
  return isoDate;
}

export function readCachedPrices() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.trigo || !parsed?.maiz || !parsed?.soja) return null;

    const fxRate = safePositiveNumber(parsed.fxRate, FALLBACK_GRAIN_DATA.fxRate);
    return {
      trigo: normalizeGrainEntry(parsed.trigo, FALLBACK_GRAIN_DATA.trigo, fxRate),
      maiz: normalizeGrainEntry(parsed.maiz, FALLBACK_GRAIN_DATA.maiz, fxRate),
      soja: normalizeGrainEntry(parsed.soja, FALLBACK_GRAIN_DATA.soja, fxRate),
      fxRate,
      date: parsed.date || 'Última actualización',
      updatedAt: parsed.updatedAt || null,
      source: parsed.source || 'Caché local',
      status: 'cached',
    };
  } catch {
    return null;
  }
}

export function writeCachedPrices(payload) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
  } catch {
    /* Ignorar si el navegador bloquea storage */
  }
}

async function fetchJsonWithTimeout(url, timeoutMs = 6000) {
  const controller = new AbortController();
  const timerId = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    return await response.json();
  } finally {
    window.clearTimeout(timerId);
  }
}

export async function fetchGrainPrices() {
  try {
    const json = await fetchJsonWithTimeout(GRANOS_API_URL, 6000);
    const data = json?.data;
    const granos = data?.granos;

    if (granos?.trigo && granos?.maiz && granos?.soja) {
      const fxRate = safePositiveNumber(
        data?.tipo_cambio_bna_divisas,
        FALLBACK_GRAIN_DATA.fxRate
      );
      const result = {
        trigo: normalizeGrainEntry(granos.trigo, FALLBACK_GRAIN_DATA.trigo, fxRate),
        maiz: normalizeGrainEntry(granos.maiz, FALLBACK_GRAIN_DATA.maiz, fxRate),
        soja: normalizeGrainEntry(granos.soja, FALLBACK_GRAIN_DATA.soja, fxRate),
        fxRate,
        date: formatApiDate(data?.fecha),
        updatedAt: new Date().toISOString(),
        source: 'BCR Rosario · granos.ar',
        status: 'live',
      };
      writeCachedPrices(result);
      return result;
    }
  } catch {
    // Continúa al respaldo de caché / DolarApi
  }

  const cached = readCachedPrices();
  if (cached) {
    return cached;
  }

  try {
    const fxJson = await fetchJsonWithTimeout(DOLAR_API_URL, 5000);
    const fxRate = safePositiveNumber(
      fxJson?.venta ?? fxJson?.compra,
      FALLBACK_GRAIN_DATA.fxRate
    );
    const fxResult = {
      trigo: {
        ...FALLBACK_GRAIN_DATA.trigo,
        ars: Math.round(FALLBACK_GRAIN_DATA.trigo.usd * fxRate),
      },
      maiz: {
        ...FALLBACK_GRAIN_DATA.maiz,
        ars: Math.round(FALLBACK_GRAIN_DATA.maiz.usd * fxRate),
      },
      soja: {
        ...FALLBACK_GRAIN_DATA.soja,
        ars: Math.round(FALLBACK_GRAIN_DATA.soja.usd * fxRate),
      },
      fxRate,
      date: 'Ref. + TC Mayorista',
      updatedAt: new Date().toISOString(),
      source: 'Ref. USD + DolarApi',
      status: 'fx-fallback',
    };
    writeCachedPrices(fxResult);
    return fxResult;
  } catch {
    return { ...FALLBACK_GRAIN_DATA };
  }
}

export function formatUSD(value) {
  const num = safePositiveNumber(value, 0);
  return `USD ${num.toLocaleString('es-AR', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatARS(value) {
  const num = safePositiveNumber(value, 0);
  return `$${Math.round(num).toLocaleString('es-AR')}`;
}

export function formatVariation(value) {
  const num = safeVariation(value, 0);
  const absFormatted = Math.abs(num).toLocaleString('es-AR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 2,
  });
  if (num > 0) return { label: `▲ +${absFormatted}%`, direction: 'up' };
  if (num < 0) return { label: `▼ -${absFormatted}%`, direction: 'down' };
  return { label: '• 0,0%', direction: 'flat' };
}
