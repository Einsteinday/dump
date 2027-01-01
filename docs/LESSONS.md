# DUMP — Lessons Learned

Only log **real gotchas, mistakes, or "don't do X again" discoveries** (1–2 lines max per item). Skip routine chats.

## Workflow & Process
- **Cross-chat memory lives in GitHub & Drive:** New chats don't see prior chat history or chat-only images—always run `"Wrap up"` to persist docs, mockups, and videos before closing a session.
- **1 roadmap step = 1 chat:** Long marathon chats (especially with images) re-send full history every turn and burn tokens fast.
- **Zero-dependency preference in remote VMs:** `registry.npmjs.org` may be blocked outside Turbo mode (`EAI_AGAIN`), so prefer native Web APIs (IndexedDB, CSS scroll-snap) and run `npm ci && npm run build` locally or when registry access is enabled.

