// Runs the Vite dev server (web) and the API server (tsx watch) together.
import { spawn } from "node:child_process";

const isWin = process.platform === "win32";
const procs = [
  { name: "web", color: "\x1b[34m", cmd: "vite", args: [] },
  { name: "api", color: "\x1b[35m", cmd: "tsx", args: ["watch", "--clear-screen=false", "server/src/index.ts"] },
].map(({ name, color, cmd, args }) => {
  // On Windows the .bin shims need a shell; pass one command string (args are fixed constants).
  const child = isWin
    ? spawn([cmd, ...args].join(" "), { shell: true, stdio: ["inherit", "pipe", "pipe"], env: process.env })
    : spawn(cmd, args, { stdio: ["inherit", "pipe", "pipe"], env: process.env });
  const prefix = `${color}[${name}]\x1b[0m `;
  const pipe = (stream, out) =>
    stream.on("data", (buf) => {
      const text = buf.toString().replace(/\n(?!$)/g, `\n${prefix}`);
      out.write(prefix + text);
    });
  pipe(child.stdout, process.stdout);
  pipe(child.stderr, process.stderr);
  child.on("exit", (code) => {
    console.log(`${prefix}exited with code ${code}`);
    shutdown(code ?? 0);
  });
  return child;
});

let stopping = false;
function shutdown(code) {
  if (stopping) return;
  stopping = true;
  for (const p of procs) if (!p.killed) p.kill();
  process.exit(code);
}
process.on("SIGINT", () => shutdown(0));
process.on("SIGTERM", () => shutdown(0));
