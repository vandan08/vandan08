<a href="https://www.vandansheth.in">
  <img src="assets/hero.svg" width="100%" alt="Terminal session. whoami: Vandan Sheth, backend engineer, Ahmedabad, India. Focus: I build security and reliability infrastructure in Java and Go. Live: portfolio, lab, concept-atlas, ledgerline, preflight, credlayer. Now: taking Aegis (zero-trust IAM) to a public demo and v1.0.0.">
</a>

<p align="center">
  <a href="https://www.vandansheth.in"><img src="https://img.shields.io/badge/Portfolio-vandansheth.in-2dd4bf?style=for-the-badge&labelColor=0d1117" alt="Portfolio"></a>
  <a href="https://www.vandansheth.in/resume.pdf"><img src="https://img.shields.io/badge/R%C3%A9sum%C3%A9-PDF-2dd4bf?style=for-the-badge&labelColor=0d1117" alt="Résumé (PDF)"></a>
  <a href="https://www.linkedin.com/in/vandan-sheth08/"><img src="https://img.shields.io/badge/LinkedIn-vandan--sheth08-2dd4bf?style=for-the-badge&labelColor=0d1117" alt="LinkedIn"></a>
  <a href="mailto:vandanbsheth9@gmail.com"><img src="https://img.shields.io/badge/Email-say%20hello-2dd4bf?style=for-the-badge&labelColor=0d1117" alt="Email"></a>
  <a href="https://leetcode.com/u/vandan08/"><img src="https://img.shields.io/badge/LeetCode-vandan08-2dd4bf?style=for-the-badge&labelColor=0d1117" alt="LeetCode"></a>
</p>

<p align="center">
  <b>Backend engineer at OneIT since July 2024.</b><br>
  Prefer a terminal? Run <code>npx vandans</code>.
</p>

## Try something, right now

Each of these runs in your browser. The badge is a live check, so it tells you whether the site is up as you read this.

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🩺 Fix a broken dev machine</h3>
      <p>The real <a href="https://github.com/vandan08/preflight">Preflight</a> engine, compiled to WebAssembly and pointed at a deliberately broken environment. Watch it explain what is wrong in plain English.</p>
      <a href="https://preflight.vandansheth.in"><img src="https://img.shields.io/website?url=https%3A%2F%2Fpreflight.vandansheth.in&label=preflight%20playground&up_message=live&down_message=down&up_color=2dd4bf&style=flat-square&labelColor=0d1117" alt="Preflight playground status"></a>
    </td>
    <td width="50%" valign="top">
      <h3>🧠 Run a transformer in a tab</h3>
      <p><a href="https://github.com/vandan08/ai-ml-concepts">Concept Atlas</a>: 34 notes and 13 interactive labs on how language models work. Two of the labs run a real transformer client-side.</p>
      <a href="https://aiml.vandansheth.in"><img src="https://img.shields.io/website?url=https%3A%2F%2Faiml.vandansheth.in&label=concept%20atlas&up_message=live&down_message=down&up_color=2dd4bf&style=flat-square&labelColor=0d1117" alt="Concept Atlas status"></a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>🧪 Get marked on an algorithm</h3>
      <p>The Lab plays an algorithm back step by step, then asks <i>you</i> for the next step and names the misconception when you get it wrong. The engine is hand-written and deterministic, never a model.</p>
      <a href="https://lab.vandansheth.in"><img src="https://img.shields.io/website?url=https%3A%2F%2Flab.vandansheth.in&label=the%20lab&up_message=live&down_message=down&up_color=2dd4bf&style=flat-square&labelColor=0d1117" alt="The Lab status"></a>
    </td>
    <td width="50%" valign="top">
      <h3>🧾 Prove work nobody can see</h3>
      <p><a href="https://github.com/vandan08/ledgerline">Ledgerline</a> issues Ed25519-signed receipts of merged-PR activity in private repos. Anyone can verify one offline, without seeing the code.</p>
      <a href="https://ledgerline.vandansheth.in"><img src="https://img.shields.io/website?url=https%3A%2F%2Fledgerline.vandansheth.in&label=ledgerline&up_message=live&down_message=down&up_color=2dd4bf&style=flat-square&labelColor=0d1117" alt="Ledgerline status"></a>
    </td>
  </tr>
</table>

## Flagship: [Aegis](https://github.com/vandan08/aegis-platform), a zero-trust identity and access platform

<a href="https://github.com/vandan08/aegis-platform">
  <img src="assets/aegis-flow.svg" width="100%" alt="Animated request flow. The client gets a token from the auth server. The API gateway asks Open Policy Agent before forwarding anything. The service re-checks the token and appends to a hash-chained audit log. A denied request stops at the gateway with a 403.">
