import fs from 'node:fs';
import vm from 'node:vm';

const window = {};
const context = { window };
vm.runInNewContext(fs.readFileSync('questions.js', 'utf8'), context);
vm.runInNewContext(fs.readFileSync('question-bank-updates.js', 'utf8'), context);
vm.runInNewContext(fs.readFileSync('answer-matching.js', 'utf8'), context);
const questions = window.QUESTIONS;
const answerMatch = window.answerMatch;
const errors = [];
if (questions.length !== 147) errors.push(`Expected 147 questions, got ${questions.length}`);
const seen = new Set();
for (const [index, q] of questions.entries()) {
  if (q.length !== 5) errors.push(`Question ${index + 1} must have topic, prompt, and three answer tiers`);
  if (!q[1]?.trim()) errors.push(`Question ${index + 1} has no prompt`);
  const prompt = q[1].toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  if (seen.has(prompt)) errors.push(`Duplicate prompt: ${q[1]}`);
  seen.add(prompt);
  const candidates = q.slice(2, 5).flatMap(group => group.split('|').filter(Boolean).flatMap(entry => entry.split(':')));
  if (candidates.length < 3) errors.push(`Question ${index + 1} has fewer than three accepted answers`);
  for (const answer of candidates) if (!answerMatch(q, answer)) errors.push(`Question ${index + 1} does not accept its own answer ${answer}`);
}
const checks = [
  [questions[0], 'Man United'],
  [questions[0], 'Man Utd'],
  [questions[100], 'Bradford'],
  [questions[48], 'Slot'],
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
console.log(`Validated ${questions.length} questions and ${checks.length} real-world answer variants using the app matcher.`);
