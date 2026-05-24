# **Code Challenge — Designing Workflows for a No-Code Builder**

**Version 1 - May 2026**

## **Context**

In no-code tools, workflows define behavior:

> “When I click this button → something happens”

The challenge is finding the right balance between simplicity and flexibility — especially for non-technical users.

---

## **Challenge**

You are given:

- A **button component**
- A **right-side panel (configuration UI)**

Your task is to design and implement a way for users to define what happens when interacting with the button.

What “happens” is up to you — think in terms of actions like sending data, storing or updating information, or running processes.

⚠️ Important:

- Workflows should be **backend-oriented only** (e.g. send email, store data, call API)
- Do **not** include UI-side effects (e.g. opening modals, alerts, visual changes) as part of the workflow

---

## **Goal**

Create a simple but flexible system that allows a user to express:

> “When I press this button → do X”

You decide what X looks like.

Examples could be:

- Send an email
- Create/update a record
- Delete record
- Conditional actions
- Send slack message

---

## **Guidelines**

- Focus on **non-technical usability**
- Keep the experience clear and understandable
- No real backend required — mocking is fine
- You are free to implement however you see fit, just make sure that it's flexible enough

We care more about your **thinking and decisions** than completeness.

---

## **Deliverables**

- Working prototype (rough is fine)

- 5–10 min Loom (or short write-up) explaining:
  - Your approach
  - How a non-technical user would use it
  - Key tradeoffs you made

---

## **What we care about**

- Product thinking
- Simplicity
- Clarity of mental model
- Extensibility of your approach

---

## **You will be judged on**

- **5 points:** Thought process & solution design
- **3 points:** Ease of use
- **2 points:** Code quality

**Max score: 10/10**

---

## **Delivery**

Send access to your repo (GitHub / GitLab / Bitbucket) to: **ismail-doitbig**

Include your Loom

---

Good luck.

---

## My Approach

### Mental model

The core idea: a workflow is just a list of steps that run in order when the button is clicked. Each step is a backend action — send an email, write to a database, call an API, check a condition. Simple, linear, no branching.

I went with this because branching workflows (if/else trees) are hard to reason about for non-technical users. A linear list with a guard condition that can stop execution early covers 80% of real use cases and stays easy to understand at a glance.

---

### Architecture

Everything revolves around the `ACTION_REGISTRY` — a single object where each entry defines one action type:

```js
send_email: {
  label: 'Send Email',
  category: 'action',
  fields: [...],       // what inputs to render
  defaultConfig: {},   // initial values
  summary: cfg => ..., // one-line preview shown in the step header
}
```

Adding a new action means adding one entry here. No other files need to change — the registry drives the picker UI, the config form, the validation, and the run summary automatically.

The logic (condition block) is a separate category in the registry. During the simulated run, if a condition step fails, the workflow stops. Think of it as a guard: "only continue if X is true."

---

### State

All workflow state lives in a single `useWorkflow` hook — steps, picker open/closed, run status, validation errors. Components just consume it, they hold no logic themselves.

Steps are persisted to `localStorage` on every change. The `status` field (running/success/failed) is stripped before saving since it's purely UI state and doesn't belong in storage.

---

### Validation

Validation is field-level and driven by the registry. Each field can have `required: true` and optionally a `visibleWhen` function. If a field is hidden (e.g. the value input when operator is "is empty"), it's skipped in validation. Errors are shown inline — the field border turns red, and there's a message near the run button explaining what's missing.

Validation only fires when the user clicks "Test Workflow", not on every keystroke. This avoids the annoying experience of seeing errors while you're still typing.

---

### Simulated run

The run is sequential — each step gets a `running` → `success` or `failed` status with a short artificial delay to make the execution feel real. If a condition step fails, remaining steps are never reached and the workflow stops with a clear message.

---

### Tradeoffs

**Linear flow over branching** — keeps the mental model simple. The downside is you can't express "if condition A → do X, else → do Y." For a first version this is fine; branching could be layered in later without changing the core architecture.

**No drag-and-drop** — up/down buttons instead. Drag-and-drop adds complexity (library dependency or custom pointer events) without being critical for the prototype.

**Mocked execution** — no real backend calls. The delay + status update is enough to demonstrate the concept and test the UX flow.
