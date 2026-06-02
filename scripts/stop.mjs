import { execSync } from "node:child_process";

if (process.platform !== "win32") {
  console.log("The stop script is only needed for local Windows development.");
  process.exit(0);
}

try {
  const output = execSync('netstat -ano | findstr ":8080" | findstr "LISTENING"', {
    encoding: "utf8",
  });
  for (const line of output.trim().split(/\r?\n/)) {
    const pid = line.trim().split(/\s+/).at(-1);
    if (pid) {
      execSync(`taskkill /PID ${pid} /F`, { stdio: "inherit" });
    }
  }
} catch {
  console.log("No portfolio server is running on port 8080.");
}
