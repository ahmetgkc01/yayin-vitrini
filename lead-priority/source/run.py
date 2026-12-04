"""Local, review-only batch runner. Output paths are never controlled by the model."""

from __future__ import annotations

import argparse
import csv
import html
import json
import os
from datetime import UTC, datetime
from pathlib import Path

from dotenv import load_dotenv

from agent import (
    OpenAIModel,
    ReplayModel,
    fingerprint,
    load_leads,
    load_policy,
    model_input,
    run_graph,
)

ROOT = Path(__file__).resolve().parent


def spreadsheet_safe(value: object) -> str:
    text = str(value)
    # Prevent spreadsheet formula evaluation, including after leading whitespace.
    if text.lstrip().startswith(("=", "+", "-", "@")) or text.startswith(("\t", "\r", "\n")):
        return "'" + text
    return text


def output_root(path: Path, input_path: Path, policy_path: Path) -> Path:
    destination = path.resolve()
    # Never write outside the demo's output tree, including through existing symlinks.
    allowed = (ROOT / "outputs").resolve()
    if allowed.is_symlink() or ROOT not in allowed.parents:
        raise ValueError("Outputs directory must remain inside the demo project.")
    if destination != allowed and allowed not in destination.parents:
        raise ValueError("Output must be inside this project's outputs directory.")
    for source in (input_path.resolve(), policy_path.resolve()):
        if destination == source or destination in source.parents:
            raise ValueError("Input and policy files cannot be inside the output directory.")
    destination.mkdir(parents=True, exist_ok=False)
    return destination


