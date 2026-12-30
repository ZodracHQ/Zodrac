import { createApp } from "./app.ts";
import { readConfig } from "./config.ts";
import { createDb, createPool, migrate } from "./db.ts";

const config = readConfig(process.env);
const pool = createPool(config.databaseUrl);
pool.on("error", (error) => console.error("Lost a database connection:", error.message));
await migrate(createDb(pool));
const app = await createApp(config, pool);
await app.listen({ host: config.host, port: config.port });

for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.once(signal, async () => {
    await app.close();
    await pool.end();
  });
}
