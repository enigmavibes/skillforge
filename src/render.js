// Render skills as context for any model API (model-agnostic).

export const FORMATS = ['markdown', 'claude', 'openai', 'gemini', 'mistral', 'ollama', 'json', 'raw'];

const HEADER = (n) =>
  `You have access to the following expert skill${n > 1 ? 's' : ''}. ` +
  "Apply whichever are relevant to the user's request, follow their workflows and checklists, and respect their output formats.";

/** A single prompt block containing the skills (works with any chat model). */
export function toPrompt(skills) {
  const blocks = skills.map((s) => `<skill name="${s.name}" title="${s.title}">\n${s.description}\n\n${s.body.trim()}\n</skill>`);
  return `${HEADER(skills.length)}\n\n${blocks.join('\n\n')}`;
}

/**
 * render(skills, { format }) →
 *   markdown → string · raw → concatenated SKILL.md files · json → records
 *   claude → { system } · openai / mistral → [{ role: 'system', content }]
 *   gemini → { systemInstruction: { parts: [{ text }] } } · ollama → { system }
 */
export function render(skills, { format = 'markdown' } = {}) {
  const list = Array.isArray(skills) ? skills : [skills];
  switch (format) {
    case 'json':
      return list.map(({ raw, meta, hasFrontmatter, score, ...s }) => s);
    case 'raw':
      return list.map((s) => s.raw.trim()).join('\n\n---\n\n') + '\n';
    case 'claude':
    case 'ollama':
      return { system: toPrompt(list) };
    case 'openai':
    case 'mistral':
      return [{ role: 'system', content: toPrompt(list) }];
    case 'gemini':
      return { systemInstruction: { parts: [{ text: toPrompt(list) }] } };
    default:
      return toPrompt(list);
  }
}
