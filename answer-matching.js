(() => {
  const normalize = value => String(value).toLocaleLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const tokens = value => String(value).toLocaleLowerCase().normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(/\s+/).filter(Boolean)
    .map(token => ({ utd: 'united', man: 'manchester', fc: '' }[token] ?? token)).filter(Boolean);
  const compact = value => normalize(value)
    .replace(/^man(?=united|utd)/, 'manchester')
    .replace(/utd/g, 'united');

  window.answerMatch = (question, answer) => {
    const target = normalize(answer);
    if (!target) return null;
    const entries = [];
    question.slice(2, 5).forEach((group, tier) => {
      group.split('|').forEach(entry => {
        if (!entry) return;
        const [name, ...aliases] = entry.split(':');
        entries.push({ name, tier, candidates: [name, ...aliases] });
      });
    });
    const exact = entries.find(entry => entry.candidates.some(candidate => {
      const key = normalize(candidate);
      return key === target || compact(candidate) === compact(answer);
    }));
    if (exact) return { x: exact.tier + 1, answer: exact.name };
    if (target.length < 3) return null;

    const typed = tokens(answer);
    const partial = entries.filter(entry => entry.candidates.some(candidate => {
      const key = normalize(candidate);
      const words = tokens(candidate);
      const eachTypedWordMatches = typed.length > 0 && typed.every(word =>
        words.some(full => word === full || (word.length >= 3 && full.startsWith(word))));
      return key.includes(target) || target.includes(key) || eachTypedWordMatches;
    })).sort((a, b) => a.tier - b.tier)[0];
    return partial ? { x: partial.tier + 1, answer: partial.name } : null;
  };
})();
