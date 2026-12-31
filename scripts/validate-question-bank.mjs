import fs from 'node:fs';
import vm from 'node:vm';

const window = {};
vm.runInNewContext(fs.readFileSync('questions.js', 'utf8'), { window });
vm.runInNewContext(fs.readFileSync('question-bank-updates.js', 'utf8'), { window });
const questions = window.QUESTIONS;
const norm = value => String(value).toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
function answerMatch(question, answer) {
  const target = norm(answer);
  if (!target) return null;
  const entries = [];
  question.slice(2, 5).forEach((group, tier) => {
    group.split('|').forEach(entry => {
      if (!entry) return;
      const [name, ...aliases] = entry.split(':');
      entries.push({ name, tier, candidates: [name, ...aliases].map(norm) });
    });
  });
  const exact = entries.find(entry => entry.candidates.includes(target));
  if (exact) return { x: exact.tier + 1, answer: exact.name };
  if (target.length < 3) return null;
  const partial = entries.filter(entry => entry.candidates.some(candidate => candidate.length >= 3 && (candidate.includes(target) || target.includes(candidate)))).sort((a, b) => a.tier - b.tier)[0];
  return partial ? { x: partial.tier + 1, answer: partial.name } : null;
}
const errors = [];
if (questions.length !== 147) errors.push(`Expected 147 questions, got ${questions.length}`);
const seen = new Set();
for (const [index, q] of questions.entries()) {
  if (q.length !== 5) errors.push(`Question ${index + 1} must have topic, prompt, and three answer tiers`);
  if (!q[1]?.trim()) errors.push(`Question ${index + 1} has no prompt`);
  const prompt = norm(q[1]);
  if (seen.has(prompt)) errors.push(`Duplicate prompt: ${q[1]}`);
  seen.add(prompt);
  const candidates = q.slice(2, 5).flatMap(group => group.split('|').filter(Boolean).flatMap(entry => entry.split(':')));
  if (candidates.length < 3) errors.push(`Question ${index + 1} has fewer than three accepted answers`);
  for (const answer of candidates) if (!answerMatch(q, answer)) errors.push(`Question ${index + 1} does not accept its own answer ${answer}`);
}
const checks = [
  [questions[48], 'Arne Slot'],
  [questions[32], 'Bosingwa'],
  [questions[29], 'Varane'],
  [questions[29], 'Barthez'],
  [questions[55], 'Grant'],
  [questions[58], 'Arteta'],
];
for (const [q, answer] of checks) {
  if (!answerMatch(q, answer)) errors.push(`Known valid answer is rejected: “${answer}” for “${q[1]}”`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated ${questions.length} questions and six known-answer cases.`);
