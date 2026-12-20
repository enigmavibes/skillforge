---
name: email-marketing
description: Plan and write email marketing that reaches the inbox and earns clicks — permission-based list building, deliverability basics (SPF, DKIM, DMARC, list hygiene), segmentation, automated sequences, subject lines and metrics that matter. Use when starting a newsletter, writing a welcome or nurture sequence, fixing emails landing in spam, segmenting a list, or improving email results.
license: MIT
metadata:
  title: Email Marketing
  topic: email-marketing
  tags: email-marketing, newsletter, deliverability, automation, segmentation, subject-lines, lifecycle
  version: 1.0.0
  author: enigmavibes
---

# Email Marketing

Help build an email program people are glad to receive: grown with consent, technically trusted by mailbox providers, segmented by what readers care about, automated around behaviour, and judged by revenue and retention rather than vanity open rates. Email remains the highest-ROI owned channel when it respects the reader.

## When to use

- Starting a newsletter or email list from zero.
- Writing welcome, onboarding, nurture, re-engagement or cart/trial-expiry sequences.
- Emails going to spam or bouncing; authentication setup questions.
- Segmenting a list or personalizing campaigns.
- Writing subject lines, preview text or campaign emails.
- Reviewing email metrics and deciding what to improve.

## When not to use

- One-to-one sales outreach and cold prospecting strategy → a sales skill fits better (and cold email has stricter legal limits).
- Landing-page and long-form persuasion → use `copywriting` (also applies to email body copy).
- Transactional email infrastructure engineering (queues, templates in code) → an engineering skill fits better; this skill covers deliverability basics.
- Legal interpretation of GDPR/CAN-SPAM for your specific case → general information here, not legal advice; recommend a privacy lawyer for edge cases.

## Workflow

1. **Define the purpose and audience.** What does the reader get, how often, and what action matters to the business (purchase, activation, renewal, reply)?
2. **Set up authentication before sending.** SPF, DKIM and DMARC on the sending domain; a dedicated subdomain for marketing (e.g. `news.example.com`) to protect the main domain's reputation; one-click unsubscribe headers.
3. **Build the list with consent.** Signup forms with a clear promise, lead magnets that match the newsletter's topic, double opt-in where deliverability or law requires it. Never buy or scrape lists.
4. **Write the welcome sequence first.** It gets the highest engagement of anything you'll send; set expectations and deliver value immediately.
5. **Segment.** By lifecycle stage, behaviour (opened/clicked/purchased/used feature), interest (self-selected topics) and value. Start with 3–5 meaningful segments.
6. **Build behaviour-triggered automations.** Onboarding, trial expiry, abandoned cart, post-purchase, win-back, sunset.
7. **Plan campaigns.** A consistent cadence (e.g. weekly newsletter) plus occasional promotions, each with one primary goal.
8. **Write each email.** Subject + preview text, one main idea, one primary CTA, mobile-first layout, plain-text-friendly.
9. **Test and send.** Render checks (mobile, dark mode), link checks, spam-trigger review, a seed send; A/B test subject lines or content on a sample.
10. **Measure and maintain.** Track clicks, conversions, revenue per email, unsubscribes, complaints and bounces; remove inactive and bounced contacts regularly.

## Best practices

### Deliverability basics

- **SPF** authorizes which servers may send for your domain (one TXT record, ≤ 10 DNS lookups).
- **DKIM** cryptographically signs messages; use 2048-bit keys provided by your email platform.
- **DMARC** tells receivers what to do when SPF/DKIM fail and sends you reports. Start with `p=none` and reporting, then move to `quarantine` or `reject` once all legitimate senders align.
- **Meet the bulk-sender requirements** Gmail and Yahoo enforce since 2024 (and Microsoft since 2025): authentication, aligned From domain, one-click unsubscribe (RFC 8058) honored within 2 days, spam complaint rate below 0.3% (aim for < 0.1%).
- **Warm up new domains and IPs** by sending first to the most engaged contacts and increasing volume gradually over 2–6 weeks.
- **Hygiene is reputation.** Remove hard bounces immediately; sunset contacts with no opens or clicks for ~90–180 days after a re-engagement attempt.

### List building

- **Offer a specific promise:** "One pricing teardown every Tuesday" beats "Subscribe to our newsletter".
- **Lead magnets must match what you'll send**; a giveaway unrelated to the list creates unsubscribes and complaints.
- **Ask only for email (and maybe first name).** Each extra field reduces signups; collect more through behaviour and preference centers later.
- **Respect consent law.** GDPR/ePrivacy: freely given, specific, recorded consent; no pre-ticked boxes. CAN-SPAM: physical address and working unsubscribe. Keep proof of consent.

### Segmentation and automation

