import axios from 'axios';

const FINNHUB_BASE = 'https://finnhub.io/api/v1';
const apiKey = () => process.env.STOCK_API_KEY?.trim();

const finnhubGet = async (endpoint, params = {}) => {
  const { data } = await axios.get(`${FINNHUB_BASE}${endpoint}`, {
    params: { ...params, token: apiKey() },
    timeout: 10000,
  });
  return data;
};

export const searchSymbol = async (query) => {
  const results = await finnhubGet('/search', { q: query });
  return results.result?.slice(0, 10) || [];
};

export const getQuote = async (symbol) => {
  const [quote, profile, metrics] = await Promise.all([
    finnhubGet('/quote', { symbol }),
    finnhubGet('/stock/profile2', { symbol }).catch(() => ({})),
    finnhubGet('/stock/metric', { symbol, metric: 'all' }).catch(() => ({ metric: {} })),
  ]);

  const m = metrics.metric || {};

  return {
    symbol,
    companyName: profile.name || symbol,
    logo: profile.logo || '',
    price: quote.c,
    change: quote.d,
    changePercent: quote.dp,
    high: quote.h,
    low: quote.l,
    open: quote.o,
    previousClose: quote.pc,
    marketCap: profile.marketCapitalization ? profile.marketCapitalization * 1e6 : null,
    peRatio: m.peBasicExclExtraTTM || m.peTTM || null,
    eps: m.epsBasicExclExtraItemsTTM || m.epsTTM || null,
    dividendYield: m.dividendYieldIndicatedAnnual || m.currentDividendYieldTTM || null,
    week52High: m['52WeekHigh'] || null,
    week52Low: m['52WeekLow'] || null,
    volume: quote.v || null,
    sector: profile.finnhubIndustry || profile.gsector || 'N/A',
    industry: profile.finnhubIndustry || 'N/A',
    currency: profile.currency || 'USD',
    exchange: profile.exchange || '',
    weburl: profile.weburl || '',
  };
};

const RESOLUTION_MAP = {
  '1D': { resolution: '5', days: 1 },
  '1W': { resolution: '60', days: 7 },
  '1M': { resolution: 'D', days: 30 },
  '6M': { resolution: 'D', days: 180 },
  '1Y': { resolution: 'D', days: 365 },
  '5Y': { resolution: 'W', days: 1825 },
};

const YAHOO_RANGE_MAP = {
  '1D': { range: '1d', interval: '5m' },
  '1W': { range: '5d', interval: '15m' },
  '1M': { range: '1mo', interval: '1d' },
  '6M': { range: '6mo', interval: '1d' },
  '1Y': { range: '1y', interval: '1d' },
  '5Y': { range: '5y', interval: '1wk' },
};

const buildChartData = (timestamps, opens, highs, lows, closes, volumes) =>
  timestamps
    .map((timestamp, i) => ({
      date: new Date(timestamp * 1000).toISOString(),
      timestamp,
      open: opens[i],
      high: highs[i],
      low: lows[i],
      close: closes[i],
      volume: volumes[i],
    }))
    .filter((d) => d.close != null && !Number.isNaN(d.close));

const getFinnhubCandles = async (symbol, range) => {
  const config = RESOLUTION_MAP[range] || RESOLUTION_MAP['1M'];
  const to = Math.floor(Date.now() / 1000);
  const from = to - config.days * 24 * 60 * 60;

  const data = await finnhubGet('/stock/candle', {
    symbol,
    resolution: config.resolution,
    from,
    to,
  });

  if (data.s !== 'ok' || !data.t?.length) return [];

  return buildChartData(data.t, data.o, data.h, data.l, data.c, data.v);
};

const getYahooCandles = async (symbol, range) => {
  const config = YAHOO_RANGE_MAP[range] || YAHOO_RANGE_MAP['1M'];
  const { data } = await axios.get(
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}`,
    {
      params: { range: config.range, interval: config.interval },
      headers: { 'User-Agent': 'Mozilla/5.0' },
      timeout: 15000,
    }
  );

  const result = data?.chart?.result?.[0];
  if (!result?.timestamp?.length) return [];

  const q = result.indicators?.quote?.[0] || {};
  return buildChartData(result.timestamp, q.open, q.high, q.low, q.close, q.volume);
};

export const getCandles = async (symbol, range = '1M') => {
  let chartData = [];

  try {
    chartData = await getFinnhubCandles(symbol, range);
  } catch {
    // Finnhub candle data often unavailable on free tier
  }

  if (!chartData.length) {
    try {
      chartData = await getYahooCandles(symbol, range);
    } catch (err) {
      console.warn('Yahoo chart fallback failed:', err.message);
    }
  }

  return { symbol, range, data: chartData, source: chartData.length ? 'live' : 'none' };
};

export const getMarketNews = async () => {
  const data = await finnhubGet('/news', { category: 'general' });
  return data.slice(0, 10);
};

export default { searchSymbol, getQuote, getCandles, getMarketNews };
