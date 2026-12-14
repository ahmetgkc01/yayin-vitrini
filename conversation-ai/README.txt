Threadline — conversational workflow prototype

Built for a conversational AI development brief. All organizations, policies and contact records are synthetic.

Open index.html through a static HTTP server. No installation, API key or paid service is required. Files: index.html, style.css, app.js.

Working interactions: workspace-scoped browser history; explicit name/contact preference memory; local keyword-based document matching and source labels; unsupported-question fallback; simulated CRM upsert; explicit demo booking confirmation; repeated booking protection; fixed webhook replay with duplicate suppression; rule-based conversation insights; workspace JSON export; four executable local checks.

This is a frontend prototype, not a production AI deployment. No live LLM, vector retrieval, authentication, CRM, messaging or calendar service is connected. Browser storage and a workspace dropdown do not provide secure tenant isolation. The demo's checks are not LLM evaluation metrics. No messages or bookings are sent externally.

Production discovery should test real provider credentials and API limitations before estimating fixed-price milestones. Backend authentication, authorization, persistent tenant data, webhook signature checks, durable queues, idempotency, reconciliation, monitoring and agreed AI evaluations are required for the real application.

Use synthetic data only. Reset clears the selected workspace. Export downloads only the selected workspace. Closing or clearing browser storage can remove all local history.
