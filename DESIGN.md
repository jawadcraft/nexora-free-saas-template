# NEXORA page system — features, solutions and module details

This document records the design direction for the 12 marketing pages rebuilt in December 2026. It complements the global editorial identity: warm paper, ink-led hierarchy, Manrope display type, Inter UI type and restrained product colour.

## The direction

**A working record, read at different altitudes.** The pages are not blog articles and not a grid of identical feature cards. Each page is a product surface with its own composition: a hero that shows the interface, one or more working demonstrations, and sections that answer the questions a buyer would ask before opening the demo.

The design language is deliberately editorial but product-led:

- Large display headlines, tight tracking, short lines.
- Real UI mockups and small interactive demos rather than decorative illustrations.
- Numbered chapters, annotations, evidence tables and specimens.
- Warm neutral surfaces with one page accent used for focus, state and identity.
- The same four-part rhythm underneath: **context → demonstration → proof → next step**.

## Page compositions

| Page | Hero | Signature section | Supporting sections |
| --- | --- | --- | --- |
| Project command | Split, command mockup | Annotated project record | Grid/list lens, handover timeline, three questions |
| Task orchestration | Full-width stage | List / board / calendar switcher | Task specimen, workload, daily loop |
| Customer context | Reversed split, ledger mockup | Lifecycle stepper | Directory record, handoff note, evidence table |
| Analytics | Dark band | Question lab | Record-to-decision trace, exportable report, principles |
| Workspace control | Split, console mockup | Role permission matrix | Settings index, seat lifecycle, billing |
| Files | Split, archive mockup | Searchable file library + inspector | Storage map, boundary cards, linked work |
| Product teams | Split, sprint wall | Interactive week rhythm | Signal-to-ship path, design/engineering split, rituals |
| Customer success | Reversed split, health mockup | Handoff chain | Account switcher, capacity check, Monday queue |
| Agencies | Full-width stage | Filterable client portfolio | Three studio rooms, margin levers, client handoff |
| Operations | Dark band | Working runbook checklist | Cadence columns, two-lens split, platform health |

Each feature detail page uses a different combination of these patterns. No two pages share the same hero variant, signature component and section order.

## Index pages

- **`/features`** is a workspace catalog: an index register in the hero, an asymmetric six-panel mosaic with real interface previews, a dark "connective tissue" diagram and a numbered foundation list.
- **`/solutions`** is a lens dossier: a dark hero with four role entries, four alternating lens spreads with evidence overlays, a capability-by-lens comparison table and a shared-premise band.

The two indexes intentionally do **not** use the same composition. Features uses a register + mosaic; solutions uses a rail + alternating spreads + table.

## Tokens and interaction

- Accent per page: olive, ochre, brass, slate blue, sage, rust, indigo, teal, amber, green.
- Accent is expressed through CSS custom properties (`--md-accent`, `--panel-accent`) and never hard-coded per component.
- Body copy is 13–17px with 1.55–1.7 line height; display type uses `clamp()`.
- Interactive controls use native buttons, `aria-pressed`, grouped labels and visible focus.
- Reduced motion removes non-essential transitions.
- Layout breakpoints: 1100, 900, 700 and 460px. Verified with no horizontal overflow at 360, 390, 768, 1024 and 1440px.

## Fixed details

- `.catalog-slide-arrow` is a 28px grid with `place-items: center`; icon auto-margins are scoped to direct children of the card footer, so the arrow stays centered.
- Muted and faint text tokens were darkened for stronger contrast while keeping the warm editorial hierarchy.
- The logo link no longer overrides its visible accessible name.
- Short aliases for all ten modules redirect to the canonical feature/solution routes.
