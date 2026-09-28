# Vandan Sheth

**Backend engineer. I build security and reliability infrastructure in Java and Go, and I ship it.**

Software Engineer at OneIT since July 2024 · Ahmedabad, India

[Portfolio](https://www.vandansheth.in) · [Résumé (PDF)](https://www.vandansheth.in/resume.pdf) · [LinkedIn](https://www.linkedin.com/in/vandan-sheth08/) · [Email](mailto:vandanbsheth9@gmail.com)

---

## Selected work

### [Aegis](https://github.com/vandan08/aegis-platform): zero-trust identity and access platform
An OAuth2 / OpenID Connect authorization server, an API gateway that asks Open Policy Agent before any request gets through (and fails closed when it can't reach OPA), and a downstream service that checks the token a second time. It has TOTP MFA, rotating signing keys, account lockout, a hash-chained audit log that detects tampering, and a STRIDE threat model with a "how I'd attack this" section. The test suite tries to break it with `alg=none` tokens, forged signatures, refresh-token replay and rate-limit evasion.

`Java 25` `Spring Boot 4.1` `Spring Authorization Server` `OPA / Rego` `PostgreSQL` `Redis` `Helm` `OpenTelemetry`

### [ChainSentry](https://github.com/vandan08/chainsentry): supply-chain security for CI
It scans code, dependencies and containers on every pull request, then ranks findings by how likely they are to be exploited (CVSS × EPSS × CISA KEV × dependency scope) rather than by raw severity. It shows exactly which new dependencies and vulnerabilities each PR brings in, gates merges with policy-as-code and time-boxed suppressions, and emits CycloneDX SBOMs and OpenVEX. It ships as a GitHub Action.

`Java 24` `Spring Boot 4.1` `PostgreSQL` `Redis Streams` `React 19` `Trivy` `Semgrep`

### [Vigil](https://github.com/vandan08/Vigil-): self-hosted incident response
It takes Alertmanager webhooks, fingerprints and deduplicates them so an alert storm becomes one incident, and runs each incident through a validated state machine with an append-only timeline. The live ops console is embedded in the binary and streams over Server-Sent Events. Slack notifications go through a bounded dispatcher, so a slow consumer never stalls alert intake. *In progress: Postgres storage and an AI root-cause agent.*

`Go (stdlib core)` `SSE` `Prometheus` `Alertmanager` `Distroless Docker`

### [Preflight](https://github.com/vandan08/preflight): the dev-environment doctor
Think `flutter doctor` for a whole repository. It's one static Go binary that explains, in plain English, why your dev environment is broken, and fixes what it safely can (dry-run by default). It is Windows-first, so it catches the things other tools miss there: stale session PATH, App Execution Alias shadowing, console code pages and autocrlf.

**[Try the playground](https://preflight.vandansheth.in)**, the real engine compiled to WASM and run against a deliberately broken machine · [v0.1.0 release](https://github.com/vandan08/preflight/releases)

`Go` `WebAssembly` `GitHub Actions`

### [Ledgerline](https://github.com/vandan08/ledgerline): receipts for work nobody can see
Most paid work lives in private repos, so a GitHub profile can't show it. Ledgerline issues Ed25519-signed receipts of merged-PR activity that anyone can verify offline without seeing the code. A receipt never claims to be true. Instead it states how strongly it is corroborated, from self-attested up to countersigned by an org admin.

**[Live site](https://ledgerline.vandansheth.in)**

`Next.js 16` `TypeScript` `Ed25519` `GitHub OAuth`

### [CredLayer](https://github.com/vandan08/CredLayer): under-collateralized DeFi lending
Loans priced by an on-chain credit score rather than by over-collateral, down to 40% loan-to-value. Solidity contracts hold the funds, and a Spring Boot risk engine scores borrowers, issues ECDSA-signed approvals that expire, and follows loans, repayments and defaults from chain events.

**[Site](https://credlayer.vandansheth.in)**

`Solidity` `Hardhat` `Spring Boot` `Web3j` `PostgreSQL` `Next.js` `Wagmi`

---

## Smaller things, all live

- **[The Lab](https://lab.vandansheth.in)**: a DSA visualiser that marks your work. It plays an algorithm back step by step, then asks *you* for the next step and names the misconception when you get it wrong. The traversal engine is hand-written and deterministic, never a model.
- **[Concept Atlas](https://aiml.vandansheth.in)** ([code](https://github.com/vandan08/ai-ml-concepts)): my notes on how language models work, turned into 34 notes and 13 interactive labs. Two of the labs run a real transformer in your browser.
- **[cortex](https://github.com/vandan08/cortex)**: a Claude Code plugin that mines my own sessions for reusable skills. Capture is automatic, but promoting a skill is deliberately a human step.

## At work

At OneIT I build backend systems for client products:

- An AI wrapper that puts several LLM providers (OpenAI, Anthropic) behind one API, plus Model Context Protocol workflows for context, tool use and grounding.
- A CorePlan API integration, delivered solo: scheduled batch sync of about 10,000 records a day through a multithreaded worker pool, surfaced in Angular dashboards.
- An offline-first Angular PWA for field crews, with IndexedDB and a custom sync engine for low-connectivity sites.
- A production frontend migration from Angular 9 to 19, and payment integrations with Eway and Chargebee.

## Stack

- **Languages:** Java · Go · TypeScript · Python · SQL · Solidity
- **Backend:** Spring Boot · Spring Security · REST · PostgreSQL · Redis
- **Infrastructure:** Docker · Kubernetes / Helm · GitHub Actions · Prometheus · OpenTelemetry
- **AI:** Model Context Protocol · RAG · Spring AI · Claude Code

---

**Now:** taking Aegis to a public live demo and a v1.0.0 release.

BCA, Indus University (First Class with Distinction) · Coding World Cup 2023 finalist, AIR 88
