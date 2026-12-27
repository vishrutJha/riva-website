# Riva website: agent instructions

Riva is a clinical information and appointment-access website for one Hennur, Bengaluru clinic. Its preferred production URL is **https://www.rivaskinclinic.com**.

## Required reading before changing public content, SEO or media

- [Discovery overview](docs/discovery/README.md)
- [One-time foundation and migration backlog](docs/discovery/01-foundation.md)
- [Ongoing search, video and agent-discovery workflow](docs/discovery/02-ongoing-workflow.md)
- [Video metadata and release contract](docs/discovery/03-video-and-release.md)

Use these documents alongside the repository README and existing code/tests. They describe the desired workflow, not authorization to publish. GitHub `main` is connected to a public deployment; do not treat it as a draft/staging branch. Never push unapproved clinical copy, media, visual changes, external submissions or public site changes to main. Follow the latest explicitly approved scope. Keep secret values, patient information and internal credentials out of the repository.

Preserve verified clinical content, existing accessibility, clinic identity, working contact paths and approved assets. Do not invent clinical review, device availability, patient results, prices, session counts, geographic branches or service claims. Do not generate thin duplicate pages for keyword or location variants.

For all public changes, run the relevant tests and production build, inspect the actual output and verify the released site at its canonical URL. A passing build or commit is not proof of successful public publication. Maintain the backlog and record any blockers rather than marking unverified tasks complete.
