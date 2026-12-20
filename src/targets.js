// Where and how each AI tool loads skills (verified against official docs, Dec 2026).
//   skills  → native Agent Skills: copy the whole folder to <dir>/<name>/SKILL.md
//   rules   → tool-specific rule file: <dir>/<name><ext>, frontmatter converted
//   append  → single instructions file, one marked block per skill (idempotent)
//   files   → plain Markdown export        zip → .zip bundle (Claude.ai / ChatGPT upload)
// Most tools now also read the shared `.agents/skills/` folder — see `universal`.

const oneLine = (t) => JSON.stringify(String(t).replace(/\s+/g, ' ').trim());
const skills = (name, vendor, icon, project, global, detect, note = '') => ({ name, vendor, kind: 'skills', icon, project, global, detect, note });

export const TARGETS = {
  claude: skills('Claude Code', 'Anthropic', 'claude', '.claude/skills', '~/.claude/skills', ['.claude', 'CLAUDE.md'], 'Also read by Copilot, OpenCode, Amp, Cline, Goose and Continue.'),
  universal: skills('Universal (.agents/skills)', 'Open standard', 'agents', '.agents/skills', '~/.agents/skills', ['.agents'], 'Shared folder read by Codex, Cursor, Copilot, Gemini/Antigravity, Zed, Goose, Amp, OpenCode, Kiro, Junie, Roo, Mistral Vibe and Windsurf.'),
  codex: skills('OpenAI Codex', 'OpenAI', 'openai', '.agents/skills', '~/.agents/skills', ['.codex']),
  copilot: skills('GitHub Copilot', 'GitHub', 'githubcopilot', '.github/skills', '~/.copilot/skills', ['.github/skills', '.github/copilot-instructions.md', '.github/instructions']),
  cursor: skills('Cursor', 'Anysphere', 'cursor', '.cursor/skills', '~/.cursor/skills', ['.cursor', '.cursorrules']),
  gemini: skills('Gemini CLI', 'Google', 'googlegemini', '.gemini/skills', '~/.gemini/skills', ['.gemini', 'GEMINI.md']),
  antigravity: skills('Google Antigravity', 'Google', 'google', '.agents/skills', '~/.gemini/config/skills', []),
  windsurf: skills('Windsurf / Devin', 'Cognition', 'windsurf', '.devin/skills', '~/.config/devin/skills', ['.windsurf', '.devin', '.windsurfrules']),
  cline: skills('Cline', 'Cline', 'cline', '.cline/skills', '~/.cline/skills', ['.cline', '.clinerules']),
  kiro: skills('Kiro', 'AWS', 'kiro', '.kiro/skills', '~/.kiro/skills', ['.kiro']),
  junie: skills('JetBrains Junie', 'JetBrains', 'jetbrains', '.junie/skills', '~/.junie/skills', ['.junie']),
  zed: skills('Zed', 'Zed', 'zedindustries', '.agents/skills', '~/.agents/skills', ['.zed', '.rules']),
  opencode: skills('OpenCode', 'SST', 'opencode', '.opencode/skills', '~/.config/opencode/skills', ['.opencode', 'opencode.json']),
  amp: skills('Amp', 'Amp', 'amp', '.agents/skills', '~/.config/agents/skills', []),
  goose: skills('Goose', 'Block', 'goose', '.agents/skills', '~/.agents/skills', ['.goosehints', '.goose']),
  vibe: skills('Mistral Vibe', 'Mistral AI', 'mistralai', '.vibe/skills', '~/.vibe/skills', ['.vibe']),
  roo: skills('Roo Code', 'Roo', 'roo', '.roo/skills', '~/.roo/skills', ['.roo', '.roomodes']),
  continue: skills('Continue', 'Continue', 'continue', '.continue/skills', '~/.continue/skills', ['.continue']),
  'cursor-rules': {
    name: 'Cursor rules (.mdc)', vendor: 'Anysphere', kind: 'rules', icon: 'cursor', ext: '.mdc',
    project: '.cursor/rules', global: null, detect: [],
    note: 'Agent-requested rules: the agent loads them when the description matches.',
    format: (s) => `---\ndescription: ${oneLine(s.description)}\nglobs:\nalwaysApply: false\n---\n\n${s.body.trim()}\n`,
  },
  agents: { name: 'AGENTS.md', vendor: 'Open standard', kind: 'append', icon: 'agents', file: 'AGENTS.md', detect: ['AGENTS.md'], note: 'Always-on instructions read by most coding agents. Keep it small — prefer skills for large libraries.' },
  aider: { name: 'Aider', vendor: 'Aider', kind: 'append', icon: 'aider', file: 'CONVENTIONS.md', detect: ['.aider.conf.yml'], note: 'Load it with `aider --read CONVENTIONS.md`, or add `read: CONVENTIONS.md` to .aider.conf.yml.' },
  md: { name: 'Markdown files', vendor: '', kind: 'files', icon: 'markdown', project: 'skills', global: null, detect: [] },
  zip: { name: 'ZIP (Claude.ai / ChatGPT upload)', vendor: '', kind: 'zip', icon: 'zip', project: '.', global: null, detect: [], note: 'Claude.ai: Customize › Skills › Upload (needs “Create and edit files”). ChatGPT Business/Enterprise/Edu: Plugins › Skills › Add › Upload.' },
};

/** Chat apps: no filesystem — the website and CLI give copy / upload steps. */
export const CHAT_APPS = {
  'claude-ai': { name: 'Claude.ai', icon: 'claude', how: 'Download the .zip, then in Claude: Customize › Skills › Upload a skill (or Plugins › Add › Upload). “Create and edit files” must be enabled in Settings › Capabilities.' },
  chatgpt: { name: 'ChatGPT', icon: 'openai', how: 'Business, Enterprise & Edu: Plugins › Skills › Add › Upload the .zip. Other plans: copy the prompt into a Project’s instructions or a custom GPT.' },
  gemini: { name: 'Gemini', icon: 'googlegemini', how: 'Create a Gem and paste the prompt into its instructions.' },
  'le-chat': { name: 'Mistral Le Chat', icon: 'mistralai', how: 'Work › Context › Skills › New Skill — or paste the prompt into an Agent’s instructions.' },
  perplexity: { name: 'Perplexity', icon: 'perplexity', how: 'Paste the prompt into a Space’s custom instructions.' },
  deepseek: { name: 'DeepSeek', icon: 'deepseek', how: 'Paste the prompt at the start of the conversation.' },
  grok: { name: 'Grok', icon: 'x', how: 'Paste the prompt into custom instructions or at the start of the chat.' },
  copilot: { name: 'Microsoft Copilot', icon: 'microsoftcopilot', how: 'Paste the prompt at the start of the chat or into a Copilot agent’s instructions.' },
  ollama: { name: 'Ollama / LM Studio', icon: 'ollama', how: 'Run `skillforge use <skill> --format ollama` and use it as the SYSTEM prompt (Modelfile) or the preset’s system prompt.' },
};

export const DEFAULT_TARGET = 'claude';
export const targetIds = () => Object.keys(TARGETS);
