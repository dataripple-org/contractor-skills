// risk: user-provided money examples in skills or commands must not be rewritten by slash arguments.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { PromptSubstitutionChecks, Repo as ValidatorRepo, Report } from '../scripts/validate.mjs';

class ValidatorFixture {
  constructor() { this.root = mkdtempSync(join(tmpdir(), 'cs-validate-')); }
  write(rel, text) {
    const path = join(this.root, rel);
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, text);
  }
  dispose() { rmSync(this.root, { recursive: true, force: true }); }
}

test('validator rejects $digit substitutions in skill and command bodies, not read-only templates', () => {
  const fixture = new ValidatorFixture();
  try {
    fixture.write('plugin/skills/invoice/SKILL.md', 'Amount: USD 1,250.00\nUse $ARGUMENTS as data.\n$1,250.00 is unsafe.\n');
    fixture.write('plugin/skills/invoice/templates/invoice-template.md', 'Read with the file tool: $3.00\n');
    fixture.write('plugin/commands/invoice.md', '$ARGUMENTS\nDo not replace $2 in the skill.\n');
    fixture.write('plugin/skills/group/invoice/SKILL.md', 'Nested: $3 is unsafe.\n');
    fixture.write('plugin/commands/group/invoice.md', 'Nested: $4 is unsafe.\n');
    let report = new Report();
    new PromptSubstitutionChecks(new ValidatorRepo(fixture.root), report).run();
    assert.equal(report.errors.length, 1);
    assert.match(report.errors[0], /plugin\/skills\/invoice\/SKILL\.md:3/);
    assert.match(report.errors[0], /plugin\/commands\/invoice\.md:2/);
    assert.match(report.errors[0], /plugin\/skills\/group\/invoice\/SKILL\.md:1/);
    assert.match(report.errors[0], /plugin\/commands\/group\/invoice\.md:1/);

    fixture.write('plugin/skills/invoice/SKILL.md', 'Amount: USD 1,250.00\nUse $ARGUMENTS as data.\n');
    fixture.write('plugin/commands/invoice.md', '$ARGUMENTS\n');
    fixture.write('plugin/skills/group/invoice/SKILL.md', 'Nested: USD 3.00 is safe.\n');
    fixture.write('plugin/commands/group/invoice.md', 'Nested: safe.\n');
    report = new Report();
    new PromptSubstitutionChecks(new ValidatorRepo(fixture.root), report).run();
    assert.deepEqual(report.errors, []);
  } finally {
    fixture.dispose();
  }
});