</a>

An OAuth2 / OpenID Connect authorization server, an API gateway that asks Open Policy Agent before any request gets through, and a downstream service that checks the token a second time. If the gateway can't reach OPA, it fails closed.

`Java 25` `Spring Boot 4.1` `Spring Authorization Server` `OPA / Rego` `PostgreSQL` `Redis` `Helm` `OpenTelemetry`

<details>
<summary><b>What's inside, and how the test suite attacks it</b></summary>
<br>

- TOTP MFA, rotating signing keys and account lockout.
- A hash-chained audit log that detects tampering.
- A STRIDE threat model with a "how I'd attack this" section.
- Tests that try to break it: `alg=none` tokens, forged signatures, refresh-token replay and rate-limit evasion.

</details>

## More work

<table>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/vandan08/chainsentry">ChainSentry</a></h3>
      <p><b>Supply-chain security for CI.</b> Scans code, dependencies and containers on every pull request, then ranks findings by how likely they are to be exploited (CVSS × EPSS × CISA KEV × dependency scope), not by raw severity. Gates merges with policy-as-code, emits CycloneDX SBOMs and OpenVEX, and ships as a GitHub Action.</p>
      <code>Java 24</code> <code>Spring Boot 4.1</code> <code>Redis Streams</code> <code>React 19</code> <code>Trivy</code> <code>Semgrep</code>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/vandan08/Vigil-">Vigil</a></h3>
      <p><b>Self-hosted incident response.</b> Fingerprints and deduplicates Alertmanager webhooks so an alert storm becomes one incident, then runs it through a validated state machine with an append-only timeline. The ops console is embedded in the binary and streams over SSE. <i>In progress: Postgres storage and an AI root-cause agent.</i></p>
      <code>Go (stdlib core)</code> <code>SSE</code> <code>Prometheus</code> <code>Distroless Docker</code>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/vandan08/preflight">Preflight</a></h3>
      <p><b>The dev-environment doctor.</b> Think <code>flutter doctor</code> for a whole repository: one static Go binary that explains why your environment is broken and fixes what it safely can (dry-run by default). Windows-first, so it catches stale session PATH, App Execution Alias shadowing, console code pages and autocrlf. <a href="https://github.com/vandan08/preflight/releases">v0.1.0 released.</a></p>
      <code>Go</code> <code>WebAssembly</code> <code>GitHub Actions</code>
    </td>
    <td width="50%" valign="top">
      <h3><a href="https://github.com/vandan08/CredLayer">CredLayer</a></h3>
      <p><b>Under-collateralized DeFi lending.</b> Loans priced by an on-chain credit score, down to 40% loan-to-value. Solidity contracts hold the funds. A Spring Boot risk engine scores borrowers, issues ECDSA-signed approvals that expire, and follows loans from chain events. <a href="https://credlayer.vandansheth.in">Frontend is live.</a></p>
      <code>Solidity</code> <code>Hardhat</code> <code>Spring Boot</code> <code>Web3j</code> <code>Next.js</code> <code>Wagmi</code>
    </td>
  </tr>
</table>

Also: **[cortex](https://github.com/vandan08/cortex)**, a Claude Code plugin that mines my own sessions for reusable skills. Capture is automatic, but promoting a skill is deliberately a human step.

<details>
<summary><b>At work: what I build at OneIT</b></summary>
<br>

- An AI wrapper that puts several LLM providers (OpenAI, Anthropic) behind one API, plus Model Context Protocol workflows for context, tool use and grounding.
- A CorePlan API integration, delivered solo: scheduled batch sync of about 10,000 records a day through a multithreaded worker pool, surfaced in Angular dashboards.
- An offline-first Angular PWA for field crews, with IndexedDB and a custom sync engine for low-connectivity sites.
- A production frontend migration from Angular 9 to 19, and payment integrations with Eway and Chargebee.

</details>

<details>
<summary><b>Stack</b></summary>
<br>

| | |
|---|---|
| **Languages** | Java · Go · TypeScript · Python · SQL · Solidity |
| **Backend** | Spring Boot · Spring Security · REST · PostgreSQL · Redis |
| **Infrastructure** | Docker · Kubernetes / Helm · GitHub Actions · Prometheus · OpenTelemetry |
| **AI** | Model Context Protocol · RAG · Spring AI · Claude Code |

</details>

---

<p align="center">
  BCA, Indus University (First Class with Distinction) · Coding World Cup 2023 finalist, AIR 88<br>
  <sub>The animations on this page are hand-written SVG in <a href="assets">assets/</a>. No tracking, no third-party widgets.</sub>
</p>
