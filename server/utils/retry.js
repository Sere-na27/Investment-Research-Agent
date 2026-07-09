const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export const withRetry = async (fn, { retries = 3, delays = [2000, 4000, 8000] } = {}) => {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      const status = error.response?.status;
      if (status !== 429 || attempt === retries) break;
      await sleep(delays[attempt] || delays[delays.length - 1]);
    }
  }
  throw lastError;
};

export const getApiErrorMessage = (error, service = 'API') => {
  const status = error.response?.status;
  if (status === 429) {
    return `${service} rate limit reached. Please wait 1–2 minutes before searching again.`;
  }
  if (status === 403) {
    return `${service} access denied. Check your API key and billing/quota.`;
  }
  return error.response?.data?.error?.message || error.message || `${service} request failed`;
};
