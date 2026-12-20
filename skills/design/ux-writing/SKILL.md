---
name: ux-writing
description: Write and review interface microcopy that helps people act - clear button labels, helpful error messages, purposeful empty states, honest confirmations, consistent voice and tone, and copy that works for screen readers and translation. Use when naming buttons, writing errors, onboarding, empty states or dialogs, defining a voice guide, or reviewing UI text.
license: MIT
metadata:
  title: UX Writing & Microcopy
  topic: ux-writing
  tags: ux-writing, microcopy, content-design, error-messages, voice-and-tone, accessibility, localization
  version: 1.0.0
  author: enigmavibes
---

# UX Writing & Microcopy

Words are interface. Write copy that tells people where they are, what will happen and what to do next — in as few words as clarity allows, in a consistent voice, without blame or jargon. Every label is tested against one question: could someone act correctly after reading only this?

## When to use

- Naming buttons, links, menu items, tabs and form labels.
- Writing error, warning and success messages; validation text; toasts.
- Writing empty states, onboarding, tooltips, confirmation dialogs and notifications.
- Defining or applying a voice and tone guide, terminology list or style guide.
- Reviewing all copy of a screen or flow before launch or translation.

## When not to use

- Marketing pages, long-form articles and ads → use a copywriting/writing skill.
- Visual hierarchy of the text → `visual-hierarchy`; type styling → `typography`.
- Researching user vocabulary from scratch → `user-interviews` (then apply findings here).

## Workflow

1. **Understand the moment:** who the user is, what they are trying to do, what they know, their likely emotional state (rushed, anxious, curious), and the platform constraints (character limits, truncation, localization).
2. **Identify the job of each string:** label, instruction, feedback, explanation, or persuasion.
3. **Draft plainly first,** then tighten: remove filler, front-load the key words, use the user's vocabulary.
4. **Apply voice and tone:** constant voice (personality), tone adjusted to the situation (lighter in success, plain and calm in errors).
5. **Check consistency** with the terminology list (one name per concept: "workspace" everywhere, not "workspace/team/org").
6. **Check accessibility and localization** (see below).
7. **Test:** read it aloud, check in the real UI at the smallest width, and validate key flows in usability tests (comprehension, not preference).

## Best practices

### Clarity and brevity

- **Use the words your users use**, not internal jargon or code names ("Payment failed", not "Transaction error 402").
- **Front-load meaning:** the first 2–3 words should carry the message, because people scan.
- **One idea per sentence; sentence case** for UI text (easier to read and translate than Title Case).
- **Be specific with numbers and time:** "Delivered in 2–3 business days", "Deleted 12 files", "Link expires in 24 hours".
- **Avoid double negatives and vague verbs** ("Don't disable notifications" → "Keep notifications on").

### Buttons and links

- **Verb + object describing the outcome:** "Create invoice", "Send 3 invites", "Save changes". Avoid "OK", "Submit", "Yes/No", "Click here".
- **The button repeats the action named in the title:** dialog "Delete project?" → buttons "Delete project" / "Cancel".
- **Links describe the destination** ("View billing history"), so they make sense out of context for screen reader link lists.
- **Keep the primary action label stable** across the flow so people learn it.

### Errors

- **Say what happened, why (if useful), and how to fix it** — in plain language, without blame: "That card was declined. Try another card or contact your bank."
- **Put errors next to the problem** and keep the user's input; for long forms also add a summary at the top linking to each field.
- **Be specific about rules up front** (password requirements, file size) rather than revealing them only after failure.
- **No humor, no "Oops!" in serious failures** (payments, data loss); stay calm and helpful.
- **Never show raw codes alone;** include a reference ID for support when needed.

### Empty states, onboarding and success

- **Empty state = explanation + next action:** "No invoices yet. Create your first invoice to get paid faster." + button. Distinguish first-use, no-results ("No results for 'abc'. Check the spelling or clear filters") and cleared states ("All caught up").
- **Onboarding copy teaches by doing:** short, contextual hints at the moment of need rather than long tours.
- **Success messages confirm the outcome and the next step:** "Invoice sent to Dana. We'll email you when it's paid."
- **Toasts for low-stakes, transient confirmations only;** include "Undo" when possible instead of a confirmation dialog.

### Confirmations and destructive actions

