---
name: seo
description: Improve organic search visibility through search-intent matching, keyword research, on-page optimization, technical SEO basics, internal linking, genuinely helpful content and honest measurement in Search Console. Use when planning content for search, auditing a site or page for SEO, choosing keywords, fixing indexing issues, or figuring out why traffic dropped.
license: MIT
metadata:
  title: SEO Fundamentals
  topic: seo
  tags: seo, search, keywords, content, technical-seo, google, search-console
  version: 1.0.0
  author: enigmavibes
---

# SEO Fundamentals

Help a site earn search traffic that converts: pages that deserve to rank because they satisfy the searcher's intent better than the alternatives, on a site search engines can crawl, render and understand. No tricks — durable SEO in 2026 is intent, quality, structure and patience, with AI-generated answer surfaces making genuinely useful, citable content even more important.

## When to use

- Planning a content strategy or editorial calendar around search demand.
- Choosing keywords for a page, a product category or a blog.
- Auditing a page or site (titles, structure, internal links, speed, indexing).
- Diagnosing a traffic drop or pages that won't index.
- Writing or rewriting a page so it ranks and converts.

## When not to use

- Paid search ads → that's SEA; use `copywriting` for ad copy and `growth-experiments` for testing.
- Making the copy persuasive once people land → use `copywriting`.
- Social distribution → use `social-media-content`.
- Deep performance engineering (rendering architecture, Core Web Vitals debugging in code) → a web-performance skill fits better; this skill covers the SEO-relevant basics.

## Workflow

