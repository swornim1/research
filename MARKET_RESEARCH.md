# Relay market research and viability assessment

**Research date:** June 26, 2026  
**Concept assessed:** An API through which software agents purchase structured judgments from verified humans.

## Executive verdict

The thesis is right, but the broad product is too broad.

AI has made generation cheap while increasing the value of trustworthy human evidence. The self-service research-platform market is estimated at **$4.15B and growing 14.3% annually**, and an industry strategy document explicitly argues that reliable human-sourced data is becoming more valuable in an era of synthetic content ([Bilendi, citing Esomar market reports](https://cdn.financialreports.eu/financialreports/media/filings/1149/2026/RNS/1149_rns_2026-04-01_8173c4a5-05cd-432c-9828-ac9e0349c6e9.pdf)). Enterprise demand is also moving toward human-supervised agents: a 525-person Zapier survey found human-in-the-loop was the most common agent management approach, while 84% expected agent investment to rise ([Zapier](https://zapier.com/blog/ai-agents-survey/)).

However, this is no longer an empty category. Prolific now explicitly offers human feedback to agents through an API and CLI. It claims 300,000+ identity-verified participants, 300+ filters, webhooks, cohort hashes, and idempotent study creation ([Prolific for Agents](https://www.prolific.com/for-agents)). PickFu already provides rapid consumer preference testing from $1 per response, with a 15M+ respondent reach and first responses often within minutes ([PickFu pricing](https://www.pickfu.com/pricing), [completion times](https://www.pickfu.com/help/en/articles/14692100-how-long-will-my-poll-take)). Several 2026 startups now pitch agent-to-human APIs directly.

### Scorecard

| Assessment | Score | Meaning |
|---|---:|---|
| Underlying market thesis | **9/10** | Human-origin evidence becomes more valuable as synthetic output grows |
| Broad “humans as an API” product | **5/10** | Real demand, but crowded, operationally diffuse, and vulnerable to two-sided marketplace failure |
| Focused creative-decision API | **8/10** | Clear recurring workflow, low regulatory risk, attainable supply, measurable downstream outcomes |
| Defensibility at launch | **3/10** | API access, MCP, identity checks, and panels are already available |
| Defensibility after outcome data | **8/10** | Historical reviewer accuracy and domain-specific outcome calibration can become proprietary |

**Recommendation:** Proceed, but position the first product as **the human preference layer for AI-generated commerce and marketing creative**, not as a marketplace for every task an agent may invent.

The launch promise should be concrete:

> Your AI generates the options. Relay asks 10–25 verified target customers and returns a typed decision before you ship.

The long-term “callable human intelligence” vision remains intact; it becomes the expansion path, not the first SKU.

---

## 1. Why the market exists now

### Generation is abundant; selection is the bottleneck

Generative systems can create hundreds of ads, names, product images, email subjects, landing-page variants, and packaging concepts. The remaining scarce input is not another generated opinion—it is evidence from people who resemble the intended customer.

The surrounding markets support that premise:

- Enterprise generative-AI spend reached an estimated **$37B in 2025**. Horizontal agent platforms accounted for approximately $750M, while creator tools reached roughly $360M ([Menlo Ventures report](https://menlovc.com/wp-content/uploads/2025/12/menlo_ventures_enterprise_ai_report-2025-121925.pdf)). These are estimates rather than audited market totals, but they show meaningful budgets moving into automated creation and workflow tools.
- The self-service research-platform segment is estimated at **$4.15B**, growing materially faster than the traditional market-research sector ([Bilendi/Esomar](https://cdn.financialreports.eu/financialreports/media/filings/1149/2026/RNS/1149_rns_2026-04-01_8173c4a5-05cd-432c-9828-ac9e0349c6e9.pdf)).
- Enterprise agent deployment is real but immature. In a survey of 500+ Global 2000 companies, only 14% had reached the scaling stage, and data/governance remained major constraints ([Infosys/HFS](https://www.infosys.com/newsroom/features/2026/enterprises-scaled-agentic-ai.html)). This favors a narrow, well-governed tool rather than a platform promising unrestricted autonomous purchasing.

### Authenticity is a buyer requirement, not a decorative feature

Trust is the center of the product. A 2025 scoping review of 90 studies concluded that online research fraud is growing more sophisticated and that common controls such as CAPTCHA and IP checks are no longer sufficient on their own ([Online Journal of Public Health Informatics](https://www.sciencedirect.com/org/science/article/pii/S1947257925000192)). A 2026 NORC review reports that an autonomous synthetic respondent passed 99.8% of standard quality checks in one cited study and notes that open-ended questions are no longer a reliable defense against LLM-powered fraud ([NORC](https://www.norc.org/content/dam/norc-org/pdf2026/cpss-research-brief-fraud-lit-review.pdf)).

This creates both demand and cost. A credible product needs layered identity, device, behavioral, payment, and response-quality controls. “Verified human” cannot be a loose marketing phrase.

---

## 2. Competitive landscape

### Primary direct competitors

| Company | What it offers | Current moat | Where Relay could be better |
|---|---|---|---|
| **Prolific** | Programmatic studies, human-in-the-loop checkpoints, model evaluation, webhooks, structured results | 300K+ identity-verified pool, 300+ attributes, research reputation, 380K studies/tasks completed in 2025, quality systems and auditability | Faster micro-panels; opinionated decision endpoints rather than study infrastructure; creative-tool integrations; downstream outcome calibration |
| **PickFu** | Consumer preference polls for names, designs, ads, product listings and other creative choices | Recognized e-commerce brand, 15M+ respondent reach, 90+ traits, templates, fast US panel, qualitative rationales | Self-serve developer API rather than enterprise-only API access; responses formatted for automated decision loops; sub-10-minute small panels; results connected to CTR/CVR outcomes |
| **CloudResearch Connect** | Research-participant marketplace with project APIs | Research credibility, quality scores, programmatic recruitment, established participant supply | Packaged decision product, lower integration burden, stable judgment profiles rather than raw participant recruitment |
| **Amazon Mechanical Turk** | General programmable human-intelligence-task marketplace | AWS distribution, mature API, enormous awareness, flexible task design and low costs | Better identity and audience evidence, higher-quality UX, automatic methodology, decision confidence and safe defaults |
| **HumanRail** | Schema-driven human escalation API for agents with routing, verification and SLAs | Agent-native API, typed output, idempotency, six-stage verification positioning, 15% fee | Representative panels rather than a single worker; consumer preference specialization; reviewer outcome calibration; less dependence on crypto-style payouts |

Sources: [Prolific agent API](https://www.prolific.com/for-agents), [Prolific quality protocol](https://www.prolific.com/protocol-data-quality), [PickFu pricing](https://www.pickfu.com/pricing), [PickFu timing](https://www.pickfu.com/help/en/articles/14692100-how-long-will-my-poll-take), [Connect API](https://connect-api.cloudresearch.com/docs/api/index.html), [MTurk pricing](https://www.mturk.com/pricing), [HumanRail](https://humanrail.dev/).

### Adjacent competitors

| Segment | Companies | Their moat | Competitive implication |
|---|---|---|---|
| Enterprise customer research | UserTesting, UserZoom | UserTesting claims 7M+ authenticated participants, deep video feedback, procurement acceptance and enterprise integrations | Do not begin with long-form usability research or enterprise research suites |
| Professional participant recruitment | Respondent, User Interviews | Respondent claims 4M participants in 150 countries, verification, scheduling and professional targeting | Expert judgment is lucrative but expensive and operationally difficult as the first market |
| B2B message testing | Wynter | 80K+ LinkedIn/corporate-email-verified professionals, B2B specialization and case studies | A B2B-only wedge has high willingness to pay but already has a focused leader |
| AI training and expert evaluation | Scale AI, Surge AI, Mercor, Appen, Labelbox | Enterprise contracts, expert networks, data operations and model-lab relationships | Avoid generic RLHF, annotation and frontier-model evaluation at launch |
| Physical-world execution | eAgent, HumanOps, MeatLayer, RentAHuman-style marketplaces | Location-aware operators, proof collection, escrow and agent/MCP interfaces | Physical work creates a different operations company; do not mix it into the first product |
| General agent-to-human labor | human-mcp.io, GoHireHumans and new marketplaces | Broad task catalogs, escrow, MCP compatibility | Breadth is not a moat; these markets face weak liquidity and inconsistent output quality |

Sources: [UserTesting](https://www.usertesting.com/), [Respondent pricing](https://www.respondent.io/pricing), [Wynter](https://wynter.com/), [eAgent](https://eagent.io/), [HumanOps](https://humanops.io/), [human-mcp.io](https://human-mcp.io/).

### The uncomfortable but useful conclusion

Prolific can already perform much of the original concept, and PickFu can already perform the example children’s-medicine naming study. PickFu says an untargeted 50-person US poll can complete in around 30 minutes or more, while targeted panels generally take longer. Prolific says its first responses typically arrive in hours. Therefore, **“an API plus verified humans” is not enough to win**.

The opening is to build an outcome-oriented decision system that incumbents currently treat as a study:

1. A creative system sends several generated variants.
2. Relay chooses the correct small panel and methodology.
3. Relay returns a winner, uncertainty, rationales and an explicit stop/expand recommendation.
4. The customer later sends the real CTR, conversion or sales outcome.
5. Relay learns which reviewers, cohorts and question formats are genuinely predictive for that decision type.

That fifth step is the defensible asset.

---

## 3. Recommended initial market

### Beachhead: AI-generated commerce and performance-marketing creative

Target software products and teams that repeatedly generate variants of:

- Product-listing images and titles
- Paid-social ads
- Landing-page headlines and hero sections
- Email subject lines
- Packaging and product names
- Thumbnails and short-form creative hooks

### Ideal customer profile

**Primary:** AI-native creative and commerce software companies whose product generates multiple candidate assets. The buyer is a founder, product lead or applied-AI engineer. Relay becomes an embedded product capability, creating recurring API volume.

**Secondary:** Performance creative agencies and DTC/e-commerce brands producing at least 100 creative variants per month. The buyer is Head of Growth, Creative Strategy or Conversion Optimization.

**Do not initially target:** academic researchers, frontier-model labs, regulated medical/legal decisions, generic survey buyers, one-off founders seeking idea feedback, or consumers wanting dating-message opinions. They either have strong incumbents, long sales cycles, high liability, or poor repeat economics.

### Why this wedge wins the comparison

| Candidate market | Repeat frequency | Willingness to pay | Supply difficulty | Outcome data | Competition | Launch score |
|---|---:|---:|---:|---:|---:|---:|
| Commerce/marketing creative | High | Medium-high | Low-medium | Excellent: CTR/CVR/sales | High | **8.2/10** |
| B2B professional judgment | Medium | High | High | Good: pipeline/conversion | High | 6.8/10 |
| AI-model evaluation/RLHF | High | Very high | High | Good | Extreme | 6.2/10 |
| Customer-support escalation | High | High | Medium | Good | High; privacy-heavy | 6.0/10 |
| Local physical confirmation | Medium | Medium | Extreme | Strong | Emerging | 4.8/10 |
| General human-task marketplace | Unclear | Low-medium | Extreme | Weak/inconsistent | Fragmented | 3.5/10 |

### Bottom-up market scenario

Do not pitch the entire research or AI-data market as the TAM. A more defensible beachhead model is:

- 1,000 integrated creative teams
- 50 judgment calls per month
- $30 average transaction value
- **$18M annual gross transaction volume**

At 5,000 teams, the same assumptions produce $90M. These are planning scenarios, not externally validated market facts. The next step is to validate call frequency and price with design partners.

---

## 4. The actual moat

### Not moats

- REST API or MCP support
- Stripe payouts
- A generic reviewer rating
- AI-written summaries
- Demographic filters
- “Verified human” alone
- A large but undifferentiated panel

All are valuable; all are copyable or already offered.

### Potential durable moats

1. **Outcome-calibrated judgment graph**  
   Record which reviewer and cohort choices later agreed with real market outcomes. Learn that reviewer A predicts skincare CTR, reviewer B predicts trust perception in parents, and reviewer C gives thoughtful rationales but weak predictions. Competitors mostly optimize response quality, not future accuracy.

2. **Always-on micro-cohorts**  
   Build small, reliable pools available for short leases. If Relay consistently returns 10 qualified answers in under 10 minutes, while broad platforms take 30 minutes to hours, latency becomes a product advantage.

3. **Decision-specific methodology**  
   Encode how to evaluate an ad, name, packaging concept or landing page. Randomize order, separate first impression from rationale, ask confidence without leading, detect weak consensus, and automatically expand the sample when uncertainty is high.

4. **Workflow embed and outcome return path**  
   Integrate into AI creative products, Shopify workflows, Figma, Slack, n8n/Zapier and experimentation platforms. The returned production outcome closes the calibration loop and raises switching cost.

5. **Trust provenance**  
   Give every response an auditable but privacy-safe chain: identity verification level, attribute provenance, device uniqueness, task history, quality flags, cohort definition and consent version.

---

## 5. Absolute MVP requirements

The MVP should be a narrow decision API with an operations console—not a general survey builder.

### Buyer-facing essentials

| Requirement | Why it is non-negotiable |
|---|---|
| Create a comparison/ranking request with 2–5 text or image options | One repeatable task type keeps methodology and operations controllable |
| Audience presets with clear provenance | Buyers must know whether an attribute is identity-verified, externally verified or self-attested |
| Feasibility, price and time estimate before purchase | Prevents impossible panel promises and surprise spending |
| Card payment, budget cap and incomplete-panel refund | Agents require bounded financial authority |
| Idempotent API creation | Agent retries must not launch and charge twice |
| Polling plus signed webhooks | The buyer cannot keep a process open while humans answer |
| Structured result with counts, rationales, uncertainty and status | A winner alone creates false confidence |
| Immutable study version and audit record | Published questions cannot silently change after responses begin |

### Reviewer-facing essentials

| Requirement | Why it is non-negotiable |
|---|---|
| Invite-only onboarding and third-party identity assertion | The product is selling authentic human evidence |
| Unique pseudonymous reviewer ID | Buyers need repeat control without receiving PII |
| Mobile-friendly task inbox | Fast supply depends on reviewers responding wherever they are |
| Choice, short rationale, confidence and abstain/“not enough context” | Forced answers pollute judgment data |
| Clear reward before accepting | Ethical participation and better data quality |
| Rapid payouts and transparent rejection/appeal | Reviewer trust determines supply quality |
| Explicit consent and content-safety controls | Required for a legitimate research marketplace |

### Quality and operations essentials

- Third-party ID verification; never store identity documents yourself.
- Device/account/payment deduplication and repeat-study exclusion.
- Order randomization and minimum viewing time appropriate to the stimulus.
- Gold/calibration tasks, speed/anomaly flags and reviewer reliability history.
- Manual operations queue for suspicious responses, disputes and incomplete panels.
- Rate limits, customer allowlist during beta, category moderation and spend caps.
- Honest evidence labels. For example, “identity verified; parent status self-attested” rather than “verified parent.”
- Confidence language that distinguishes a directional micro-panel from statistically representative research.

The 2025 ICC/Esomar Code emphasizes informed consent, data minimization, privacy, transparency, duty of care and human oversight for self-service research platforms ([ICC/Esomar Code](https://standards.esomar.org/assets/documents/icc-esomar-code-2025.pdf)). Use it as a design baseline even before formal certification.

### Explicitly defer

- Arbitrary open-ended tasks
- Expert and licensed-professional panels
- Physical-world jobs
- Crypto settlement
- Native mobile applications
- International coverage
- Reviewer taste embeddings
- Full survey logic and representative polling
- High-stakes healthcare, employment, credit, legal or insurance decisions
- Autonomous agent spending without customer-defined limits

### Fastest build path

Start with 100–250 invite-only US reviewers and a concierge operations layer. A human operator can manually approve customers, panel feasibility and questionable results. Build only the workflow that customers touch. Automate matching after repeated demand reveals which constraints matter.

An existing panel API can be used for early demand validation only if its commercial terms explicitly permit the intended use and customer data flow. Do not build the business on silent reselling of another platform’s respondents.

---

## 6. Pricing and unit economics

Benchmark constraints:

- PickFu starts at **$1 per response** and $15 per poll ([PickFu](https://www.pickfu.com/pricing)).
- Prolific’s corporate fee is **42.8% on top of participant rewards**, and it recommends at least $12/hour participant pay ([Prolific pricing](https://researcher-help.prolific.com/en/articles/445239-what-is-your-pricing)).
- MTurk charges 20%, with an additional 20% on tasks with 10 or more assignments ([MTurk](https://www.mturk.com/pricing)).
- HumanRail advertises a 15% fee on worker payout, with higher fees for high-risk work ([HumanRail](https://humanrail.dev/)).

### Suggested beta pricing

| Product | Panel | Buyer price | Intended use |
|---|---:|---:|---|
| Quick signal | 10 general US consumers | **$19** | Early creative direction |
| Targeted decision | 25 consumers, one common trait | **$49–69** | Campaign or listing selection |
| Launch check | 50 targeted consumers | **$89–129** | Higher-confidence pre-launch check |
| API pilot | Monthly prepaid credits | **$500–2,000/month** | Integrated design partners |

Illustrative economics for a 60–90 second general task: pay reviewers at least $0.50 each, giving $5 payout cost for 10 responses. With approximately $1–2 in verification, payment and support allocation, a $19 sale can support roughly 60%+ contribution margin before customer and reviewer acquisition. Targeted respondents and longer tasks require higher rewards.

Do not optimize take rate before liquidity. The early economic target is **50% contribution margin with fair pay and a reliable SLA**. If the product only works by paying poorly, it is drifting toward the Mechanical Turk failure mode the concept is meant to avoid.

---

## 7. Go-to-market strategy

### Positioning

Lead with the decision, not the marketplace or the agent buzzword.

**Primary message:**

> Generate infinitely. Ask real customers before you ship.

**Developer message:**

> Ten verified shoppers. One typed answer. Under ten minutes.

**Avoid:** “Hire humans from your AI agent.” That language attracts novelty seekers, general labor tasks and low-value use cases while obscuring the decision-quality product.

### First 90 days: founder-led, no broad advertising

1. Identify 50 AI creative, ad-generation, product-listing and email-optimization products.
2. Produce a real panel judgment on two pieces of their public creative.
3. Send the founder/product lead the result, raw rationales and a five-line API example.
4. Offer a paid four-week design partnership: $500–$2,000 in exchange for workflow access, weekly calls and downstream outcome data.
5. Run every study partly manually. Record time-to-fill, cost, rejected responses, decision changed, and eventual performance.

The goal is not signups. It is **five products that integrate and call the API repeatedly**.

### Demand-generation channels

**1. Public benchmark content**  
Publish a recurring “Humans vs. AI Creative Judgment” benchmark. Ask models and real panels to predict the winning creative, then compare both with actual ad or listing outcomes. This demonstrates the product and begins the proprietary outcome dataset.

**2. Developer distribution**  
Ship excellent TypeScript/Python SDKs, an MCP tool and n8n/Zapier examples. Publish focused recipes: “Choose the best generated product image,” “Human gate before campaign launch,” and “Expand panel when consensus is weak.”

**3. Integration partnerships**  
Offer a revenue share or embedded-credit package to AI creative SaaS vendors. One integration can generate more repeat volume than hundreds of individual poll creators.

**4. High-intent SEO**  
Build pages around concrete intent: “PickFu API alternative,” “human feedback API,” “test AI-generated ads,” “consumer preference API,” and “human evaluation MCP.” Avoid broad “market research platform” terms initially.

**5. Practitioner communities**  
Demonstrate in AI Engineer, ecommerce, CRO, performance-marketing and creative-strategy communities. Share real disagreements and results rather than product announcements.

### Paid advertising—only after repeat usage

Do not use broad LinkedIn or Meta prospecting before product retention exists. After at least 10 paying customers and 30%+ 30-day repeat usage:

- **40% high-intent search:** competitor alternatives and problem-specific terms.
- **25% LinkedIn retargeting:** founders, product leads, heads of growth and creative strategy who visited use-case pages.
- **25% niche sponsorships:** AI engineering, ecommerce and performance-creative newsletters/podcasts.
- **10% experiments:** integration marketplace placements and creator partnerships.

Every advertisement should show a real prompt, panel definition, response time and result—not a stock claim about “human intelligence.”

### Reviewer acquisition

- Recruit only enough supply for the first two audience presets.
- Use referrals after a reviewer has completed five accepted tasks; do not pay large signup bounties that invite fraud.
- Promise fair task-specific pay, predictable task length, fast payouts and a transparent appeal process.
- Create scheduled availability windows for the low-latency cohort and add a small standby bonus when justified.
- Build category-specific supply only after committed buyer volume exists.

---

## 8. Validation plan and kill criteria

### Eight-week validation

**Weeks 1–2**

- Interview 15 AI creative/product founders and 15 performance marketers.
- Recruit 100 invite-only US reviewers.
- Fulfill requests manually through the current prototype plus an admin spreadsheet.

**Weeks 3–5**

- Close five paid design partners.
- Run at least 100 paid or contracted judgment calls.
- Capture downstream outcome data wherever a creative is deployed.

**Weeks 6–8**

- Build the narrow API, webhook and reviewer task page.
- Publish the first human-vs-AI benchmark.
- Ask design partners to integrate without founder assistance.

### Go criteria

- At least **5 paid design partners**.
- At least **3 customers call the product five or more times in a month**.
- Median 10-person general panel completes in **under 10 minutes**; 95th percentile under 30 minutes.
- **50%+ contribution margin** after reviewer payments and direct operations.
- Less than 10% of submitted responses rejected for quality after onboarding stabilizes.
- Customers say the panel changed or prevented a decision in at least 25% of calls.
- At least 60% of customers agree to return downstream performance outcomes.

### Pause or pivot criteria

- Customers like the demo but will not integrate or repeat.
- The dominant use remains one-off surveys rather than workflow calls.
- Reliable low-latency supply requires unsustainably high standby costs.
- Buyers refuse to share outcomes, preventing the proposed data moat.
- PickFu or Prolific already satisfies the use case at a price and latency customers consider adequate.
- Gross margin remains below 35% without unfair reviewer pay.

---

## 9. Strategic risks

| Risk | Severity | Mitigation |
|---|---:|---|
| Prolific/PickFu copies the API workflow | High | Specialize deeply, win integrations, and capture outcome labels |
| Two-sided cold start | Critical | Begin with two audience presets and committed demand; schedule an always-on cohort |
| Professional respondent bias | High | Track exposure, rotate participants, compare judgments against real outcomes |
| Bots, account sharing and AI-assisted answers | Critical | Layered ID/device/payment checks, periodic re-verification, gold tasks and human review |
| Small panels create false certainty | High | Show uncertainty, support abstention, recommend/trigger panel expansion |
| Low willingness to pay | High | Sell into decisions with measurable financial consequences, not casual opinions |
| Customer privacy/IP leakage | High | NDAs, minimal exposure, encryption, asset deletion and reviewer confidentiality |
| Harmful or discriminatory requests | High | Restrict categories, audit prompts, block high-stakes decisions and sensitive targeting |
| Worker misclassification/payment obligations | Medium-high | Obtain jurisdiction-specific counsel, use compliant payout/KYC providers, maintain fair terms |
| “Agent buyer” hype outruns actual usage | High | Sell to product workflows and business owners; treat agents as an interface, not the customer identity |

---

## Final recommendation

This is viable enough to pursue, but only with discipline.

Build **one fast, trustworthy decision primitive** for generated commerce creative. Make it work through both a simple web form and an API. Recruit a small, high-quality US consumer pool. Sell paid design partnerships before constructing the generalized marketplace. Connect every judgment to eventual market outcomes whenever possible.

If the eight-week validation produces repeated API usage and customers return outcome data, continue toward the larger judgment-profile vision. If it produces only enthusiastic one-off polls, stop before building the expensive marketplace: that would be a useful research tool, but not yet a defensible agent infrastructure company.

