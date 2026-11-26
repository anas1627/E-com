// dev.js: Concurrently run backend and frontend with unified logging
import { spawn } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🚀 Starting NexStore Full-Stack Platform...\n');

const isWin = process.platform === 'win32';
const npmCmd = isWin ? 'npm.cmd' : 'npm';
const nodeCmd = isWin ? 'node.exe' : 'node';

// Start Server
const serverProc = spawn(nodeCmd, ['server/src/server.js'], {
  cwd: __dirname,
  stdio: 'pipe',
  shell: true,
  env: { ...process.env, PORT: '5000' }
});

serverProc.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[36m[Backend]\x1b[0m ${data}`);
});

serverProc.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[31m[Backend Err]\x1b[0m ${data}`);
});

// Start Client
const clientProc = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'pipe',
  shell: true
});

clientProc.stdout.on('data', (data) => {
  process.stdout.write(`\x1b[32m[Frontend]\x1b[0m ${data}`);
});

clientProc.stderr.on('data', (data) => {
  process.stderr.write(`\x1b[33m[Frontend Info]\x1b[0m ${data}`);
});

function cleanup() {
  console.log('\n🛑 Shutting down services...');
  serverProc.kill();
  clientProc.kill();
  process.exit(0);
}

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);
