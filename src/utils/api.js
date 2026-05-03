import axios from "axios";

export const server = "https://api.coinpaprika.com/v1";

const QUOTES = "USD,EUR,INR";
const CACHE_MS = 60 * 1000;
let tickersCache = { time: 0, data: null };

const quoteKey = (currency = "usd") => currency.toUpperCase();
const idAliases = {
  bitcoin: "btc-bitcoin",
  ethereum: "eth-ethereum",
  tether: "usdt-tether",
  binancecoin: "bnb-binance-coin",
  solana: "sol-solana",
  ripple: "xrp-xrp",
  dogecoin: "doge-dogecoin",
  cardano: "ada-cardano",
  "usd-coin": "usdc-usd-coin",
  "staked-ether": "steth-lido-staked-ether",
  tron: "trx-tron",
  avalanche: "avax-avalanche",
  polkadot: "dot-polkadot",
  chainlink: "link-chainlink",
};

export const resolveCoinId = (id) => idAliases[id] || id;

export const coinLogo = (id) => `https://static.coinpaprika.com/coin/${id}/logo.png`;

const fallbackTickers = [
  ["btc-bitcoin", "Bitcoin", "BTC", 1, 78157, 1550000000000, 73950000000, -0.01, 0.6],
  ["eth-ethereum", "Ethereum", "ETH", 2, 2302, 277000000000, 23800000000, 0.06, 2.1],
  ["usdt-tether", "Tether", "USDT", 3, 1, 142000000000, 82000000000, 0.01, 0.01],
  ["bnb-binance-coin", "BNB", "BNB", 4, 647, 94000000000, 2100000000, 0.24, 1.5],
  ["sol-solana", "Solana", "SOL", 5, 148, 68000000000, 5100000000, 0.05, -1.2],
  ["xrp-xrp", "XRP", "XRP", 6, 2.18, 124000000000, 4500000000, -0.2, 3.4],
  ["ada-cardano", "Cardano", "ADA", 7, 0.59, 21000000000, 900000000, 1.1, 5.6],
  ["doge-dogecoin", "Dogecoin", "DOGE", 8, 0.18, 26000000000, 1300000000, -1.5, -3.2],
  ["trx-tron", "TRON", "TRX", 9, 0.28, 24000000000, 780000000, 0.65, 1.8],
  ["link-chainlink", "Chainlink", "LINK", 10, 14.2, 9100000000, 620000000, 1.7, 4.2],
  ["avax-avalanche", "Avalanche", "AVAX", 11, 22.4, 9300000000, 520000000, -0.9, 1.1],
  ["dot-polkadot", "Polkadot", "DOT", 12, 4.12, 6300000000, 300000000, 0.8, 2.7],
].map(([id, name, symbol, rank, price, marketCap, volume, change24h, change7d]) => ({
  id,
  name,
  symbol,
  rank,
  circulating_supply: marketCap / price,
  total_supply: marketCap / price,
  max_supply: null,
  last_updated: new Date().toISOString(),
  quotes: {
    USD: {
      price,
      market_cap: marketCap,
      volume_24h: volume,
      percent_change_24h: change24h,
      percent_change_7d: change7d,
      percent_change_30d: change7d * 1.8,
      percent_change_1y: change7d * 8,
      market_cap_change_24h: change24h,
    },
    EUR: {
      price: price * 0.92,
      market_cap: marketCap * 0.92,
      volume_24h: volume * 0.92,
      percent_change_24h: change24h,
      percent_change_7d: change7d,
    },
    INR: {
      price: price * 83.4,
      market_cap: marketCap * 83.4,
      volume_24h: volume * 83.4,
      percent_change_24h: change24h,
      percent_change_7d: change7d,
    },
  },
}));

const getTickers = async () => {
  const now = Date.now();
  if (tickersCache.data && now - tickersCache.time < CACHE_MS) return tickersCache.data;

  try {
    const { data } = await axios.get(`${server}/tickers?quotes=${QUOTES}`);
    tickersCache = { time: now, data };
    return data;
  } catch (err) {
    tickersCache = { time: now, data: fallbackTickers };
    return fallbackTickers;
  }
};

