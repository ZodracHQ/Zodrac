import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

const webFolder = fileURLToPath(new URL("../../web/dist/", import.meta.url));

export interface Config {
  databaseUrl: string;
  /** The address people open in the browser, without a slash at the end. */
  baseUrl: string;
  authSecret: string;
  host: string;
  port: number;
  /** Whether people other than the first may create an account. */
  openSignUp: boolean;
  /** Slow down repeated sign-in attempts. Only tests turn this off. */
  limitSignIn: boolean;
  /** Addresses of proxies whose X-Forwarded-For header may be believed. */
  trustedProxies: string[];
  /** The built web app, or null to run the API alone. */
  webFolder: string | null;
  log: boolean;
}

export function readConfig(env: NodeJS.ProcessEnv): Config {
  const need = (name: string): string => {
    const value = env[name];
    if (!value) throw new Error(`${name} is not set. See .env.example.`);
    return value;
  };
  const authSecret = need("ZODRAC_SECRET");
  if (authSecret.length < 32) {
    throw new Error("ZODRAC_SECRET is too short. Create one with: openssl rand -base64 32");
  }
  const port = Number(env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error("PORT is not a valid port.");
  return {
    databaseUrl: need("DATABASE_URL"),
    baseUrl: new URL(need("ZODRAC_URL")).origin,
    authSecret,
    host: env.HOST ?? "127.0.0.1",
    port,
    openSignUp: env.ZODRAC_OPEN_SIGN_UP === "true",
    limitSignIn: true,
    trustedProxies: (env.ZODRAC_TRUSTED_PROXIES ?? "").split(",").map((s) => s.trim()).filter(Boolean),
    webFolder: existsSync(webFolder) ? webFolder : null,
    log: true,
  };
}
