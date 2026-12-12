<a href="https://bratura.vercel.app/en">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/hero-dark.webp">
    <img src="docs/readme/hero-light.webp" alt="Bratura's landing page: the Bratura logo, the headline &quot;Build your portfolio once. We find the funding calls.&quot; and an example call card for Dona Maria, a fictional artisan, showing that she is missing a CCMEI.">
  </picture>
</a>

# Bratura

> **Monte seu portfólio uma vez. A gente encontra as oportunidades, diz o que falta e prepara sua inscrição.**<br>
> *Build your portfolio once. We find the funding calls, say what is missing and get the application ready.*

A copilot for the people who make Brazil's culture by hand: artisans, musicians, theatre, dance and
visual artists, many of them MEI or informal, from the outskirts and the countryside. They build a
portfolio once; Bratura finds the public calls (*editais*), festivals and fairs that fit them,
explains each one in plain Portuguese, shows what is missing and prepares the application.

**[See it live](https://bratura.vercel.app/)** · [in English](https://bratura.vercel.app/en) ·
[design system](https://bratura.vercel.app/design) · [manifesto](MANIFEST.md)

Hack Brasil 2026 · track **Cultura & economia criativa**

---

## The ticket only producers can buy

<a href="https://bratura.vercel.app/en#por-que">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/tickets-dark.webp">
    <img align="right" width="420" src="docs/readme/tickets-light.webp" alt="Two theatre tickets for a culture funding call. The one without Bratura costs a portfolio, proven years of work, SICAB and CCMEI, its box office is dozens of websites, its language is legalese in a PDF, and it is stamped &quot;Producers only&quot;.">
  </picture>
</a>

The money for culture exists. The road to it is the hard part.

Calls are scattered across dozens of websites, written in legal language inside PDFs, and ask for
things many people do not have: a portfolio, proof of years of work, an artisan registration
(SICAB), a MEI certificate (CCMEI).

Those who can pay a producer apply. Those who cannot miss the deadline, or are disqualified over
one document. Bratura is the same ticket, with the way to each document.

<br clear="right">

## Four rooms, from portfolio to application

| | | |
|---|---|---|
| **Room 1** | **Your portfolio** | Experiences and projects, entered once, form a dated timeline with links and references to photos, documents or audio. |
| **Room 2** | **The right calls** | The portfolio is the profile, matched against open calls, festivals and fairs: *eligible*, *almost eligible* or *not eligible*, always with the reason. |
| **Room 3** | **What is missing** | Amount, deadline, who can apply and which documents, in plain language, split into "to apply" and "if selected". *Next:* where and how to get a missing SICAB or CCMEI. |
| **Room 4** | **Ready to apply** | The portfolio and CV, printed from the experiences entered. *Next:* the portfolio in the format each call asks for, texts suggested only from the creator's own work, and a reminder by e-mail, Telegram or WhatsApp before the deadline. |

### Nothing is made up

Every amount, deadline and requirement comes from an official source, with the link. The AI reads,
summarizes and suggests; it never invents a fact about a call. When the source does not say,
Bratura says *"não informado"*.

## The stage belongs to creators. The audience buys the tickets.

<a href="https://bratura.vercel.app/en#modelo-de-negocio">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/readme/theatre-dark.webp">
    <img src="docs/readme/theatre-light.webp" alt="A theatre stage with red curtains open. Under the spotlight: Creators, R$ 0, always. No share of the prize, no selling of data. All included: search, portfolio, what is missing, application kit, alerts. A vase, a painting, a viola and a quilt stand on the stage.">
  </picture>
</a>

Bratura runs on a **Freemium Impact** model—never taking a percentage of prize money or selling
creators' personal data. Essential access is always free so independent artists and artisans can
build their portfolio and find where they qualify; revenue comes from advanced application workflows
and from organizations serving multiple creators or distributing cultural funds:

| Seat | Who | How they pay |
|---|---|---|
| **General admission · Free** | Independent creators and beginners | **R$ 0, always:** portfolio with a link, the calls they qualify for, what is missing and how to get it, deadline alerts |
| **Front row · Freemium Pro** | Active artists and independent producers | **Pay-per-call** (on-demand application kit) or **Pro subscription** for every call and the post-award checklists, by Pix or card through AbacatePay |
| **Row A · Planned** | Associations, cooperatives and production houses | **Subscription** by number of profiles, with a panel to submit and track many creators at once |
| **Row B · Planned** | City culture departments and public bodies | **Annual contract:** fuller applications, fewer disqualified ones, and a map of local cultural demand; small towns first |
| **Box seats · Planned** | Sponsoring companies and post-award partners | **Annual contract** to find organized projects for tax-incentive laws (Rouanet / ProAC); partners **per referral** (MEI accounting, business accounts) after selection, only when the creator clicks |

Today only the creators' demo exists; every organization panel is planned. The landing shows all
the seats and marks the planned ones, and organizations have their own page,
[Bratura para organizações](https://bratura.vercel.app/organizacoes), where the panels start at
R$ 199 a month, up to annual contracts.

## Where the calls come from

Only open sources that allow automated access, with robots.txt and terms checked one by one.

| Source | How |
|---|---|
| 33 Mapas Culturais instances: federal, states and cities | Public JSON API |
| 95 official pages of culture departments, foundations and public bodies | Plain fetch; Firecrawl from Brazil for pages that answer only there |
| The call notices' PDFs and annexes | Firecrawl, or the PDF's own text layer when Firecrawl answers nearly empty |
| The creator's portfolio | What the creator enters; in the demo it stays in the browser |

34 more sources were checked and stay off, the reason written beside each one (terms, timeouts, a
reader still missing) in [`registry.ts`](packages/backend/convex/model/sources/registry.ts).

Left out on purpose: platforms whose terms forbid extraction (Prosas, social networks), sources that
block crawlers, and anything that exposes personal data. The demo stars a **fictional** creator,
Dona Maria.

## How it is built

**Live today**, in Portuguese and English, on real calls read from official sources: the landing
page (with the first creators who tried it), the page for organizations, sign-in and sign-up as a browser demo, the portfolio, the call lists (*eligible*, *almost*,
*all*) and each call's requirements crossed with the portfolio, plus the design system and its
`/design` reference. Behind them, the Convex backend: ingestion, extraction, matching, the
notification outbox with Telegram delivery, and AbacatePay billing for the organization panel.
**Next:** the application kit, real sign-in with WorkOS, the creator plans, the Telegram bot that
answers, e-mail alerts, WhatsApp.

```
 Web (Next.js) ───┐                       ┌── Mapas Culturais APIs
 Telegram ────────┼──►  Convex backend  ◄─┼── official pages and PDFs (Firecrawl)
 E-mail (Resend) ─┘   ingestion · extraction · matching · alerts · billing
                      database · cron · HTTP actions (webhooks)
 Login: WorkOS         LLM: Gemini API, behind a swappable adapter
 Billing: AbacatePay
```

- **Ingestion**: each source's listing on a schedule; reading each PDF and extracting it run in
  batches under a credit ceiling. The LLM classifies a document (a real call for creators or an
  admin form?) and extracts the requirements as Zod-validated JSON with a verbatim quote for every
  value, checked against the text: a value without its quote is dropped.
- **Matching is rules, not guesses:** region, applicant type, art form, deadline, age, MEI, SICAB,
  CCMEI. The LLM only reads the calls; the backend computes, the web displays.
- **Telegram is not a separate service:** alerts leave through an outbox in Convex (one row per
  delivery, retries, opt-out when the bot is blocked); what triggers them and the bot that answers
  come next.

| Layer | Tech |
|---|---|
| Web | Next.js (App Router), TypeScript, Tailwind CSS 4, Vercel |
| Backend and database | Convex: queries, mutations, actions, cron, HTTP actions |
| Auth · e-mail · messaging | WorkOS AuthKit (next) · Resend (next) · Telegram Bot API |
| Billing | AbacatePay: hosted checkout, signed webhooks |
| Crawling · AI | Firecrawl · Gemini API, through an OpenAI-format adapter |
| Contract | Zod: one schema per concept, shared by web and backend |

### Repository map

```
apps/web/             Next.js: src/app routes, src/features holds one folder per screen
packages/ui/          @bratura/ui, the design system (its living reference is /design)
packages/shared/      the contract: Zod entities and primitives for web and backend
packages/backend/     Convex: schema, ingestion, extraction, matching, alerts, Telegram, billing
docs/                 architecture, contracts, security, data sources, integrations, the plan to 30/11
docs/review.md        the checklist every change is reviewed against
```

Each folder has an `AGENTS.md` with its rules and examples, for people and coding agents alike; the
root [`AGENTS.md`](AGENTS.md) lists them.

## Run it

Node 22 and pnpm.

```bash
pnpm install
pnpm dev        # http://localhost:6767, Portuguese at / and English at /en
pnpm check      # lint, typecheck, tests and build: what CI runs
```

The backend runs on Convex ([`packages/backend/AGENTS.md`](packages/backend/AGENTS.md)).

### Environment variables

No value is ever committed. The web reads one variable from `.env.local` (Vercel in production);
the backend's keys live **in the Convex deployment**, set with `pnpm exec convex env set NAME`
(no value: it prompts, so the key stays out of shell history; `--prod` for production). A function
that needs a missing one throws naming it (`packages/backend/convex/lib/env.ts`).

| Variable | Where | Needed for | Required |
|---|---|---|---|
| `NEXT_PUBLIC_CONVEX_URL` | `apps/web/.env.local`, Vercel | the call screens and the landing's calls | yes |
| `CONVEX_DEPLOYMENT`, `CONVEX_URL`, `CONVEX_SITE_URL` | `packages/backend/.env.local`, written by `pnpm convex` | which deployment this checkout talks to | written for you |
| `FIRECRAWL_API_KEY` | Convex deployment | reading call pages and PDFs | for ingestion |
| `LLM_BASE_URL`, `LLM_MODEL`, `LLM_API_KEY` | Convex deployment | extraction (any OpenAI-format provider; we use Gemini) | for extraction |
| `TELEGRAM_BOT_TOKEN` | Convex deployment | Telegram alerts | no: deliveries stop as `notConfigured` |
| `ABACATE_PAY_API_KEY`, `ABACATE_PAY_PRODUCT_ID`, `ABACATE_PAY_WEBHOOK_SECRET` | Convex deployment | the paid panel and its webhook | for billing |
| `ABACATE_PAY_COMPLETION_URL` | Convex deployment | where checkout returns | no |

Templates with the commands to create and check each key:
[`apps/web/.env.example`](apps/web/.env.example) and
[`packages/backend/.env.example`](packages/backend/.env.example).

### Checking a deployment

`packages/backend/convex/_generated/` is written by the Convex CLI and committed, never edited by
hand: `tsc` checks every call from the web and the backend against it in CI, so a function renamed
or reshaped without regenerating fails `pnpm check`. `pnpm convex` (or `pnpm exec convex deploy`)
rewrites it. After a deploy, against that deployment:

```bash
cd packages/backend
pnpm exec convex env list                                      # every name is set (prints values)
pnpm exec convex run telegram:checkTelegramCredentials '{}'    # the bot token works
pnpm exec convex run extraction:checkLlmCredentials '{}'       # the LLM key works (one call)
```

## Other ways to visit: accessibility

Planned after the essentials:

- **Libras** with [VLibras](https://www.gov.br/governodigital/pt-br/vlibras), the federal
  government's free, open-source widget: an avatar signs the text the reader selects. Loaded only
  on Portuguese pages, and only when asked for.
- **Listen:** a button on each part that matters reads it aloud with the device's own voice (Web
  Speech API), for people who see the page but find reading hard. No cost, nothing to install.
- **Telegram** as a second way in: one backend, several doors (the site, Telegram, later
  WhatsApp). For someone already signed up with a portfolio: the alert of a new call they are
  eligible for, what is missing and the deadline, in an app they already use. The delivery is built; what triggers each
  alert and the bot that answers come next.
- **WhatsApp**, a third door, all of it still to build: the same alerts as Telegram, then sending
  photos and audio to the portfolio from the chat.

## Team

| Who | Role | Focus |
|---|---|---|
| **Atilio Costa** | Product owner | The idea, product insights, research inputs, business model and monetization |
| **João Souza** | Tech lead | Repository foundation (front-end patterns, the contract, the tools we use), ingestion and extraction, the data |
| **Leandro Felix** | Front end and matching | Sign-in, portfolio, call screens, the landing, and the matching rules that compare a portfolio with each call |
| **Kaik Maiorquino** | Integrations developer | Telegram alerts, AbacatePay billing, sign-in |

Authorship, originality and the use of AI are in the [manifesto](MANIFEST.md).

## License

[MIT](LICENSE)
