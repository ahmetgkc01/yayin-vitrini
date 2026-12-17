# Relay support demo

Public demo: https://ahmetgkc01.github.io/yayin-vitrini/support-agent/

Open `index.html` directly or serve it with any static HTTP server. No dependencies,
API keys or build step. English is the initial language; Turkish is selectable.
The offline download is a self-contained copy of the page.

## What works

- Five sample conversations and free text, with conservative keyword routing.
- Three fictional policies, exact excerpts and clickable source references.
- Separate sentiment, intent and answer/human-review decisions.
- Human requests, frustration, unsupported prices and sensitive requests route to review.
- Validated sample contact form and consent; session-only enquiry records.
- Simulated capture / Sheets / notification steps, outage and manual retry.
- Duplicate prevention for identical contact/transcript submissions.
- CSV export, including pending status and spreadsheet formula escaping.

## Boundaries

This is an interaction demo, not an LLM, semantic RAG implementation, real sentiment
classifier or connected automation. Keyword routing can miss language variations,
negation and sarcasm. No actual helpdesk, human handover, Google Sheets write or
notification occurs. Page reload loses records; sample data only. No analytics or
external requests are included.

## Proposed connected implementation

1. Python endpoint validates messages and contact consent, retrieves approved
   document chunks, calls an LLM with a constrained output schema and checks citations.
2. A durable database stores enquiries, source versions, corrections and outbox jobs.
3. An authenticated n8n webhook receives an enquiry ID, contact, transcript and
   routing reason. Upsert into Sheets by enquiry ID, then notify the owner.
4. Retry transient failures with backoff. Record terminal failures, expose an honest
   customer-facing status and alert an operator. Never claim successful delivery on
   a failed write. Outbox ID prevents duplicate notification on retry.
5. Test real sample questions, missing/conflicting sources, explicit handover,
   frustration, prompt injection, privacy boundaries and dependency outages.

Actual connections require the owner's accounts and a specified notification /
human-support channel. Never place API credentials in this static page.
