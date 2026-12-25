# Assessment Studio

Public demo: https://ahmetgkc01.github.io/yayin-vitrini/assessment-reports/

Browser-only example with weighted scoring, versioned report snapshots, PDF files, comparison, local knowledge moderation and date-based entitlement calculations. All data remains in browser storage. No backend, live AI, payment processing, authentication or email service is connected.

## Walkthrough

1. Answer the six questions and save a report.
2. Open Rules & moderation, change the weights to a total of 100 and save a new version.
3. Save another assessment. Compare reports and inspect the original version.
4. Download a PDF. `sample-report.pdf` is a real output from the same writer, validated using pypdf.
5. Submit a fictional recommendation. Pending drafts are excluded from reports until approved. Existing snapshots keep their prior source.
6. In Access example, compare dates before and after six months and twelve months.
7. In Access example, try a simulated confirmed payment and replay it. The same event or a second event for an already fulfilled order cannot grant extra credits. An unverified example event is rejected. This is local illustrative logic, not a provider sandbox or a real signature check.

## Boundaries

Scoring is illustrative, not a validated diagnostic. Recommendations are deterministic sample content, not AI analysis. The moderation interface has no production permissions. Basic email/phone masking is not a complete anonymization system. Credits shown on the access tab are calculated examples and do not restrict demo access. PDF uses basic Latin text and transliterates unsupported characters. History survives page reload only when browser storage is available.

## Verification

Verified weighted score 57.5 for section scores 100, 50, 0 at weights 40/35/25; 75 at 60/30/10. Invalid weight sums rejected. Original report unchanged after rule and knowledge changes. Pending contributions excluded; approved ones used in subsequent reports. Six-month unlock, twelve-month expiry, English first load and TR/ENG switches checked. Real PDF parsed in strict mode. Desktop/mobile public screenshots checked before delivery.
