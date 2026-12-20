// Render selected skills into a context payload for any model (model-agnostic).

const HEADER =
  'You have been given the following expert skills. Apply the relevant ones to the user\'s task. ' +
  'Each skill is a focused set of best practices.';

export function toText(skills) {
  const blocks = skills.map((s) => {
    const kw = s.keywords?.length ? `\n_Keywords: ${s.keywords.join(', ')}_` : '';
    return `## Skill: ${s.name}  (${s.domain})\n${s.description || ''}${kw}\n\n${s.body || ''}`;
  });
  return `${HEADER}\n\n${blocks.join('\n\n---\n\n')}`;
}

/**
 * render(skills, { format }) → payload shaped for the target model.
 *   markdown/text → string   ·   claude → { system }
 *   openai → [{role:'system',content}]   ·   json → array of skill records
 */
export function render(skills, { format = 'markdown' } = {}) {
  const list = Array.isArray(skills) ? skills : [skills];
  switch (format) {
    case 'json':
      return list.map(({ score, ...s }) => s);
    case 'claude':
      return { system: toText(list) };
    case 'openai':
      return [{ role: 'system', content: toText(list) }];
    case 'text':
    case 'markdown':
    default:
      return toText(list);
  }
}
