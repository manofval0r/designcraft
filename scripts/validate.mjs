import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

export const SKILLS = [
  'design-router', 'design-foundations', 'design-typography', 'design-colour',
  'design-motion', 'design-interaction', 'design-3d-web', 'design-mobile-native',
  'design-a11y-perf', 'design-critique', 'design-research',
];

// Hand-rolled: only needs `key: value` lines between the two --- fences.
function frontmatter(text) {
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const out = {};
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':');
    if (i > 0) out[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  return out;
}

export function validatePlugin(root) {
  const errors = [];
  const manifest = join(root, '.claude-plugin', 'plugin.json');
  if (!existsSync(manifest)) errors.push('missing .claude-plugin/plugin.json');
  else if (JSON.parse(readFileSync(manifest, 'utf8')).name !== 'designcraft')
    errors.push('plugin.json name must be "designcraft"');

  const skillsDir = join(root, 'skills');
  const folders = existsSync(skillsDir)
    ? readdirSync(skillsDir).filter((f) => statSync(join(skillsDir, f)).isDirectory())
    : [];
  for (const s of SKILLS) if (!folders.includes(s)) errors.push(`missing skill folder: ${s}`);
  for (const f of folders) if (!SKILLS.includes(f)) errors.push(`unexpected skill folder: ${f}`);

  for (const s of folders.filter((f) => SKILLS.includes(f))) {
    const file = join(skillsDir, s, 'SKILL.md');
    if (!existsSync(file)) { errors.push(`${s}: missing SKILL.md`); continue; }
    const text = readFileSync(file, 'utf8');
    const fm = frontmatter(text);
    if (!fm) { errors.push(`${s}: no frontmatter`); continue; }
    if (fm.name !== s) errors.push(`${s}: frontmatter name "${fm.name}" must equal folder`);
    if (!fm.description || !/Use when/.test(fm.description) || !/Do not use/.test(fm.description))
      errors.push(`${s}: description must contain "Use when" and "Do not use"`);
    if (text.split(/\r?\n/).length > 200) errors.push(`${s}: SKILL.md over 200 lines`);
    if (s === 'design-router') {
      for (const other of SKILLS.filter((x) => x !== s))
        if (!text.includes(other)) errors.push(`design-router: router must name ${other}`);
    }
    const refDir = join(skillsDir, s, 'references');
    if (existsSync(refDir)) {
      for (const r of readdirSync(refDir).filter((f) => f.endsWith('.md'))) {
        const body = readFileSync(join(refDir, r), 'utf8');
        const idx = body.lastIndexOf('## Sources');
        if (idx < 0 || !/https?:\/\//.test(body.slice(idx)))
          errors.push(`${s}/references/${r}: needs a "## Sources" section with a URL`);
      }
    }
  }
  return { errors };
}

if (process.argv[1] && process.argv[1].endsWith('validate.mjs')) {
  const { errors } = validatePlugin(process.argv[2] ?? process.cwd());
  errors.forEach((e) => console.error(e));
  process.exit(errors.length ? 1 : 0);
}