- **Confirm only irreversible or costly actions;** frequent confirmations train people to click through.
- **State consequences concretely:** "Delete 'Q3 report'? This permanently deletes the file and its 14 comments. This can't be undone."
- **For very destructive actions,** require typing the name, and make the destructive button visually distinct.

### Voice and tone

- **Define voice with 3–4 attributes and their limits:** "Friendly, not chummy. Confident, not arrogant. Concise, not cold."
- **Tone map by situation:** success (warm), neutral tasks (efficient), errors (calm, helpful), security/legal (precise, serious).
- **Use "you" for the user;** avoid mixing "my" and "your" ("Your account" consistently).
- **Inclusive language:** gender-neutral, no idioms or culture-specific jokes, no ableist metaphors.

### Accessibility and localization

- **Labels must be visible and programmatic;** placeholder text is not a label.
- **Write alt text and accessible names** for icon-only buttons ("Close dialog", "Search").
- **Don't rely on position or color in instructions** ("Click the green button on the right" → "Select Continue").
- **Plan for expansion:** German and French run 30–40 % longer than English; avoid fixed-width buttons and concatenated strings.
- **Use full-sentence ICU message formats** with plurals and variables instead of string concatenation (`{count, plural, one {# file} other {# files}}`).
- **Plain language:** aim for roughly grade 7–9 reading level; short words help everyone, including non-native speakers.

## Checklist

- [ ] Every button is a verb + object that predicts the outcome.
- [ ] Errors explain what happened and how to fix it, near the field, without blame.
- [ ] Empty states explain and offer a next action.
- [ ] Destructive confirmations state concrete consequences; buttons repeat the verb.
- [ ] One term per concept, matching the terminology list.
- [ ] Sentence case, no jargon, numbers and timeframes specific.
- [ ] Icon buttons and images have accessible names; instructions don't rely on color/position.
- [ ] Strings use ICU plurals/variables; layouts allow 40 % expansion.
- [ ] Copy checked in the real UI at the smallest supported width.

## Examples

### Before → After

| Context | Before | After |
|---|---|---|
| Form button | Submit | Create account |
| Login error | Error 401: Invalid credentials | Email or password is incorrect. Try again or reset your password. |
| File upload | Upload failed | That file is 32 MB. Upload a file under 25 MB, or compress it first. |
| Empty list | No data | No projects yet. Create a project to start tracking work. |
| Search | 0 results | No results for "invioce". Did you mean "invoice"? |
| Delete dialog | Are you sure? [Yes] [No] | Delete "Website redesign"? Its 8 tasks and files will be permanently deleted. [Delete project] [Cancel] |
| Success toast | Success! | Invite sent to sam@example.com. [Undo] |
| Permission | Allow access? | Allow camera access to scan receipts. You can change this in Settings. |

### Voice guide snippet

- **We are:** clear, warm, practical. **We are not:** cute, salesy, robotic.
- **Errors:** no exclamation marks, no "oops", always a next step.
- **Terminology:** "workspace" (not team/org), "member" (not user/seat), "sign in" (not log in/login).

## Anti-patterns

- ❌ "OK" / "Submit" / "Yes" → ✅ outcome-specific verbs.
- ❌ Blaming errors ("You entered an invalid date") → ✅ "Enter a date like 31/12/2026".
- ❌ Clever jokes in failure states → ✅ calm, specific help.
- ❌ Placeholder as the only label → ✅ persistent visible label.
- ❌ Concatenated strings ("You have " + n + " item(s)") → ✅ ICU plural messages.
- ❌ Three names for one concept → ✅ a maintained terminology list.
- ❌ Confirming every action → ✅ undo for reversible actions, confirmation only when irreversible.
- ❌ "Click here" links → ✅ descriptive link text.

## Output format

For writing: give the final strings in a table (Location · Copy · Notes such as character count or variables), plus 1–2 alternatives for key labels with the reason for the recommendation. For reviews: a Before → After table with the principle each change applies, then any terminology or voice inconsistencies found across the flow.

## References

- "Microcopy: The Complete Guide" (Kinneret Yifrah)
- "Strategic Writing for UX" (Torrey Podmajersky)
- "Writing Is Designing" (Metts & Welfle)
- GOV.UK content design guidance; Mailchimp Content Style Guide
- Nielsen Norman Group error message guidelines; W3C WCAG 2.2 (labels and instructions)
