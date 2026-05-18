interface SallaConfig {
  baseUrl: string;
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  webhookSecret: string;
  tokenUrl: string;
  authorizeUrl: string;
  apiBaseUrl: string;
  userInfoUrl: string;
}

const sallaConfig: SallaConfig = {
  baseUrl: process.env.SALLA_BASE_URL || "https://accounts.salla.sa",
  clientId: process.env.SALLA_CLIENT_ID || "",
  clientSecret: process.env.SALLA_CLIENT_SECRET || "",
  redirectUri: process.env.SALLA_REDIRECT_URI || "http://localhost:3001/api/v1/salla/auth/callback",
  webhookSecret: process.env.SALLA_WEBHOOK_SECRET || "",
  tokenUrl: "https://accounts.salla.sa/oauth/v2/token",
  authorizeUrl: "https://accounts.salla.sa/oauth/v2/authorize",
  apiBaseUrl: process.env.SALLA_API_BASE_URL || "https://api.salla.dev/admin/v2",
  userInfoUrl: "https://accounts.salla.sa/oauth/v2/user",
};

export default sallaConfig;
