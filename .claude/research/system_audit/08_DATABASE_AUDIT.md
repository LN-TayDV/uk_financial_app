# 08 — Database Audit

**Status: RESEARCH — NO CODE CHANGED.** Full detail already in `01_SYSTEM_ARCHITECTURE_CURRENT.md`
§3 — this document restates the database-specific conclusions per the directive's file list,
without re-deriving.

## There is no business-data relational database in this application

`DATABASES` is configured (sqlite by default) but the only entity that actually uses it is stock
`django.contrib.auth.models.User` (login only). Zero first-party Django migrations exist. No
`Entity → Table → Column → PK → FK → Constraints → CRUD` chain the directive's §5 asks about exists
for any business concept — there are no tables to audit.

## What plays the role of "database" instead, per entity

See `01` §3's tier table (JSON-file singleton / in-process overlay / in-memory repository / static
constant) and `02_DOMAIN_ENTITY_REGISTRY.md`'s per-entity mapping. Repeating only the two facts
`08`'s own checklist asks for that aren't in `01`:

- **"Does a UI field have a corresponding DB field?"** — for the JSON-file-singleton tier
  (SbizStore, InsightService, EconometricsRunStore), yes, cleanly (these are typed Python
  dataclass/dict shapes with a 1:1 FE `*Body` schema, confirmed for SBIZ this session). For the
  overlay tier (fixtures.py) and in-memory-repo tier (ffr), also yes at the shape level, but "DB
  field" is misleading terminology — there is no field, just a dict key in a process-lifetime
  object.
- **"Orphan data / duplicate source / hardcoded instead of DB read?"** — covered exhaustively in
  `05_SOURCE_OF_TRUTH.md` and `17_FAKE_DATA_FORENSICS.md`; not repeated here.

## Consequence for the directive's Phase 5 checklist

Every question in the directive's §5 ("UI field ↔ DB field", "orphan data", "duplicate source",
"hardcoded instead of DB", "calculated value stored at wrong layer") presupposes a database exists
to check against. For ~90% of this app's screens, the honest answer is **N/A — there is no database
tier for this screen's data at all**, not "the mapping is broken." This distinction matters for
`22_IMPLEMENTATION_PLAN.md`: most of this app's remediation work is "add a persistence tier that
doesn't exist yet," following the `SbizStore` precedent, not "fix a broken mapping to an existing
one."
