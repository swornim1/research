# Human Judgment API — Component Architecture

```mermaid
flowchart LR
    subgraph BUYERS["Judgment buyers"]
        AGENT["AI agent / SDK"]
        APP["Enterprise application"]
        OPS["Customer dashboard"]
    end

    subgraph EDGE["Platform edge"]
        API["Agent API\nREST + idempotency"]
        HOOKS["Webhooks / status stream"]
        AUTH["API keys, OAuth, rate limits"]
    end

    subgraph CONTROL["Study control plane"]
        STUDY["Study service\nprompt, options, constraints"]
        PRICE["Feasibility + pricing"]
        ORCH["Workflow orchestrator\ntimeouts, retries, quorum"]
        MATCH["Panel matcher\neligibility + sampling"]
        DISPATCH["Assignment dispatcher"]
        RESULTS["Result aggregator\nconfidence + segments"]
    end

    subgraph TRUST["Human trust plane"]
        PROFILE["Reviewer profile\nskills, taste, context"]
        VERIFY["Identity + uniqueness"]
        CONSENT["Eligibility + consent"]
        QUALITY["Quality / fraud engine"]
        REPUTE["Reliability + judgment profile"]
    end

    subgraph EXPERIENCE["Reviewer experience"]
        REVIEWER["Verified human"]
        PORTAL["Reviewer web / mobile app"]
        INBOX["Opportunity inbox"]
        RESPONSE["Response capture"]
    end

    subgraph MONEY["Money movement"]
        BILLING["Buyer billing + authorization"]
        LEDGER["Double-entry task ledger"]
        PAYOUT["Reviewer payouts"]
    end

    subgraph DATA["Data and infrastructure"]
        DB[("PostgreSQL\nstudies, panels, assignments")]
        PII[("Encrypted PII vault\nseparate access boundary")]
        CACHE[("Redis\nlocks, quotas, availability")]
        BUS[("Event bus / job queue")]
        BLOB[("Object storage\nmedia + evidence")]
        AUDIT[("Immutable audit log")]
        WH[("Analytics warehouse")]
    end

    subgraph EXTERNAL["External providers"]
        IDV["Identity / proof-of-human"]
        PSP["Payments + KYC"]
        MSG["Email / SMS / push"]
    end

    AGENT --> AUTH --> API
    APP --> AUTH
    OPS --> AUTH
    API --> STUDY --> PRICE
    PRICE --> BILLING
    PRICE --> ORCH
    ORCH --> MATCH --> DISPATCH
    PROFILE --> MATCH
    VERIFY --> PROFILE
    CONSENT --> MATCH
    DISPATCH --> BUS --> INBOX
    MSG <--> INBOX
    REVIEWER --> PORTAL --> INBOX --> RESPONSE
    RESPONSE --> QUALITY
    QUALITY --> RESULTS
    QUALITY --> REPUTE --> PROFILE
    RESULTS --> HOOKS --> AGENT
    RESULTS --> API
    ORCH --> LEDGER
    BILLING --> LEDGER --> PAYOUT
    PAYOUT --> PSP
    VERIFY --> IDV
    PROFILE --> PII
    STUDY --> DB
    MATCH --> DB
    RESPONSE --> DB
    RESPONSE --> BLOB
    ORCH <--> BUS
    ORCH --> CACHE
    API --> AUDIT
    QUALITY --> AUDIT
    LEDGER --> AUDIT
    DB --> WH
    AUDIT --> WH
```

## Core request lifecycle

1. An agent creates a study with a question, candidate answers, required panel, deadline, and quality level.
2. Feasibility and pricing reserve buyer funds before recruitment starts.
3. The orchestrator asks the panel matcher for eligible, unique humans and dispatches invitations in controlled waves.
4. Responses are accepted only while an assignment lease is valid; raw media or physical evidence goes to object storage.
5. The quality engine checks identity, duplicates, speed, consistency, attention controls, and suspicious coordination.
6. Accepted responses update reviewer reliability, trigger ledger entries, and feed aggregation.
7. The buyer receives structured partial/final results through polling or signed webhooks.

## Service boundaries

| Component | Owns | Important rule |
|---|---|---|
| Study service | Study specification and lifecycle | Published study versions are immutable |
| Panel matcher | Eligibility, quotas, sampling, uniqueness | Sensitive traits are evaluated through authorized claims, not exposed broadly |
| Orchestrator | State machine, deadlines, replacement waves, quorum | Every transition is idempotent and event-backed |
| Trust plane | Verification, eligibility, quality, reputation | PII is separated from responses and customer-visible IDs |
| Result aggregator | Counts, ranking, confidence, segments | Suppress small segments that could identify reviewers |
| Ledger | Charges, holds, refunds, earnings, payouts | Money is append-only; corrections use compensating entries |
| Audit log | Security and decision evidence | Record who/what made every material decision |

## Suggested implementation shape

Start as a modular monolith with background workers, PostgreSQL, Redis, and object storage. Keep the boundaries above as modules and event contracts; split services only when load, compliance, or team ownership demands it. The identity/PII vault and payment provider remain hard external boundaries even in the first version.

The first vertical slice should support one judgment type (single-choice ranking), one country, basic demographic eligibility, asynchronous completion, reviewer payout accounting, and a JSON result. Expert panels, media evidence, prediction scoring, and taste embeddings can follow after the market loop works.

