<div align="center">

```
╔═══════════════════════════════════════════════════════════════╗
║                                                               ║
║   ███████╗██████╗ ██████╗     ██████╗ ███████╗███╗   ███╗   ║
║   ██╔════╝██╔══██╗██╔══██╗    ██╔══██╗██╔════╝████╗ ████║   ║
║   ███████╗██║  ██║██║  ██║    ██║  ██║█████╗  ██╔████╔██║   ║
║   ╚════██║██║  ██║██║  ██║    ██║  ██║██╔══╝  ██║╚██╔╝██║   ║
║   ███████║██████╔╝██████╔╝    ██████╔╝███████╗██║ ╚═╝ ██║   ║
║   ╚══════╝╚═════╝ ╚═════╝     ╚═════╝ ╚══════╝╚═╝     ╚═╝   ║
║                                                               ║
║          S P E C - D R I V E N   D E V E L O P M E N T      ║
║                    Book Library API Demo                      ║
╚═══════════════════════════════════════════════════════════════╝
```

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-5.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![Playwright](https://img.shields.io/badge/Playwright-Tests-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)](https://playwright.dev/)
[![OpenAPI](https://img.shields.io/badge/OpenAPI-3.0-6BA539?style=for-the-badge&logo=openapiinitiative&logoColor=white)](https://www.openapis.org/)

*A hands-on demonstration of how QA and Dev teams ship faster, with zero ambiguity, using a shared contract.*

</div>

---

## 📖 Table of Contents

- [What is Spec-Driven Development?](#-what-is-spec-driven-development)
- [Why SDD Matters](#-why-sdd-matters)
- [SDD vs Traditional Development](#-sdd-vs-traditional-development)
- [The Three Pillars of SDD](#-the-three-pillars-of-sdd)
- [How Dev and QA Collaborate](#-how-dev-and-qa-collaborate)
- [The Scenario](#-the-scenario)
- [Project Structure](#-project-structure)
- [How to Run the Demo](#-how-to-run-the-demo)
- [Key Takeaways](#-key-takeaways)

---

## 🧠 What is Spec-Driven Development?

> **Spec-Driven Development (SDD)** is a software engineering discipline where a formal, written specification becomes the single source of truth that drives every artifact in a project — architecture, tests, and implementation — before a single line of production code is written.

Think of it like building a house. An architect produces detailed blueprints *before* the builders arrive. The plumbers, electricians, and carpenters all work in parallel from the same blueprint without stepping on each other. When they're done, everything connects seamlessly — because they were all building to the same spec.

SDD applies this same principle to software:

```
📋 Specification  ──►  🧪 Tests (QA)      ──►  ✅ Pass/Fail
       │
       └──────────────►  💻 Implementation (Dev)  ──►  ✅ Done
```

The spec is written **first**. Everything else follows it.

---

## 🚀 Why SDD Matters

Without SDD, most software teams suffer from what can be called the **interpretation gap** — where the product manager, developer, and QA engineer each carry a slightly different mental model of what a feature is supposed to do. That gap is where bugs are born.

```
┌─────────────────────────────────────────────────────────────┐
│                   THE INTERPRETATION GAP                    │
│                                                             │
│  PM thinks:    "Handle errors gracefully"                   │
│  Dev thinks:   return { error: true }                       │
│  QA thinks:    HTTP 400 with { message: "..." }             │
│                                                             │
│  Reality:      All three are wrong about each other. 🔥     │
└─────────────────────────────────────────────────────────────┘
```

SDD eliminates this gap by replacing assumptions with **acceptance criteria** — precise, numbered, testable statements that leave nothing open to interpretation.

### 📊 The Business Case

| Metric | Traditional Dev | With SDD |
|--------|----------------|----------|
| 🐛 Bug discovery point | QA / Production | Spec review |
| 💸 Cost to fix a bug | 10–100× baseline | 1× baseline |
| 🔄 Rework rate | High | Low |
| ⏱️ QA cycle duration | Long (reactive) | Short (proactive) |
| 🤝 Dev/QA handoff friction | High | Near zero |
| 📝 "Done" definition | Subjective | Objective (tests pass) |

> **Rule of thumb:** A bug caught during spec review costs 5 minutes to fix. The same bug caught in production costs days.

---

## ⚡ SDD vs Traditional Development

### ❌ The Traditional Sequential Workflow

```
Week 1          Week 2          Week 3          Week 4
   │               │               │               │
  PM            Dev writes      QA starts       Bug fixes
 ticket  ──►    code  ──────►   testing  ──►   and rework
  (vague)       (guessing)      (too late)      (expensive)

Dev  ████████████████░░░░░░░░░░░░░░░░░░░░░░░░░░
QA   ░░░░░░░░░░░░░░░░░░░░░████████████░░░░░░░░░

       SEQUENTIAL ─ each role blocks the next
```

### ✅ The SDD Parallel Workflow

```
        Day 1          Day 2–5         Day 6
          │               │               │
        Spec          Parallel          Tests
       agreed  ──►    work     ──►     all pass
      (precise)                        (seamless)

Dev  ░░███████████████████████████░░░░░░░░░░░░░░
QA   ░░███████████████████████████░░░░░░░░░░░░░░

       PARALLEL ─ both teams move at the same time
```

The spec is the synchronisation point. Once it's agreed, Dev and QA both execute against it independently — and their work integrates cleanly on the first try.

---

## 🏛️ The Three Pillars of SDD

### Pillar 1 — 📋 The Specification (The Contract)

The spec is a formal, versioned document (like `openapi.yaml`) that answers every question a developer or QA engineer could ask about a feature *before* they ask it.

A good spec contains:

```
┌──────────────────────────────────────────────────────────┐
│  SPEC.md / openapi.yaml                                  │
│                                                          │
│  ✦ Feature goal          — Why does this exist?          │
│  ✦ Acceptance criteria   — AC1, AC2, AC3... (testable)  │
│  ✦ Edge cases            — What breaks naive impl?       │
│  ✦ API contract          — Exact endpoints and schemas   │
│  ✦ Technical constraints — Libraries, patterns to use    │
│  ✦ Out of scope          — What we are NOT building      │
└──────────────────────────────────────────────────────────┘
```

Every acceptance criterion must satisfy this test: **"Can I write a failing automated test for this right now?"** If not, it is not specific enough.

---

### Pillar 2 — 🧪 Tests First (QA's Superpower)

In SDD, QA does not wait for Dev to finish. QA reads the spec and writes tests **immediately** — often before the server even exists. Those tests will initially fail with "connection refused." That's correct and expected.

```typescript
// ✅ This is written BEFORE the server exists
// AC1: GET /books returns a 200 with an array of books
it('AC1: GET /books returns 200 with a list of books', async () => {
  const response = await request.get('/books');
  expect(response.status()).toBe(200);
  expect(await response.json()).toBeInstanceOf(Array);
});

// AC2: POST /books with invalid body returns 400
it('AC2: POST /books without required fields returns 400', async () => {
  const response = await request.post('/books', { data: {} });
  expect(response.status()).toBe(400);
});
```

This has a profound effect: **tests define the finish line before the race starts**. Dev knows exactly when they are done — when the tests turn green.

---

### Pillar 3 — 💻 Implementation to Satisfy (Dev's Clarity)

Developers implement *only* what is needed to satisfy the acceptance criteria. No more, no less. Every function can be traced to an AC number.

```typescript
// AC1: GET /books — return all books as a JSON array
app.get('/books', (req, res) => {
  res.status(200).json(bookStore);
});

// AC3: POST /books — validate required fields, return 400 if missing
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ error: 'title and author are required' }); // AC2
  }
  const newBook = { id: bookStore.length + 1, title, author };
  bookStore.push(newBook);
  res.status(201).json(newBook); // AC3
});
```

When all AC tests pass, the feature is done. Not "done-ish." Done.

---

## 🤝 How Dev and QA Collaborate

SDD does not replace collaboration — it structures it. Here is the shared workflow:

```
┌─────────────────────────────────────────────────────────────────┐
│                    SDD COLLABORATION FLOW                       │
│                                                                 │
│  SPEC REVIEW            DEV WORKSTREAM        QA WORKSTREAM    │
│  ─────────────          ──────────────        ─────────────    │
│  PM drafts spec         Read spec             Read spec        │
│       │                      │                     │           │
│  Dev reviews  ◄────────────► │   ◄───────────────► │           │
│  QA reviews                  │                     │           │
│       │                      ▼                     ▼           │
│  Spec agreed            Scaffold project      Write tests      │
│       │                 Implement ACs         (tests fail ✗)   │
│       │                      │                     │           │
│       │                      ▼                     │           │
│       │              Server running ─────────────► │           │
│       │                                            ▼           │
│       │                                     Tests pass ✓       │
│       └─────────────────────────────────────────── │           │
│                                              Feature done!     │
└─────────────────────────────────────────────────────────────────┘
```

### Responsibility Matrix

| Activity | Dev | QA |
|----------|-----|----|
| Write the spec | ◆ Lead | ◇ Review |
| Define acceptance criteria | ◆ Lead | ◆ Co-author |
| Enumerate edge cases | ◇ Contribute | ◆ Lead |
| Write unit tests | ◆ Lead | ◇ Review |
| Write API / integration tests | ◇ Contribute | ◆ Lead |
| Exploratory testing | — | ◆ Lead |
| Sign off on spec changes | ◆ Required | ◆ Required |

> **Key rule:** A spec change must be reviewed and approved by **both** Dev and QA before any code is modified. The spec is the shared contract — it cannot be changed unilaterally.

---

## 🎯 The Scenario

This project demonstrates SDD with a **Book Library API** — a deliberately simple feature so you can focus on the *process*, not the domain.

The feature request:

```
┌──────────────────────────────────────────────┐
│  FEATURE REQUEST                             │
│                                              │
│  Build a Book Library API with:              │
│    • GET  /books      — list all books       │
│    • POST /books      — add a new book       │
│                                              │
│  Acceptance Criteria:                        │
│    AC1: GET /books returns 200 + JSON array  │
│    AC2: POST with missing fields → 400       │
│    AC3: POST with valid body → 201 + book    │
│    AC4: All responses use Content-Type JSON  │
└──────────────────────────────────────────────┘
```

The `openapi.yaml` file is the formal version of this contract. Everything in the project — tests and implementation — is derived from it.

---

## 📁 Project Structure

```
.
├── 📄 openapi.yaml              ◄── (1) THE SPEC: Single source of truth
│                                    Both Dev and QA work from this file.
│
├── 📂 src/
│   └── 🖥️  server.ts            ◄── (2) DEV WORKSTREAM
│                                    Implements the spec. Written to make
│                                    the QA tests pass. Uses AC numbers
│                                    in comments for traceability.
│
├── 📂 tests/
│   └── 🧪 books.spec.ts         ◄── (3) QA WORKSTREAM
│                                    Tests written against the spec.
│                                    Initially FAIL (no server yet).
│                                    Pass once Dev ships the server.
│
├── ⚙️  package.json              — Scripts: npm start, npm test
├── ⚙️  playwright.config.ts      — Playwright test configuration
└── ⚙️  tsconfig.json             — TypeScript compiler configuration
```

> **Notice:** Dev and QA each have their own folder. Their work is independent. The spec is the only shared dependency.

---

## 🏃 How to Run the Demo

### Prerequisites

```bash
node --version   # v20.x or higher required
npm --version    # v9.x or higher required
```

### Setup

```bash
# Clone and install dependencies
git clone <your-repo-url>
cd sdd-demo
npm install
```

---

### 🔴 Step 1 — Examine the Spec (The Contract)

```bash
# Open the spec — this is where everything starts
cat openapi.yaml
```

Walk through it. Point out:
- The exact endpoints (`GET /books`, `POST /books`)
- The exact response schemas and HTTP status codes
- The exact validation rules

This is the **only document** both Dev and QA need.

---

### 🟡 Step 2 — Run the Tests First (QA Workstream — Parallel)

```bash
# Run the tests WITHOUT starting the server
# This simulates QA finishing their work before Dev finishes theirs
npm run test
```

**Expected output:**

```
✗  AC1: GET /books returns 200 with a list of books
   → Error: connect ECONNREFUSED 127.0.0.1:3000

✗  AC2: POST /books without required fields returns 400
   → Error: connect ECONNREFUSED 127.0.0.1:3000

✗  AC3: POST /books with valid body returns 201
   → Error: connect ECONNREFUSED 127.0.0.1:3000

3 failed ─ This is CORRECT. Tests exist. Server does not yet.
```

> 💡 **The point:** QA has finished their work. The tests are ready and waiting. Dev can now implement against them.

---

### 🟢 Step 3 — Start the Server (Dev Workstream — Complete)

Open a second terminal:

```bash
# Dev completes their implementation
npm start
```

**Expected output:**

```
✅ Server running on http://localhost:3000
📋 Spec:   openapi.yaml
🧪 Tests:  tests/books.spec.ts
💻 Source: src/server.ts
```

---

### ✅ Step 4 — Run the Tests Again (Integration — Seamless)

Back in your first terminal:

```bash
npm run test
```

**Expected output:**

```
✓  AC1: GET /books returns 200 with a list of books       (45ms)
✓  AC2: POST /books without required fields returns 400   (12ms)
✓  AC3: POST /books with valid body returns 201           (18ms)

3 passed ─ All acceptance criteria satisfied. Feature is DONE. 🎉
```

> 💡 **The point:** Dev and QA worked in parallel. They never talked directly during implementation. The spec was their only shared dependency — and because both followed it, the integration was seamless on the first try.

---

## 🏆 Key Takeaways

```
┌─────────────────────────────────────────────────────────────┐
│                     WHAT YOU JUST SAW                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ✦ The spec was written BEFORE any code                     │
│    → Requirements were clear before work began              │
│                                                             │
│  ✦ QA wrote tests BEFORE the server existed                 │
│    → QA and Dev worked in parallel, not sequentially        │
│                                                             │
│  ✦ Dev implemented ONLY what the spec required              │
│    → No gold-plating, no scope creep, no guessing           │
│                                                             │
│  ✦ Integration worked first time                            │
│    → Because both teams followed the same contract          │
│                                                             │
│  ✦ "Done" was objective, not subjective                     │
│    → All AC tests green = feature complete, full stop       │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

### The Golden Rules of SDD

| # | Rule |
|---|------|
| 1 | 📋 **Spec first, always** — No code before the spec is agreed |
| 2 | 🔢 **Number every AC** — So tests, code, and bugs can reference them |
| 3 | ✅ **Every AC must be testable** — If you can't automate it, rewrite it |
| 4 | 🚫 **Never skip "Out of scope"** — Prevents scope creep silently |
| 5 | 🔄 **Spec changes need dual sign-off** — Both Dev and QA must approve |
| 6 | 🤖 **Keep SPEC.md open in your IDE** — Copilot reads it as context |
| 7 | 🏁 **Done = all AC tests pass** — Not "I think it's ready" |

---

## 🔗 Further Reading

- 📘 [OpenAPI Specification](https://spec.openapis.org/oas/latest.html) — The standard for API contracts
- 🎭 [Playwright API Testing](https://playwright.dev/docs/api-testing) — The test framework used here
- 🤖 [GitHub Copilot + SDD](https://docs.github.com/en/copilot) — How Copilot uses specs as context
- 📐 [Behaviour-Driven Development](https://cucumber.io/docs/bdd/) — A related, complementary discipline

---

<div align="center">

```
┌────────────────────────────────────────────────────────┐
│  Spec-Driven Development: Write the contract.          │
│  Build to it. Test against it. Ship with confidence.  │
└────────────────────────────────────────────────────────┘
```

*Built to demonstrate SDD principles for SSDET teams.*

</div>