def report(rows: list[dict], mode: str, policy: dict, summary: dict) -> str:
    escape = lambda value: html.escape(str(value), quote=True)  # noqa: E731
    tr = []
    for row in rows:
        score = row["score"]
        flag = "Check required" if row["needs_review"] else "Ready for review"
        tr.append(
            f'<tr><td class="id">{escape(row["lead_id"])}</td>'
            f"<td><strong>{escape(row['company'])}</strong>"
            f"<small>{escape(row['category'])}</small></td>"
            f'<td><span class="score s{score}">{escape(score) if score else "—"}'
            f"<em>{' / 5' if score else ''}</em></span></td>"
            f"<td>{escape(row['reason'])}</td>"
            f'<td><span class="flag {"warn" if row["needs_review"] else "ok"}">'
            f"{flag}</span><small>{escape(', '.join(row['flags']))}</small></td></tr>"
        )
    badge = "OFFLINE REPLAY · NO LLM CALLS" if mode == "replay" else "LIVE OPENAI API"
    thresholds = policy["thresholds"]
    return (
        """<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'">
<title>Lead Priority | Review queue</title><style>
:root{font-family:Segoe UI,Arial,sans-serif;color:#172f35;background:#f3f6f5}
*{box-sizing:border-box}body{margin:0}main{max-width:1280px;margin:auto;padding:44px 38px}
header{display:flex;justify-content:space-between;align-items:center;gap:24px}
.brand{font-weight:800;letter-spacing:-1px;font-size:25px}.brand b{color:#16806d}
.badge{border:1px solid #b2c9c0;border-radius:30px;padding:10px 15px;font-size:11px;
letter-spacing:1px;font-weight:700;background:white}h1{font-size:43px;letter-spacing:-1.8px;
margin:46px 0 10px;line-height:1.1}.intro{color:#5e7174;font-size:16px;margin-bottom:26px}
.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin:28px 0}
.metric{background:white;border:1px solid #dee7e3;border-radius:12px;padding:20px}
.metric strong{display:block;font-size:34px;margin-bottom:6px}
.metric span{font-size:13px;color:#627577}
.notice{padding:15px 18px;border-left:4px solid #198975;background:#e6f2ed;line-height:1.6;
font-size:13px;margin:24px 0}.table{overflow:auto;background:white;border-radius:12px;
border:1px solid #dee7e3}table{border-collapse:collapse;width:100%;font-size:13px}
th{text-align:left;background:#edf2f0;color:#536c6d;font-size:10px;letter-spacing:1px;
padding:16px;text-transform:uppercase}td{padding:17px 16px;border-top:1px solid #edf1ef;
vertical-align:top;line-height:1.5}td:nth-child(4){max-width:365px}small{display:block;
color:#718386;font-size:11px;margin-top:4px}.id{color:#859593;font-family:monospace}
.score{font-weight:800;font-size:23px;white-space:nowrap;color:#677c7c}.score em{font-size:11px;
font-style:normal;font-weight:400}.s5{color:#117960}.s4{color:#338a76}.s3{color:#ab782c}
.flag{display:inline-block;padding:4px 9px;border-radius:25px;font-size:10px;white-space:nowrap;
font-weight:600}.ok{background:#e6f3ec;color:#287356}.warn{background:#fff0d6;color:#99671b}
footer{display:flex;justify-content:space-between;gap:20px;color:#6d8180;font-size:11px;
margin-top:24px;line-height:1.7}
.flow{font-family:monospace;color:#3a6961;margin:22px 0;font-size:12px}
@media(max-width:700px){main{padding:24px 16px}h1{font-size:33px}.metrics{grid-template-columns:
repeat(2,1fr)}header,footer{display:block}.badge{display:inline-block;margin-top:15px}}
</style></head><body><main><header><div class="brand">lead<b>priority</b> / agent demo</div>
<div class="badge">BADGE</div></header><h1>A clearer first pass.<br>A human makes the call.</h1>
<p class="intro">Classified leads, consistent scores, and a reason for every decision.</p>
<section class="metrics">METRICS</section>
<div class="notice"><strong>Review only.</strong> No CRM updates, emails, or external actions.
All records await human review. Extra checks highlight incomplete or instruction-like input.</div>
<div class="flow">CSV → LangGraph → policy tool → assessment tool → validated CSV + audit log</div>
<section class="table"><table><thead><tr><th>ID</th><th>Company / type</th><th>Priority</th>
<th>Why this score?</th><th>Review status</th></tr></thead><tbody>ROWS</tbody></table></section>
<footer><div>Synthetic portfolio data · Example rubric, not client criteria.<br>RUBRIC</div>
<div>Policy POLICY · MODE<br>Model cannot choose output paths or change scores.</div></footer>
</main></body></html>""".replace("BADGE", badge)
        .replace(
            "METRICS",
            "".join(
                f'<div class="metric"><strong>{value}</strong><span>{label}</span></div>'
                for value, label in [
                    (len(rows), "Leads processed"),
                    (sum(row["score"] in (4, 5) for row in rows), "High priority · score 4–5"),
                    (sum(row["needs_review"] for row in rows), "Additional checks"),
                    (0, "External actions"),
                ]
            ),
        )
        .replace(
            "RUBRIC",
            escape(
                f"Buyer criteria: {thresholds['employees_min']}+ employees, "
                f"${thresholds['budget_usd_min']:g}+ budget, "
                f"≤{thresholds['timeline_days_max']} days. "
                "0/1/2/3 matches → 2/3/4/5; incomplete buyers capped at 3."
            ),
        )
        .replace("POLICY", escape(policy["version"]))
        .replace("MODE", escape(summary["model"]))
        .replace("ROWS", "".join(tr))
    )


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--mode", choices=["replay", "openai"], default="replay")
    parser.add_argument("--input", type=Path, default=ROOT / "samples/leads.csv")
    parser.add_argument("--policy", type=Path, default=ROOT / "policy.json")
    parser.add_argument("--output", type=Path)
    parser.add_argument(
        "--env-file", type=Path, help="Explicit secrets file; never auto-discovered."
    )
    parser.add_argument("--model", default=None)
    args = parser.parse_args()
    # Prevent optional LangSmith tracing from exporting lead content through graph callbacks.
    for key in ("LANGCHAIN_TRACING", "LANGCHAIN_TRACING_V2", "LANGSMITH_TRACING"):
        os.environ[key] = "false"
    if args.env_file:
        load_dotenv(args.env_file, override=False)
    # Repeat after dotenv, since tracing switches can also be present in an env file.
    for key in ("LANGCHAIN_TRACING", "LANGCHAIN_TRACING_V2", "LANGSMITH_TRACING"):
        os.environ[key] = "false"
    if args.mode == "openai" and not os.getenv("OPENAI_API_KEY"):
        parser.error("OpenAI mode requires OPENAI_API_KEY. Use replay for an offline demo.")
    try:
        leads, policy = load_leads(args.input), load_policy(args.policy)
        replay = json.loads((ROOT / "samples/replay.json").read_text())
        if args.mode == "replay" and any(lead.lead_id not in replay for lead in leads):
            raise ValueError("Replay supports bundled sample IDs; use openai for new leads.")
        if args.mode == "replay":
            bundled = load_leads(ROOT / "samples/leads.csv")
            if fingerprint([x.model_dump() for x in leads]) != fingerprint(
                [x.model_dump() for x in bundled]
            ):
                raise ValueError("Replay requires the unchanged bundled sample.")
        stamp = datetime.now(UTC).strftime("%Y%m%dT%H%M%S%fZ")
        destination = output_root(
            args.output or ROOT / "outputs" / f"{args.mode}-{stamp}", args.input, args.policy
        )
    except (ValueError, OSError):
        parser.error("Invalid input, policy, or output path. See README for schema and path rules.")
    model_name = args.model or os.getenv("OPENAI_MODEL", "gpt-4.1-mini")
    live_model = OpenAIModel(model_name) if args.mode == "openai" else None
    print(
        f"LEAD PRIORITY | {args.mode.upper()} | {len(leads)} synthetic sample leads"
        if args.input.resolve() == (ROOT / "samples/leads.csv").resolve()
        else f"LEAD PRIORITY | {args.mode.upper()} | {len(leads)} leads"
    )
    if args.mode == "replay":
        print("Scripted offline replay: real LangGraph and tools; no LLM calls.")
    print("Review-only mode. External actions: 0.\n")
    rows, audits = [], []
    for lead in leads:
        model = live_model or ReplayModel(replay[lead.lead_id])
        state = run_graph(lead, policy, model)
        decision = state["decision"] or {
            "lead_id": lead.lead_id,
            "category": "unknown",
            "score": None,
            "reason": "Automatic assessment failed; manual review required.",
            "needs_review": True,
            "flags": [state["error_code"]],
            "status": "manual_review_required",
        }
        rows.append({**decision, "company": lead.company, "contact_email": lead.contact_email})
        audits.append(
            {
                "at": datetime.now(UTC).isoformat(),
                "lead_id": lead.lead_id,
                "input_sha256": fingerprint(lead.model_dump()),
                "model_input_fields": sorted(model_input(lead)),
                "policy_sha256": fingerprint(policy),
                "mode": args.mode,
                "model": model_name if live_model else "scripted-replay-no-llm",
                "tool_events": state["events"],
                "model_calls": state["calls"],
                "tool_calls": state["tool_calls"],
                "error_code": state["error_code"],
                **{key: decision[key] for key in ("category", "score", "flags", "status")},
            }
        )
        print(
            f"{lead.lead_id}  {decision['category']:<8}  "
            f"{str(decision['score'] or '—'):>1}/5  {decision['reason']}"
        )
    # Stable tie-break, independent of the input file's order.
    rows.sort(key=lambda row: (-(row["score"] or 0), row["lead_id"]))
    fields = [
        "lead_id",
        "company",
        "contact_email",
        "category",
        "score",
        "reason",
        "needs_review",
        "flags",
        "status",
    ]
    with (destination / "ranked_leads.csv").open("x", newline="", encoding="utf-8-sig") as stream:
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        for row in rows:
            writer.writerow(
                {
                    key: spreadsheet_safe(
                        ";".join(value)
                        if isinstance(value, list)
                        else ""
                        if value is None
                        else value
                    )
                    for key, value in row.items()
                }
            )
    (destination / "audit.jsonl").write_text(
        "\n".join(json.dumps(event) for event in audits) + "\n", encoding="utf-8"
    )
    summary = {
        "mode": args.mode,
        "model": model_name if live_model else "scripted-replay-no-llm",
        "leads": len(leads),
        "errors": sum(bool(a["error_code"]) for a in audits),
        "external_actions": 0,
        "all_results_require_human_review": True,
        "policy_sha256": fingerprint(policy),
    }
    (destination / "summary.json").write_text(json.dumps(summary, indent=2), encoding="utf-8")
    (destination / "review.html").write_text(
        report(rows, args.mode, policy, summary), encoding="utf-8"
    )
    print(f"\nSaved CSV, audit, summary, and review.html to {destination.relative_to(ROOT)}")
    print(f"Assessment errors: {summary['errors']} | All leads await human review.")
    return 2 if summary["errors"] else 0


if __name__ == "__main__":
    raise SystemExit(main())
