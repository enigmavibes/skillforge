#!/usr/bin/env node
// Validate skills. Usage: node scripts/validate.mjs [domain-or-skill-filter] [--strict] [--quiet]
import { validateLibrary } from '../src/validate.js';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const quiet = args.includes('--quiet');
const filter = args.find((a) => !a.startsWith('--'));

const { results } = validateLibrary();
let errors = 0;
let warnings = 0;
let checked = 0;
for (const r of results) {
  if (filter && !r.path.includes(filter)) continue;
  checked++;
  errors += r.errors.length;
  warnings += r.warnings.length;
  if (!r.errors.length && (quiet || !r.warnings.length)) continue;
  console.log(`\n${r.errors.length ? '✗' : '!'} ${r.path}`);
  for (const e of r.errors) console.log(`    error   ${e}`);
  if (!quiet) for (const w of r.warnings) console.log(`    warning ${w}`);
}
console.log(`\n${checked} checked · ${errors} error(s) · ${warnings} warning(s)`);
if (errors || (strict && warnings)) process.exitCode = 1;
