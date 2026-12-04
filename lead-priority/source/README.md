# Lead Priority Agent

A small, review-only lead triage demo built with **Python, LangGraph, OpenAI tool
calling, and Pydantic**. It categorizes leads, computes a 1–5 priority score with
a one-line explanation, and exports a ranked CSV, HTML review report, and audit log.

**This is a synthetic portfolio demo, not a client deployment.** The included
recording and example results use a scripted offline replay. The replay executes
the real LangGraph and tool handlers but does **not** call an LLM or demonstrate
LLM classification accuracy. Live OpenAI mode is implemented separately and
requires your own API key. It has not been verified against the live API here.

## Quick start

Requires Python 3.11+ and [uv](https://docs.astral.sh/uv/).

```powershell
uv sync --locked
uv run python run.py --mode replay
uv run pytest -q
uv run ruff check .
```

Each run prints a new `outputs/replay-<timestamp>/` directory. Open `review.html`
in a browser or `ranked_leads.csv` in a spreadsheet. No server is needed.
The committed `examples/` folder contains reproducible synthetic example outputs.

### Live OpenAI mode

```powershell
Copy-Item .env.example .env
# Edit .env locally to set your own API key. Never commit it.
uv run python run.py --mode openai --env-file .env
```

Optional: `--model <tool-capable-model>` or `OPENAI_MODEL`. The example defaults
to `gpt-4.1-mini`; choose a model available to your account. A normal batch uses
two model requests per lead; hard cap three, timeout 30 seconds per request,
800 output tokens per request, and SDK retries disabled. API usage is billable.

Custom CSV: `uv run python run.py --mode openai --env-file .env --input leads.csv`.
Do not use replay mode to evaluate new leads: it accepts only the unchanged sample.
Environment files are loaded only when explicitly supplied. Parent project
credentials are never automatically loaded.

## Input and rubric

The exact columns are:

```text
lead_id,company,contact_email,employees,budget_usd,timeline_days,interest,notes
```

IDs must be unique and contain 1–64 letters, digits, underscores, or hyphens.
Blank numeric fields mean unknown, not zero. Invalid rows, duplicate columns/IDs,
nonfinite numbers, batches above 200 leads, or inputs above 2 MB are rejected
before API calls. The sample's numeric fields are assumed to be supplied facts;
the demo does not verify self-reported budget or team size.

`policy.json` holds **illustrative** categories and scoring rules:

| Type | Rule |
|---|---|
| Buyer | Explicit purchase, trial, pricing, or demo enquiry |
| Partner | Reseller, referral, integration, or partnership enquiry |
| Other | Unrelated enquiry, job application, or unsolicited promotion |
| Unknown | Insufficient evidence; requires manual classification |

For buyers, the three criteria are: at least 20 employees, at least $2,000 budget,
and a timeline of at most 30 days. Meeting 0/1/2/3 criteria gives 2/3/4/5 points.
Incomplete buyers are capped at 3 and flagged. Partners and other enquiries score
1 in this **buyer** queue; unknown enquiries receive a provisional 2 and a flag.
An agency asking to buy is still a buyer; categories describe enquiry intent.
Equal scores are sorted by lead ID. Missing/failed assessments have no score and
go to manual review at the bottom of the file. They do not silently receive 1.

Adapt the rubric to the client's categories and examples before real use. New
category names require corresponding changes to the schema and tool enum.

## LangGraph and actual tool calling

```mermaid
flowchart LR
    A[Validated CSV row] --> B[Model node]
    B --> C[Allowlisted tool handler]
    C -->|get_scoring_policy| B
    C -->|submit_assessment| D[Validated decision]
    B -->|Provider failure| E[Manual review]
    C -->|Invalid call or budget exhausted| E
    D --> F[Local CSV / HTML / audit export]
    E --> F
```

The live model uses the OpenAI Responses API to issue `function_call` items.
The LangGraph tool node executes the calls and supplies `function_call_output`.
There are only two tools:

1. `get_scoring_policy()` reads the fixed, validated rubric.
2. `submit_assessment(category, evidence)` validates the category and a verbatim
   quote from the current lead; server code calculates the score and reason.

The model cannot supply its own numeric score. Reading the policy before
submitting is enforced in code. Unknown tools, extra arguments, multiple tool
calls in one response, fabricated quotes, and endless loops fail closed.
The graph stops when a valid decision is accepted; final prose is unnecessary.

## Safeguards and confidentiality

- **No action integrations:** no email, CRM, browser, HTTP, shell, or general file
  tools. An instruction inside a lead cannot grant these capabilities.
- **Constrained writes:** trusted runner code writes only to a fresh folder under
  this project's `outputs/`. Existing runs and the input are not overwritten;
  resolved paths are checked. The model never selects a path.
- **Human review:** every result awaits review. Extra flags identify missing
  qualification data, unclear categories, and heuristic instruction-like text.
- **Independent scoring:** numeric scores follow the policy, not model-written
  instructions. Input schemas and exact quote validation reject invalid outputs.
- **Data minimization:** company and contact-email columns are omitted from model
  input. Free-text interest/notes may still contain personal data; redact or remove
  it before processing real leads. This is not automatic anonymization.
- **Audit:** `audit.jsonl` stores lead IDs, input and policy hashes, names of fields
  processed, model/mode, tool outcomes, score, category, flags, and timestamps.
  It excludes raw lead text, emails, credentials, evidence quotes, prompts, and raw
  provider exception messages. Lead IDs and hashes still need access protection.
- **Local outputs:** CSV includes company/email for authorized human review; the
  HTML report omits email. Protect outputs with appropriate OS permissions and
  agree retention/deletion rules with the client. No encryption-at-rest feature
  or production access-control service is claimed.
- **Provider boundary:** live mode sends minimized data to OpenAI with `store=False`.
  This is not a zero-retention guarantee; agree provider use and account data
  controls before processing client data. LangSmith tracing switches are disabled
  by the runner so an environment toggle does not export graph payloads.
- **Safe rendering:** spreadsheet formula prefixes are escaped and HTML values
  are escaped; the report has no scripts or external assets.

Prompt-injection detection is heuristic, not a security proof. A valid quote
proves presence, not that the chosen category is semantically correct. Human
review and a labeled evaluation set are still necessary. The offline attack
example demonstrates code-enforced score/capability boundaries, not live model
resistance to every adversarial input.

## Demonstration

- `examples/review.html`: shareable, offline review report using synthetic leads.
- `examples/ranked_leads.csv`: ranked spreadsheet output.
- `examples/audit.jsonl` and `examples/summary.json`: synthetic run evidence.
- `examples/demo.gif`: terminal-output replay generated from a real offline run.
- `examples/review-walkthrough.webm`: silent browser recording of the offline report.
- `examples/review-preview.png`: full-page report screenshot.
- `docs/demo-script.txt`: a short narration for a screen recording.

Regenerate the animated replay with `uv run python record_demo.py`. This runs the
CLI and converts its captured output into GIF frames; it is labeled offline and
is not a screen recording or a live API demonstration. For the final client
delivery, record an actual screen walkthrough with their approved sample leads
and chosen API configuration. Never show an API key or an environment file.
The included WebM is an actual browser recording of the generated HTML report,
not a recording of live API calls. It has no narration; the script supplies one.

## Version two recommendations

1. Build a client-labeled evaluation set and measure category agreement and score
   agreement before changing the rubric or model.
2. Add approved redaction, output access controls, and automatic retention cleanup.
3. Add resumable batches and deduplication by source ID to avoid repeat API costs.
4. Add read-only ingestion or a review spreadsheet integration only after agreeing
   permissions; keep outreach and CRM mutations outside the agent's authority.

## Implementation references

- [LangGraph quickstart](https://docs.langchain.com/oss/python/langgraph/quickstart)
- [OpenAI function calling](https://developers.openai.com/api/docs/guides/function-calling)

To publish independently, copy this directory without `.venv/`, `.env`, or
`outputs/` into a new Git repository. `uv.lock` pins the tested dependency set.
