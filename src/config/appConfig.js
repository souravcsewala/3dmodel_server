/**
 * Frontend/API URLs এখানে — MongoDB শুধু `server/.env` → `MONGODB_URI`।
 * Live deploy: `isLive = true` করুন এবং live URLs ভরুন।
 */
export const appConfig = {
  port: 5000,

  isLive: true,

  // ——— Local ———
  clientUrl: 'http://localhost:5173',
  publicApiUrl: 'http://localhost:5000',

  // ——— Live ———
  liveClientUrl: 'https://threedmodel-ui.onrender.com',
  livePublicApiUrl: 'https://threedmodel-server-9l09.onrender.com',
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