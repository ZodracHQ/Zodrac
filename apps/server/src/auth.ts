import { APIError, betterAuth } from "better-auth";
import type { Pool } from "pg";
import type { Config } from "./config.ts";

export const CALLER_ADDRESS = "x-zodrac-caller";

/**
 * Sign-in is handled by better-auth. The rest of the server only sees `Auth`,
 * so the library can be replaced without touching the routes.
 */
export function createAuth(pool: Pool, config: Config) {
  return betterAuth({
    appName: "Zodrac",
    baseURL: config.baseUrl,
    basePath: "/auth",
    secret: config.authSecret,
    database: pool,
    trustedOrigins: [config.baseUrl],
    emailAndPassword: { enabled: true, minPasswordLength: 12 },
    telemetry: { enabled: false },
    rateLimit: { enabled: config.limitSignIn },
    advanced: {
      database: { generateId: "uuid" },
      // Set by our own server from the real connection, so a caller cannot
      // forge it to get around the sign-in limits. See app.ts.
      ipAddress: { ipAddressHeaders: [CALLER_ADDRESS] },
    },
    databaseHooks: {
      user: {
        create: {
          before: async () => {
            if (!(await readSignUp(pool, config)).sign_up_open) {
              throw new APIError("FORBIDDEN", { message: "Sign-up is closed on this server." });
            }
          },
        },
      },
    },
  });
}

/**
 * A self-hosted server belongs to its owner. The first account may always be
 * created; later ones only when the owner allows it.
 */
export async function readSignUp(pool: Pool, config: Config): Promise<{ sign_up_open: boolean; empty: boolean }> {
  const { rowCount } = await pool.query('select 1 from "user" limit 1');
  const empty = rowCount === 0;
  return { sign_up_open: empty || config.openSignUp, empty };
}

export type Auth = ReturnType<typeof createAuth>;