export const normalizeTicker = (ticker, currency = "usd") => {
  const key = quoteKey(currency);
  const quote = ticker.quotes?.[key] || ticker.quotes?.USD || {};

  return {
    id: ticker.id,
    name: ticker.name,
    symbol: ticker.symbol?.toLowerCase(),
    image: coinLogo(ticker.id),
    current_price: quote.price,
    market_cap: quote.market_cap,
    market_cap_rank: ticker.rank,
    total_volume: quote.volume_24h,
    price_change_percentage_24h: quote.percent_change_24h,
    price_change_percentage_7d_in_currency: quote.percent_change_7d,
    circulating_supply: ticker.circulating_supply || ticker.total_supply,
    max_supply: ticker.max_supply,
    ath: null,
    raw: ticker,
  };
};

export const fetchCoins = async ({ currency = "usd", page = 1, perPage = 24, order = "market_cap_desc", ids } = {}) => {
  let tickers = await getTickers();

  if (ids?.length) {
    const wanted = new Set(ids.map(resolveCoinId));
    tickers = tickers.filter((ticker) => wanted.has(ticker.id));
  }

  const key = quoteKey(currency);
  const sorted = [...tickers].sort((a, b) => {
    const aQuote = a.quotes?.[key] || a.quotes?.USD || {};
    const bQuote = b.quotes?.[key] || b.quotes?.USD || {};
    if (order === "volume_desc") return (bQuote.volume_24h || 0) - (aQuote.volume_24h || 0);
    return (a.rank || 999999) - (b.rank || 999999);
  });

  const start = (page - 1) * perPage;
  return sorted.slice(start, start + perPage).map((ticker) => normalizeTicker(ticker, currency));
};

export const fetchGlobal = async () => {
  try {
    const { data } = await axios.get(`${server}/global`);
    return {
      total_market_cap: { usd: data.market_cap_usd },
      total_volume: { usd: data.volume_24h_usd },
      market_cap_percentage: { btc: data.bitcoin_dominance_percentage },
      active_cryptocurrencies: data.cryptocurrencies_number,
      markets: null,
      market_cap_change_percentage_24h_usd: data.market_cap_change_24h,
    };
  } catch (err) {
    const marketCap = fallbackTickers.reduce((sum, ticker) => sum + ticker.quotes.USD.market_cap, 0);
    const volume = fallbackTickers.reduce((sum, ticker) => sum + ticker.quotes.USD.volume_24h, 0);
    return {
      total_market_cap: { usd: marketCap },
      total_volume: { usd: volume },
      market_cap_percentage: { btc: 57.65, eth: 10.2, usdt: 5.1, bnb: 3.4 },
      active_cryptocurrencies: 11380,
      markets: 1240,
      market_cap_change_percentage_24h_usd: 0.8,
    };
  }
};

export const fetchExchanges = async (perPage = 24) => {
  try {
    const { data } = await axios.get(`${server}/exchanges?quotes=USD`);
    return data
      .filter((exchange) => exchange.active && exchange.markets_data_fetched)
      .sort((a, b) => (a.adjusted_rank || 9999) - (b.adjusted_rank || 9999))
      .slice(0, perPage)
      .map((exchange) => {
        const url = exchange.links?.website?.[0] || "#";
        let domain = "";
        try {
          domain = new URL(url).hostname;
        } catch {
          domain = "";
        }

        return {
          id: exchange.id,
          name: exchange.name,
          url,
          image: domain ? `https://www.google.com/s2/favicons?domain=${domain}&sz=64` : "",
          country: exchange.fiats?.slice(0, 2).map((fiat) => fiat.symbol).join(", ") || "Global",
          trust_score_rank: exchange.adjusted_rank,
          trust_score: exchange.website_status && exchange.api_status ? 9 : 6,
          trade_volume_24h_btc: exchange.quotes?.USD?.adjusted_volume_24h,
        };
      });
  } catch (err) {
    return ["Binance", "Coinbase Exchange", "Kraken", "OKX", "Bybit", "KuCoin"].slice(0, perPage).map((name, index) => ({
      id: name.toLowerCase().replaceAll(" ", "-"),
      name,
      url: "https://coinpaprika.com/exchanges/",
      image: `https://www.google.com/s2/favicons?domain=${index === 1 ? "coinbase.com" : name.toLowerCase().split(" ")[0] + ".com"}&sz=64`,
      country: "Global",
      trust_score_rank: index + 1,
      trust_score: index < 3 ? 9 : 8,
      trade_volume_24h_btc: 28000000000 / (index + 1),
    }));
  }
};

