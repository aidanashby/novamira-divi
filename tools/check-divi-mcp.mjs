#!/usr/bin/env node
// Compares the skills a site's Divi MCP serves with the saved baseline, and
// lists the rows in docs/12-divi-mcp-coverage.md that need another look.
//
//   node tools/check-divi-mcp.mjs https://dev.example.org            compare
//   node tools/check-divi-mcp.mjs https://dev.example.org --update   save a new baseline
//
// Needs Node 18 or later. Reads public addresses only: it sends no login and
// writes nothing to the site. The site address is never saved.
// Exit codes: 0 no change, 1 changes found, 2 the check could not be completed.

import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

const BASELINE = new URL('./divi-mcp-baseline.json', import.meta.url);
const COVERAGE = new URL('../docs/12-divi-mcp-coverage.md', import.meta.url);

async function get(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`${url} answered ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

async function readSite(site) {
  const index = JSON.parse(await get(`${site}/wp-json/divi/v1/mcp/skills`));
  if (!Array.isArray(index.skills) || !index.skills.length) throw new Error('The site returned no Divi skills.');

  const skills = {};
  const tools = new Set();
  const read = async ({ name, url, digest }) => {
    if (new URL(url).origin !== new URL(site).origin) throw new Error(`${name} points to another site: ${url}`);
    const body = await get(url);
    const actual = `sha256:${createHash('sha256').update(body).digest('hex')}`;
    if (actual !== digest) throw new Error(`${name} does not match its published digest.`);
    skills[name] = digest;
    for (const [tool] of body.toString('utf8').matchAll(/\bdivi\/[a-z]+(?:-[a-z]+)*/g)) tools.add(tool);
  };
  // Six at a time, to stay light on a small development server.
  for (let i = 0; i < index.skills.length; i += 6) await Promise.all(index.skills.slice(i, i + 6).map(read));

  // The theme header gives the version. Some sites block the file, so it is optional.
  const css = await get(`${site}/wp-content/themes/Divi/style.css`).catch(() => '');
  const divi = /^\s*\*?\s*Version:\s*(\S+)/m.exec(css.toString())?.[1] ?? 'unknown';

  const sorted = Object.fromEntries(Object.entries(skills).sort(([a], [b]) => (a < b ? -1 : 1)));
  return { divi, skills: sorted, names: [...tools].sort() };
}

function report(title, items) {
  if (items.length) console.log(`\n${title}\n${items.map((item) => `  ${item}`).join('\n')}`);
}

async function main() {
  const args = process.argv.slice(2);
  const address = args.find((arg) => !arg.startsWith('--'));
  if (!address) throw new Error('Give the site address: node tools/check-divi-mcp.mjs https://dev.example.org');
  const now = await readSite(address.replace(/\/+$/, ''));

  if (args.includes('--update')) {
    await writeFile(BASELINE, `${JSON.stringify(now, null, 2)}\n`);
    console.log(`Baseline saved: Divi ${now.divi}, ${Object.keys(now.skills).length} skills.`);
    return 0;
  }

  const was = JSON.parse(await readFile(BASELINE, 'utf8'));
  const added = Object.keys(now.skills).filter((name) => !(name in was.skills));
  const removed = Object.keys(was.skills).filter((name) => !(name in now.skills));
  const changed = Object.keys(now.skills).filter((name) => name in was.skills && now.skills[name] !== was.skills[name]);
  const newNames = now.names.filter((name) => !was.names.includes(name));
  const goneNames = was.names.filter((name) => !now.names.includes(name));

  console.log(`Divi: baseline ${was.divi}, site ${now.divi}`);
  if (!added.length && !removed.length && !changed.length) {
    console.log('Divi\'s skills are unchanged. Still read the Divi changelog: module changes may not appear in a skill.');
    return 0;
  }

  report('New skills (compare with every Gap row)', added);
  report('Removed skills', removed);
  report('Changed skills', changed);
  report('New tool or module names in the skills', newNames);
  report('Names no longer in the skills', goneNames);

  const touched = [...changed, ...removed];
  const rows = (await readFile(COVERAGE, 'utf8')).split('\n').filter((line) => /^\| [A-Z]\d+ \|/.test(line));
  report('Rows to review in docs/12', rows
    .filter((row) => touched.some((name) => row.includes(`\`${name}\``)))
    .map((row) => row.split('|').slice(1, 3).map((cell) => cell.trim()).join('  ')));
  return 1;
}

main().then((code) => { process.exitCode = code; }, (error) => {
  console.error(`Could not complete the check: ${error.message}${error.cause ? ` (${error.cause.message})` : ''}`);
  process.exitCode = 2;
});
