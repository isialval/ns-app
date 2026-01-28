export const USERS_API_URL = process.env.EXPO_PUBLIC_USERS_API_URL;
export const SCANNER_API_URL = process.env.EXPO_PUBLIC_SCANNER_API_URL;
export const RECOMMENDER_API_URL = process.env.EXPO_PUBLIC_RECOMMENDER_API_URL;

export function assertApiConfig() {
  const missing = [];
  if (!USERS_API_URL) missing.push("EXPO_PUBLIC_USERS_API_URL");
  if (!SCANNER_API_URL) missing.push("EXPO_PUBLIC_SCANNER_API_URL");
  if (!RECOMMENDER_API_URL) missing.push("EXPO_PUBLIC_RECOMMENDER_API_URL");

  if (missing.length) {
    throw new Error(`Missing env vars: ${missing.join(", ")}`);
  }
}