export const fetchCategories = async () => {
  const coins = await fetchCoins({ currency: "usd", perPage: 120 });
  const groups = [
    ["Mega caps", coins.slice(0, 10)],
    ["Layer 1 leaders", coins.filter((coin) => ["btc-bitcoin", "eth-ethereum", "sol-solana", "ada-cardano", "avax-avalanche-2", "dot-polkadot"].includes(coin.id))],
    ["High volume", [...coins].sort((a, b) => (b.total_volume || 0) - (a.total_volume || 0)).slice(0, 18)],
    ["Positive momentum", coins.filter((coin) => (coin.price_change_percentage_24h || 0) >= 0).slice(0, 24)],
    ["Watchlist candidates", coins.slice(10, 34)],
  ];

  return groups.map(([name, list], index) => {
    const marketCap = list.reduce((sum, coin) => sum + (coin.market_cap || 0), 0);
    const volume = list.reduce((sum, coin) => sum + (coin.total_volume || 0), 0);
    const change =
      list.reduce((sum, coin) => sum + (coin.price_change_percentage_24h || 0), 0) / Math.max(list.length, 1);

    return {
      id: name.toLowerCase().replaceAll(" ", "-"),
      name,
      market_cap: marketCap,
      volume_24h: volume,
      coins_count: list.length,
      market_cap_change_24h: change,
      top_3_coins_id: list.slice(0, 3).map((coin) => coin.symbol?.toUpperCase()),
      rank: index + 1,
    };
  });
};

const rangeConfig = {
  "24h": { points: 24, ms: 60 * 60 * 1000, pct: "percent_change_24h" },
  "7d": { points: 28, ms: 6 * 60 * 60 * 1000, pct: "percent_change_7d" },
  "14d": { points: 28, ms: 12 * 60 * 60 * 1000, pct: "percent_change_7d", multiplier: 1.6 },
  "30d": { points: 30, ms: 24 * 60 * 60 * 1000, pct: "percent_change_30d" },
  "60d": { points: 30, ms: 2 * 24 * 60 * 60 * 1000, pct: "percent_change_30d", multiplier: 1.7 },
  "365d": { points: 52, ms: 7 * 24 * 60 * 60 * 1000, pct: "percent_change_1y" },
  max: { points: 60, ms: 30 * 24 * 60 * 60 * 1000, pct: "percent_change_1y", multiplier: 1.4 },
};

const cryptoCompareUrl = (ticker, currency, days) => {
  const fsym = ticker.symbol?.toUpperCase();
  const tsym = quoteKey(currency);
  if (!fsym) return null;

  if (days === "24h") {
    return `https://min-api.cryptocompare.com/data/v2/histohour?fsym=${fsym}&tsym=${tsym}&limit=24`;
  }

  const limits = {
    "7d": 7,
    "14d": 14,
    "30d": 30,
    "60d": 60,
    "365d": 365,
    max: 2000,
  };

  return `https://min-api.cryptocompare.com/data/v2/histoday?fsym=${fsym}&tsym=${tsym}&limit=${limits[days] || 30}`;
};

