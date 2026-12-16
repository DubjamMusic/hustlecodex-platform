# HustleCodex Ω Command Centre — Implementation Specification

## Approved direction
- Scope: HustleCodex plus all ventures.
- Scheduling: UK working days, Monday–Friday baseline. UK nation/region and bank-holiday calendar remain unresolved; do not infer or silently apply holiday dates.
- Automation: fully autonomous with safeguards.
- Source integrity: preserve original workbook values and lineage; unresolved information must be flagged, never fabricated.
- Existing repository: DubjamMusic/hustlecodex-platform. Implement additively on a feature branch; do not change main directly.

## Evidence-based source dataset
The improved workbook contains 9 task records:
| ID | Phase | Task | Type | Start | End | Source duration | Calculated weekdays | Predecessor | Owner | Priority | Status | Progress |
| HCX-001 | Discovery & Validation | Repository Audit | Task | 2026-12-16 | 2026-12-22 | 5 | 5 | — | Platform Team | Critical | Not Started | 0% |
| HCX-002 | Discovery & Validation | Infrastructure Mapping | Task | 2026-12-16 | 2026-12-22 | 5 | 5 | — | Platform Team | Critical | Not Started | 0% |
| HCX-003 | Discovery & Validation | Security Baseline | Task | 2026-12-16 | 2026-12-22 | 5 | 5 | — | Security Team | Critical | Not Started | 0% |
| HCX-004 | Core Foundation | Shared Authentication | Task | 2026-12-23 | 2027-01-05 | 10 | 10 | HCX-001 | Platform Team | Critical | Not Started | 0% |
| HCX-005 | Core Foundation | Project Registry | Task | 2026-12-23 | 2027-01-05 | 10 | 10 | HCX-001 | Platform Team | Critical | Not Started | 0% |
| HCX-006 | Core Foundation | Audit Framework | Task | 2026-12-23 | 2027-01-05 | 10 | 10 | HCX-001 | Security Team | High | Not Started | 0% |
| HCX-007 | Core Foundation | Deployment Framework | Task | 2027-01-06 | 2027-01-12 | 5 | 5 | HCX-004 | DevOps Team | High | Not Started | 0% |
| HCX-008 | Core Foundation | Unified Identity MVP | Milestone | 2027-01-13 | 2027-01-13 | 0 | 0 | HCX-007 | Leadership | Critical | Not Started | 0% |
| HCX-009 | Continuous Improvement | Autonomous Feedback Loop | Programme | 2026-12-16 | 2027-06-02 | 120 | 121 | — | All Teams | Unresolved (source label: Ongoing) | Active | 0% |

The original workbook has one sheet, 9 records and 12 columns. The improved workbook has Dashboard, Tasks, Source Snapshot, Controls, Audit Notes and Data Dictionary. Source snapshot values must remain immutable. HCX IDs are row-derived provisional IDs, not yet approved permanent identifiers.

## Required product
Create a mobile-first, responsive project command centre with:
1. Executive dashboard: task count, progress, critical open tasks, milestones, stale-data indicator, unresolved decisions.
2. Portfolio / venture switcher with HustleCodex as initial project; other ventures are empty project shells, not invented roadmaps.
3. Master task register with filters, search, sort, task detail, owner, status, priority, dates and progress.
4. 24-week Gantt view; weekly bars calculated from dates; UK weekday baseline; show bank-holiday calendar as unconfigured until region and dates approved.
5. Dependency register with predecessor graph, unresolved/unmatched links and cycle detection.
6. Financial tracker as a blank evidence-entry template; do not show forecasts, totals or revenue claims without verified entries.
7. Resource allocation as a blank capacity template; existing team labels may be carried over, but capacity/hours stay unknown.
8. RAID register seeded only from audit-evidenced issues: 120 vs 121 weekdays; Active with 0%; UK holiday region missing; dependency completeness uncertain; provisional IDs; source-of-truth/custodian/cadence missing; no evidenced AI/API integration; no financial baseline.
9. Milestones with source milestone Unified Identity MVP and acceptance criteria unfilled pending owner.
10. AI agent register showing proposed roles only, clearly labelled Proposed / Not connected.
11. Decision log with confirmed scope/calendar/automation and open questions for duration convention, progress semantics, priority semantics, dependencies, custodian, refresh cadence, permanent IDs and holiday region.
12. Opportunity pipeline with hypotheses only; no fabricated demand, pricing or revenue.
13. Settings, audit trail, data dictionary, import/export of XLSX/CSV/JSON, source snapshot preservation and version history.

## Automation and security policy
Autonomous mode is approved, but not unrestricted:
- Automatically allowed: read scoped project data; generate cited summaries; detect anomalies; prepare drafts and proposed microquests.
- Human approval required: committing changes to dates, dependencies, status, priority, owner, or baselines; external sharing; production deployments; financial commitments; access permission changes.
- Prohibited by default: payments/spending, deleting or overwriting source data, exposing credentials/secrets, bypassing approval gates.
- All agent outputs must cite Task IDs/source fields, record confidence, timestamp, model/prompt version, action and outcome.
- Apply least privilege, project-level tenant isolation, Zod/schema validation, immutable source snapshots, append-only audit log, idempotency keys, rollback/version history, rate limits, and secure secret storage.
- Start read-only. Never enable write actions merely because autonomy is selected.

## Known data-quality flags
- All 9 tasks are at 0%; 8 Not Started, 1 Active. HCX-009 is Active at 0%, needs owner clarification.
- Source priority "Ongoing" for HCX-009 is not a priority; preserve source value and leave normalized priority unresolved.
- HCX-009 source duration is 120, weekday calculation is 121 inclusive weekdays before holidays. Do not auto-correct.
- Source predecessor links are task names. Audit asks owners to confirm whether Project Registry and Audit Framework need more predecessors. Do not add links without approval.
- WBS values repeat and are not unique keys.
- No financial, customer, resource-capacity or acceptance-criteria data exists.

## Delivery and acceptance
- Add implementation on feat/omega-command-centre; do not commit to main.
- Include tests for date calculations, UK weekend rules, missing holiday-region state, dependency cycles, status/progress anomalies, permission boundaries, and no-fabrication behavior.
- Build/typecheck/lint/test must pass or blockers must be documented.
- Provide README instructions, environment-variable examples without secrets, sample data clearly labelled as source-derived, and screenshots/preview.
- Do not connect to production database, send external notifications, incur paid usage, or deploy publicly without explicit approval.
