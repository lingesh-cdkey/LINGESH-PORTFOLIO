import { spawnSync } from "node:child_process";

const result = spawnSync(
  process.execPath,
  ["./node_modules/tsx/dist/cli.mjs", "server.ts"],
  { stdio: "inherit" },
);

process.exit(result.status ?? 0);
