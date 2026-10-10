# Oaken Path implementation rules

Follow docs/WORKFLOW.md and docs/RECOVERY.md. Canonical source/deployment is outputs/ in this project; the Design Studio folder is a handoff folder. Preserve native Profile 1 saves, runtime dependencies, Sunshine/Moonlight and unrelated desktop windows.

Every implementation pass must finish with applicable tests, updated authoritative documentation, reviewed intended changes, a descriptive Git commit, a push to the existing private remote when available, and verified remote/local commit equality. Report blockers and remaining uncommitted changes honestly. Never commit runtime saves, credentials, personal files, caches or machine configuration. Never create a public repository, duplicate remote, force-push or overwrite another session's work.

Use disposable fixtures for tests. Do not reset live progress or claim unavailable hardware/UI checks passed. A Git checkpoint does not back up runtime saves or deployment settings; preserve and verify those separately. Do not claim synchronization with an unavailable Design Bible.

Read docs/OAKEN-PATH-DESIGN-BIBLE.md for design intent and docs/NEXT-PASS-CONTRACTS.md for the bounded proposal. Distinguish proposed/future scope from independently verified implementation. The Design Studio folder is a companion, not another source repository. Do not treat this maintenance proposal as permission to begin gameplay development.