- **Behaviour beats demographics.** "Clicked pricing twice this week" predicts intent better than job title.
- **Let readers self-segment** with a preference center or a one-click "What are you interested in?" in the welcome email.
- **Trigger on events, not dates.** Onboarding emails should react to what users did or didn't do (e.g. "no project created after 48 h").
- **Exclude people from irrelevant campaigns.** Don't send a discount to someone who bought yesterday.

### Subject lines and content

- **Subject lines: clear > clever, specific, ~30–50 characters** so they don't truncate on mobile. Use preview text to extend, not repeat, the subject.
- **Avoid misleading subjects** ("Re:", fake urgency) — they spike opens and complaints and are illegal in some jurisdictions.
- **One email, one goal, one primary CTA.** Put the CTA above the fold on mobile and repeat it once at the end if the email is long.
- **Write like a person.** A named sender ("Léa from Bookwise") and conversational copy often beat designer-heavy templates; plain-text-style emails frequently win in B2B.
- **Accessible design:** live text (not text in images), alt text, sufficient contrast, ≥ 14 px body text, dark-mode safe colors.

### Metrics

- **Opens are unreliable** since Apple Mail Privacy Protection (2021) pre-fetches images; use them only for directional trends and subject-line tests on non-Apple segments.
- **Primary metrics:** click-through rate, conversion rate, revenue (or activations) per email sent, unsubscribe rate, spam-complaint rate, bounce rate, list growth rate.
- **Healthy ranges (vary by industry):** unsubscribes < 0.5% per send, complaints < 0.1%, hard bounces < 0.5%.

## Checklist

- [ ] SPF, DKIM and DMARC configured and aligned on the sending domain.
- [ ] One-click unsubscribe and physical address in every marketing email.
- [ ] Consent captured and recorded; no purchased lists.
- [ ] Welcome sequence live, setting expectations and delivering value.
- [ ] 3–5 meaningful segments; exclusions defined per campaign.
- [ ] Key behaviour-triggered automations running.
- [ ] Each email: one goal, one CTA, subject + preview text tested, mobile and dark-mode checked.
- [ ] Bounces and complaints monitored; inactive sunset policy in place.
- [ ] Success measured by clicks, conversions and revenue, not opens.

## Examples

### DNS records (illustrative)

```
example.com.         TXT  "v=spf1 include:_spf.google.com include:sendgrid.net -all"
s1._domainkey.news   CNAME s1.domainkey.u123.wl.sendgrid.net.
_dmarc.example.com.  TXT  "v=DMARC1; p=none; rua=mailto:dmarc@example.com; adkim=r; aspf=r"
```
After 2–4 weeks of clean DMARC reports, move to `p=quarantine`, then `p=reject`.

### Welcome sequence (SaaS trial)

| # | Timing / trigger | Goal | Subject |
|---|---|---|---|
| 1 | Immediately | Deliver promise, one first step | "Your workspace is ready — start here (2 min)" |
| 2 | Day 1, if no project created | Remove the blocker | "Stuck? Here's a ready-made project" |
| 3 | Day 3 | Social proof + key feature | "How Atelier Nord closes their month in 2 days" |
| 4 | Day 7, if invited no one | Activation (team) | "Bookwise works better with your team" |
| 5 | Day 12 | Trial ending, offer help | "3 days left — want a 15-min setup call?" |

### Subject line rewrite

- ❌ "Newsletter #47" → ✅ "The pricing page mistake costing you 20% of upgrades"
- ❌ "URGENT!!! Last chance!!!" → ✅ "Annual discount ends Friday at midnight"

## Anti-patterns

- ❌ Buying or scraping lists → ✅ consent-based growth with a clear promise.
- ❌ Sending from a new domain at full volume → ✅ authenticated domain, gradual warm-up.
- ❌ Same blast to everyone → ✅ segments and exclusions.
- ❌ Celebrating open rates → ✅ clicks, conversions and revenue per send.
- ❌ Hiding the unsubscribe link → ✅ one-click unsubscribe; unsubscribes protect reputation.
- ❌ Keeping inactive contacts forever → ✅ re-engagement then sunset.
- ❌ Whole email as one image → ✅ live text, alt text, mobile-first.

## Output format

For setup: a checklist of DNS/authentication steps with record examples and a warm-up plan. For sequences: a table (email, trigger/timing, goal, subject, preview text, CTA) followed by full drafts. For campaigns: subject + 3 alternatives, preview text, body, CTA. For audits: findings grouped Deliverability → List health → Segmentation → Content → Measurement, each with the fix.

## References

- Google and Yahoo bulk-sender guidelines (2024) and Microsoft Outlook sender requirements (2025)
- M3AAWG sender best practices
- RFC 7208 (SPF), RFC 6376 (DKIM), RFC 7489 (DMARC), RFC 8058 (one-click unsubscribe)
- GDPR / ePrivacy Directive and the US CAN-SPAM Act
