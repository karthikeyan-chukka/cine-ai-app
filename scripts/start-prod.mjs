import { mkdirSync } from "fs";
import path from "path";
import { spawnSync } from "child_process";

const dataDir = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : path.join(process.cwd(), "data");

mkdirSync(dataDir, { recursive: true });

if (!process.env.DATABASE_URL) {
  const dbPath = path.join(dataDir, "cine-ai.db").replace(/\\/g, "/");
  process.env.DATABASE_URL = `file:${dbPath}`;
}

const npxCommand = process.platform === "win32" ? "npx.cmd" : "npx";
const nextCommand = process.platform === "win32" ? "node_modules/.bin/next.cmd" : "node_modules/.bin/next";

const dbPush = spawnSync(npxCommand, ["prisma", "db", "push"], {
  stdio: "inherit",
  env: process.env,
});

if (dbPush.status !== 0) {
  process.exit(dbPush.status ?? 1);
}

const start = spawnSync(nextCommand, ["start", "-p", process.env.PORT ?? "3000"], {
  stdio: "inherit",
  env: process.env,
});

process.exit(start.status ?? 0);