1. **Define the business goal and audience.** Which pages drive revenue or leads, who searches, and in which countries/languages.
2. **Research keywords.** Seed terms from customers' language, then expand with a keyword tool, Search Console queries, "People also ask", autocomplete and competitors' ranking pages. Capture volume, difficulty and — most importantly — intent.
3. **Classify intent.** Informational (learn), commercial investigation (compare), transactional (buy/sign up), navigational (find a brand). Check the current top 10 results: the SERP shows what Google believes the intent is.
4. **Cluster and map.** Group keywords that share intent into one topic; assign one primary page per cluster. One intent = one page; avoid two pages competing for the same query (cannibalization).
5. **Prioritize.** Business value × realistic ranking chance (difficulty vs your site's authority) × effort. Quick wins: pages already ranking positions 5–20 in Search Console.
6. **Create or optimize the page.** Match the dominant format (guide, list, tool, product page, comparison), cover what searchers need, add original value (data, examples, experience), and optimize on-page elements.
7. **Check technical health.** Indexability, canonical tags, sitemap, internal links, mobile rendering, Core Web Vitals, structured data, HTTPS, status codes.
8. **Link internally.** From relevant, authoritative pages with descriptive anchor text; make sure no important page is an orphan.
9. **Earn links and mentions.** Create assets worth citing (original research, tools, definitive guides); pitch them to relevant sites. Never buy links.
10. **Measure and iterate.** Track impressions, clicks, CTR and average position per page in Search Console; conversions in analytics. Revisit pages after 6–12 weeks.

## Best practices

### Intent and content quality

- **Let the SERP decide the format.** If the top 10 are listicles, a 4,000-word essay won't rank; if they are product pages, a blog post won't either.
- **Answer the main question early.** First 100 words should satisfy the core query; detail follows. This also helps AI overviews and featured snippets cite you.
- **Add something the top results lack.** Original data, screenshots, worked examples, first-hand experience, expert quotes. Google's helpful-content and E-E-A-T guidance rewards experience and trustworthiness.
- **Show who wrote it and why they're credible.** Author bylines, bios and sources, especially for health, money and legal topics.
- **Update rather than duplicate.** Refresh existing pages that are decaying instead of writing a new one on the same topic.

### On-page

- **Title tag:** primary keyword near the start, compelling, ~50–60 characters; unique per page.
- **Meta description:** ~140–160 characters, a reason to click; not a ranking factor but drives CTR.
- **One H1** reflecting the topic; H2/H3 structure matching sub-questions searchers have.
- **Readable URLs:** short, lowercase, hyphenated (`/pricing/agency-plan`), no dates for evergreen content.
- **Images:** descriptive file names and alt text, modern formats (WebP/AVIF), explicit dimensions, lazy-loading below the fold.
- **Structured data** (JSON-LD) where relevant: Article, Product, FAQ, BreadcrumbList, Organization, LocalBusiness. Validate with the Rich Results Test.

### Technical basics

- **Make sure pages can be indexed.** No accidental `noindex`, no `Disallow` in robots.txt for important paths, a 200 status code, a self-referencing canonical.
- **Server-render or pre-render important content.** Content that appears only after client-side JavaScript is indexed slower and less reliably.
- **Submit an XML sitemap** with only canonical, indexable URLs, and keep it current.
- **Fix redirect chains and broken links.** Use single 301 hops; return 404/410 for gone content.
- **Core Web Vitals targets:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile of real users.
- **International sites:** `hreflang` annotations and one language per URL.

### Internal links

- **Build topic clusters.** A pillar page links to detailed subpages; subpages link back and to each other where relevant.
- **Use descriptive anchors** ("agency invoicing templates"), not "click here".
- **Keep important pages within ~3 clicks of the homepage.**

### Measurement

- **Use Google Search Console as the source of truth** for queries, impressions, CTR and position; Bing Webmaster Tools too.
- **Judge pages by conversions, not just traffic.** 500 visits with buying intent beat 50,000 irrelevant ones.
- **Expect lag.** New content typically takes weeks to months to reach its potential; evaluate after 3 months, not 3 days.
- **Annotate changes** (migrations, redesigns, algorithm updates) so you can explain movements.

## Checklist

- [ ] Each target page has one primary intent and keyword cluster.
- [ ] Format matches what currently ranks for the query.
- [ ] Core question answered in the first 100 words; original value added.
- [ ] Unique title (~50–60 chars), meta description, single H1, logical H2s.
- [ ] Page indexable: 200 status, no noindex, self-canonical, in sitemap.
- [ ] Important content in server-rendered HTML.
- [ ] Core Web Vitals in the "good" range for real users.
- [ ] At least 3 relevant internal links pointing to the page; no orphans.
- [ ] Structured data added and validated where applicable.
- [ ] Search Console tracking reviewed; success metric defined.

## Examples

### Keyword-to-page mapping

| Cluster | Example queries | Intent | Page type | Target URL |
|---|---|---|---|---|
| Invoice template | "freelance invoice template", "invoice template word" | Informational/transactional | Free template download page | /templates/invoice |
| Best invoicing software | "best invoicing software for freelancers" | Commercial | Honest comparison page | /compare/invoicing-software |
| How to invoice | "how to write an invoice", "what to include on an invoice" | Informational | Guide with example | /guides/how-to-invoice |
| Brand | "bookwise pricing" | Navigational | Pricing page | /pricing |

### Title rewrite

- ❌ `Home | Bookwise` → ✅ `Invoicing Software for Freelancers — Get Paid Faster | Bookwise`
- ❌ `Blog post #42` → ✅ `How to Write an Invoice (Free Template + Examples)`

## Anti-patterns

- ❌ Keyword stuffing → ✅ natural language that covers the topic thoroughly.
- ❌ Mass-produced AI pages with no original value → ✅ fewer pages with real expertise, data and examples.
- ❌ Multiple pages targeting the same query → ✅ one page per intent; merge and 301 the rest.
- ❌ Buying links or joining link schemes → ✅ earning links with assets worth citing.
- ❌ Chasing volume regardless of intent → ✅ prioritizing queries that lead to conversions.
- ❌ Judging SEO after a week → ✅ evaluating after 2–3 months with Search Console data.
- ❌ Site migration without a redirect map → ✅ URL-by-URL 301 map and post-launch monitoring.

## Output format

For strategy: a keyword-cluster table (cluster, queries, intent, volume, difficulty, page, priority). For a page audit: findings grouped as Indexing → On-page → Content → Internal links → Performance, each with severity, evidence and the exact fix. For new content: an outline with the target query, intent, H1/H2s, questions to answer, original-value angle, title and meta description.

## References

- Google Search Central documentation and Search Quality Rater Guidelines (E-E-A-T)
- Google "Creating helpful, reliable, people-first content" guidance
- web.dev Core Web Vitals documentation
- Schema.org vocabulary
- Bing Webmaster Guidelines