const buildChart = (ticker, currency, days) => {
  const key = quoteKey(currency);
  const quote = ticker.quotes?.[key] || ticker.quotes?.USD || {};
  const current = quote.price || 0;
  const config = rangeConfig[days] || rangeConfig["24h"];
  const totalChange = (quote[config.pct] || quote.percent_change_24h || 0) * (config.multiplier || 1);
  const start = current / (1 + totalChange / 100 || 1);
  const now = Date.now();

  return Array.from({ length: config.points }, (_, index) => {
    const progress = index / Math.max(config.points - 1, 1);
    const wave = Math.sin(progress * Math.PI * 3) * current * 0.006;
    const price = start + (current - start) * progress + wave;
    return [now - (config.points - 1 - index) * config.ms, Math.max(price, 0)];
  });
};

const normalizeCryptoCompareChart = (response) => {
  const points = response?.Data?.Data;
  if (!Array.isArray(points) || !points.length) return null;

  const chart = points
    .filter((point) => Number(point.close) > 0)
    .map((point) => [point.time * 1000, point.close]);

  return chart.length ? chart : null;
};

export const fetchCoinDetails = async (id, currency = "usd", days = "24h") => {
  const resolvedId = resolveCoinId(id);
  let ticker;
  try {
    const tickerResponse = await axios.get(`${server}/tickers/${resolvedId}?quotes=${QUOTES}`);
    ticker = tickerResponse.data;
  } catch (err) {
    ticker = fallbackTickers.find((item) => item.id === resolvedId) || fallbackTickers[0];
  }
  const chartUrl = cryptoCompareUrl(ticker, currency, days);

  const [coinResponse, ohlcvResponse, chartResponse] = await Promise.allSettled([
    axios.get(`${server}/coins/${resolvedId}`),
    axios.get(`${server}/coins/${resolvedId}/ohlcv/latest`),
    chartUrl ? axios.get(chartUrl) : Promise.resolve({ data: null }),
  ]);

  const coinInfo = coinResponse.status === "fulfilled" ? coinResponse.value.data : {};
  const ohlcv = ohlcvResponse.status === "fulfilled" ? ohlcvResponse.value.data?.[0] : null;
  const chart =
    chartResponse.status === "fulfilled" ? normalizeCryptoCompareChart(chartResponse.value.data) : null;
  const key = quoteKey(currency);
  const quote = ticker.quotes?.[key] || ticker.quotes?.USD || {};
  const usd = ticker.quotes?.USD || quote;
  const ratio = usd.price ? quote.price / usd.price : 1;
  const low = ohlcv?.low ? ohlcv.low * ratio : quote.price * 0.98;
  const high = ohlcv?.high ? ohlcv.high * ratio : quote.price * 1.02;

  return {
    coin: {
      id: ticker.id,
      name: ticker.name,
      symbol: ticker.symbol?.toLowerCase(),
      image: { large: coinInfo.logo || coinLogo(ticker.id) },
      market_cap_rank: ticker.rank,
      genesis_date: ticker.first_data_at?.slice(0, 10) || "NA",
      hashing_algorithm: coinInfo.proof_type || "NA",
      description: { en: coinInfo.description || "" },
      links: { homepage: coinInfo.links?.website || [] },
      market_data: {
        current_price: { [currency]: quote.price },
        low_24h: { [currency]: low },
        high_24h: { [currency]: high },
        market_cap: { [currency]: quote.market_cap },
        total_volume: { [currency]: quote.volume_24h },
        circulating_supply: ticker.circulating_supply || ticker.total_supply,
        max_supply: ticker.max_supply,
        ath: { [currency]: null },
        atl: { [currency]: null },
        market_cap_change_percentage_24h: quote.market_cap_change_24h ?? quote.percent_change_24h,
        last_updated: ticker.last_updated,
      },
    },
    chart: chart || buildChart(ticker, currency, days),
  };
};

export const fetchTrending = async () => {
  const coins = await fetchCoins({ currency: "usd", perPage: 12, order: "volume_desc" });
  return coins.slice(0, 7).map((coin) => ({
    item: {
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      small: coin.image,
      market_cap_rank: coin.market_cap_rank,
    },
  }));
};
