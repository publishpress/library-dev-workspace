import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { createReleaseRecord, saveRelease } from '../scripts/release-runner/state/store.mjs';
import { resolvePipeline } from '../scripts/release-runner/presets/index.mjs';

const entry = fileURLToPath(new URL('../scripts/release-runner/index.mjs', import.meta.url));

/**
 * @param {string[]} args
 * @param {string} cwd
 */
function run(args, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(process.execPath, [entry, ...args], { cwd });
    let out = '';
    let err = '';
    child.stdout.on('data', (chunk) => {
      out += chunk;
    });
    child.stderr.on('data', (chunk) => {
      err += chunk;
    });
    child.on('error', reject);
    child.on('close', (code) => {
      resolve({ code, out, err });
    });
  });
}

/**
 * @param {string} out
 */
function jsonLine(out) {
  const line = out.trim().split('\n').filter(Boolean).at(-1);
  return JSON.parse(line);
}

test('help --json lists the agent loop', async () => {
  const { code, out } = await run(['--help', '--json'], tmpdir());
  assert.equal(code, 0);
  const payload = jsonLine(out);
  assert.equal(payload.ok, true);
  assert.ok(payload.commands.some((command) => command.name === 'status'));
  assert.match(payload.loop.join('\n'), /next\.command/);
});

test('status with no release points at start', async () => {
  const cwd = mkdtempSync(join(tmpdir(), 'rr-agent-'));
  try {
    const { code, out } = await run(['status', '--json'], cwd);
    assert.equal(code, 0);
    const payload = jsonLine(out);
    assert.equal(payload.release, null);
    assert.equal(payload.next.command, 'composer release -- start <version> --json');
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});

test('run stops on the manual gate with exit 10 and a complete command', async () => {
  const cwd = mkdtempSync(join(tmpdir(), 'rr-agent-'));
  try {
    const pipeline = resolvePipeline('fixture', cwd);
    saveRelease(createReleaseRecord('9.9.9', 'fixture', 'standard', pipeline, null), cwd);
    mkdirSync(join(cwd, 'dev-workspace-cache'), { recursive: true });
    writeFileSync(
      join(cwd, 'dev-workspace-cache/release-runner-ui.json'),
      JSON.stringify({ autoRun: false })
    );

    const status = await run(['status', '--json'], cwd);
    assert.equal(jsonLine(status.out).next.command, 'composer release -- run --json');

    const ran = await run(['run', '--json'], cwd);
    assert.equal(ran.code, 10, ran.err);
    const blocked = jsonLine(ran.out);
    assert.equal(blocked.blocked, 'manual_gate');
    assert.equal(blocked.next.command, 'composer release -- complete manual_gate --json');
    assert.match(blocked.next.instructions, /manual step/);

    const done = await run(['complete', 'manual_gate', '--json'], cwd);
    assert.equal(done.code, 10, done.err);
    assert.equal(jsonLine(done.out).next.command, 'composer release -- run --confirm confirm_gate --json');

    const confirmed = await run(['run', '--confirm', 'confirm_gate', '--json'], cwd);
    assert.equal(confirmed.code, 10, confirmed.err);
    const localize = jsonLine(confirmed.out);
    assert.equal(localize.blocked, 'localize_auto');
    assert.equal(localize.next.command, 'composer release -- run --json');
    assert.equal(localize.next.skipCommand, 'composer release -- skip localize_auto --json');
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
