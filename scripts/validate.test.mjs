import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { validatePlugin, SKILLS } from './validate.mjs';

const GOOD_DESC = 'Use when testing. Do not use for anything else.';

function fixture(mutate = () => {}) {
  const root = mkdtempSync(join(tmpdir(), 'dc-'));
  mkdirSync(join(root, '.claude-plugin'), { recursive: true });
  writeFileSync(join(root, '.claude-plugin', 'plugin.json'), JSON.stringify({ name: 'designcraft' }));
  for (const s of SKILLS) {
    mkdirSync(join(root, 'skills', s), { recursive: true });
    writeFileSync(
      join(root, 'skills', s, 'SKILL.md'),
      `---\nname: ${s}\ndescription: ${GOOD_DESC}\n---\n# ${s}\n` +
        (s === 'design-router' ? SKILLS.filter((x) => x !== 'design-router').join(' ') + '\n' : '')
    );
  }
  mutate(root);
  return root;
}
const skillPath = (root, s) => join(root, 'skills', s, 'SKILL.md');

test('accepts_valid_fixture', () => {
  assert.deepEqual(validatePlugin(fixture()).errors, []);
});

test('rejects_skill_over_200_lines', () => {
  const root = fixture((r) =>
    writeFileSync(skillPath(r, 'design-motion'), `---\nname: design-motion\ndescription: ${GOOD_DESC}\n---\n` + 'x\n'.repeat(210))
  );
  assert.ok(validatePlugin(root).errors.some((e) => /200 lines/.test(e)));
});

test('rejects_name_not_matching_folder', () => {
  const root = fixture((r) =>
    writeFileSync(skillPath(r, 'design-colour'), `---\nname: wrong\ndescription: ${GOOD_DESC}\n---\nbody\n`)
  );
  assert.ok(validatePlugin(root).errors.some((e) => /name/.test(e)));
});

test('rejects_description_without_use_when', () => {
  const root = fixture((r) =>
    writeFileSync(skillPath(r, 'design-colour'), `---\nname: design-colour\ndescription: Colours things.\n---\nbody\n`)
  );
  assert.ok(validatePlugin(root).errors.some((e) => /Use when/.test(e)));
});

test('rejects_reference_without_sources_url', () => {
  const root = fixture((r) => {
    mkdirSync(join(r, 'skills', 'design-motion', 'references'), { recursive: true });
    writeFileSync(join(r, 'skills', 'design-motion', 'references', 'easing.md'), '# Easing\nno sources here\n');
  });
  assert.ok(validatePlugin(root).errors.some((e) => /Sources/.test(e)));
});

test('accepts_reference_with_sources_url', () => {
  const root = fixture((r) => {
    mkdirSync(join(r, 'skills', 'design-motion', 'references'), { recursive: true });
    writeFileSync(
      join(r, 'skills', 'design-motion', 'references', 'easing.md'),
      '# Easing\ntext\n## Sources\n- https://example.com\n'
    );
  });
  assert.deepEqual(validatePlugin(root).errors, []);
});

test('rejects_missing_or_extra_skill_folder', () => {
  const missing = fixture((r) => writeFileSync(join(r, 'skills', 'extra.md'), 'x'));
  mkdirSync(join(missing, 'skills', 'surprise'));
  assert.ok(validatePlugin(missing).errors.some((e) => /surprise/.test(e)));
});

test('router_names_all_ten_other_skills', () => {
  const root = fixture((r) =>
    writeFileSync(skillPath(r, 'design-router'), `---\nname: design-router\ndescription: ${GOOD_DESC}\n---\nnothing\n`)
  );
  assert.ok(validatePlugin(root).errors.some((e) => /router/.test(e)));
});
