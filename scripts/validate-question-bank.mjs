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
  if (q.slice(2, 5).some(group => !group.split('|').filter(Boolean).length)) errors.push(`Question ${index + 1} has an empty multiplier tier`);
  const uniqueCandidates = candidates.map(value => value.toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, ''));
  if (new Set(uniqueCandidates).size !== uniqueCandidates.length) errors.push(`Question ${index + 1} repeats an answer across multiplier tiers`);
  for (const answer of candidates) if (!answerMatch(q, answer)) errors.push(`Question ${index + 1} does not accept its own answer ${answer}`);
}
for (const index of [29, 30, 31, 32, 33, 34, 35, 123, 124, 125, 126, 127, 128, 129, 130, 131, 132, 133, 134, 135]) {
  const count = questions[index].slice(2, 5).flatMap(group => group.split('|').filter(Boolean)).length;
  if (count < 8) errors.push(`Broad nationality question ${index + 1} has only ${count} accepted names`);
}
for (const index of [36, 37, 38, 39, 40, 41, 42, 43, 45, 46, 47]) {
  const count = questions[index].slice(2, 5).flatMap(group => group.split('|').filter(Boolean)).length;
  if (count < 18) errors.push(`Broad player question ${index + 1} has only ${count} accepted names`);
}
for (const [index, minCount] of [[78, 15], [135, 25]]) {
  const count = questions[index].slice(2, 5).flatMap(group => group.split('|').filter(Boolean)).length;
  if (count < minCount) errors.push(`Broad question ${index + 1} has only ${count} accepted answers; expected at least ${minCount}`);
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
  [questions[31], 'Juninho Paulista'],
  [questions[128], 'Ramires'],
  [questions[128], 'Fabinho'],
  [questions[128], 'Thiago Silva'],
  [questions[128], 'Matheus Cunha'],
  [questions[92], 'Brighton'],
  [questions[92], 'Hull'],
  [questions[92], 'Liverpool'],
  [questions[93], 'Liverpool'],
  [questions[94], 'Hull'],
  [questions[128], 'Juninho Paulista'],
  [questions[128], 'Ramires'],
  [questions[128], 'Fabinho'],
  [questions[128], 'Thiago Silva'],
  [questions[128], 'Matheus Cunha'],
  [questions[30], 'Yakubu'],
  [questions[31], 'Luis Suárez'],
  [questions[56], 'Mancini'],
  [questions[56], 'Pellegrini'],
  [questions[89], 'Man United'],
  [questions[90], 'Chelsea'],
  [questions[91], 'Spurs'],
  [questions[78], 'Fulham'],
  [questions[78], 'Coventry'],
  [questions[78], 'Sunderland'],
  [questions[78], 'Wimbledon'],
  [questions[135], 'Niall Quinn'],
  [questions[135], 'Stephen Hunt'],
  [questions[135], 'Ian Harte'],
  [questions[135], 'Aiden McGeady'],
  [questions[135], 'Shane Long'],
];
for (const [q, answer] of checks) {
  if (!answerMatch(q, answer)) errors.push(`Known valid answer is rejected: “${answer}” for “${q[1]}”`);
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Validated ${questions.length} questions and ${checks.length} real-world answer variants using the app matcher.`);
