/**
 * Frontend/API URLs এখানে — MongoDB শুধু `server/.env` → `MONGODB_URI`।
 * Live deploy: `isLive = true` করুন এবং live URLs ভরুন।
 */
export const appConfig = {
  port: 5000,

  isLive: false,

  // ——— Local ———
  clientUrl: 'http://localhost:5173',
  publicApiUrl: 'http://localhost:5000',

  // ——— Live (deploy এর সময় ভরুন) ———
  liveClientUrl: 'https://YOUR-FRONTEND.vercel.app',
  livePublicApiUrl: 'https://YOUR-API.onrender.com',
};

export function getClientUrl() {
  return appConfig.isLive ? appConfig.liveClientUrl : appConfig.clientUrl;
}

export function getPublicApiUrl() {
  return appConfig.isLive ? appConfig.livePublicApiUrl : appConfig.publicApiUrl;
}

export function getPort() {
  return Number(process.env.PORT) || appConfig.port;
}