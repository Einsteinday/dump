---
description: End-of-chat handoff—sync decisions, roadmap, docs, and approved mockups, then commit and push to GitHub so the next chat has full context.
---

# Wrap Up (End-of-Chat Handoff)

Run this workflow whenever the user says **"Wrap up"** (or asks to sync/handoff at the end of a session). Because new conversations do not inherit previous chat history, everything that matters must be persisted in the repo or Google Drive.

1. **Review the session**
   - Identify every decision made, task completed, doc/design adjustment agreed upon, and any mockup or visual asset approved during this chat.

2. **Log decisions in `docs/DECISIONS.md`**
   - Append any new product, design, or technical choice using the next sequential `DEC-XXX` number (`Date`, `Decision`, `Why`).
   - Skip if no new decisions were made.

3. **Update `docs/ROADMAP.md` and affected docs**
   - Check off (`- [x]`) any completed tasks in `docs/ROADMAP.md`.
   - Update `docs/DESIGN_SYSTEM.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, or `docs/PHILOSOPHY.md` if any spec changed during the chat.

4. **Persist approved mockups and assets**
   - Save any approved mockup images generated or shared in this chat into `docs/mockups/` in the repo (using clear lowercase names, e.g., `soul-threshold-v1.png`, `room-dark-v1.png`).
   - For large video/media files (like Soul Threshold clips), save them in the connected `DUMP App/` Google Drive folder rather than bloating git.

5. **Commit and push to GitHub**
   - Check `git status` and review changes to make sure no temporary files or secrets are included.
   - Stage, commit with a clear, concise message, and push to `origin` so the next chat clones the latest state automatically.
   - If there are no changes to commit, state that clearly.

6. **Deliver a brief handoff summary**
   - Summarize in a few bullet points:
     - What was updated and saved
     - Commit / push status
     - The exact next step to pick up in the next chat
