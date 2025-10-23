#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { createInterface } from 'node:readline';

const exts = new Set(['.js', '.jsx', '.ts', '.tsx', '.json', '.jsonc', '.json5', '.css', '.md', '.yml', '.yaml']);

let queue = new Set();
let timer = null;

function runBatch(files) {
  const list = Array.from(files);
  if (list.length === 0) return;

  const lintTargets = list.filter((f) => /\.(js|jsx|ts|tsx)$/.test(f));
  const prettyTargets = list.filter((f) => /\.(css|md|json|jsonc|json5|yml|yaml)$/.test(f));

  const steps = [];
  if (lintTargets.length) {
    steps.push(['eslint', ['--fix', ...lintTargets]]);
  }
  if (prettyTargets.length) {
    steps.push(['prettier', ['--write', ...prettyTargets]]);
  }

  (async () => {
    for (const [bin, args] of steps) {
      await new Promise((resolve) => {
        const p = spawn(bin, args, { stdio: 'inherit' });
        p.on('close', () => resolve());
      });
    }
  })();
}

function schedule(file) {
  const dot = file.lastIndexOf('.');
  if (dot === -1) return;
  const ext = file.slice(dot);
  if (!exts.has(ext)) return;

  queue.add(file);
  clearTimeout(timer);
  timer = setTimeout(() => {
    const batch = new Set(queue);
    queue.clear();
    runBatch(batch);
  }, 150);
}

const rl = createInterface({ input: process.stdin });
rl.on('line', (line) => {
  const file = line.trim();
  if (file) schedule(file);
});
