---
description: End-of-chat handoff—sync decisions, roadmap, docs, and approved mockups, then commit and push to GitHub so the next chat has full context.
---

# Wrap Up (End-of-Chat Handoff)

Run this workflow whenever the user says **"Wrap up"** (or asks to sync/handoff at the end of a session). Because new conversations do not inherit previous chat history, everything that matters must be persisted in the repo or Google Drive.

1. **Review the session**
   - Identify every decision made, task completed, doc/design adjustment agreed upon, and any mockup or visual asset approved during this chat.

2. **Log decisions & lessons**
   - Append any new product, design, or technical choice to `docs/DECISIONS.md` using the next sequential `DEC-XXX` number (`Date`, `Decision`, `Why`).
   - If a non-obvious gotcha, mistake, or reusable lesson came up, add a 1–2 line bullet to `docs/LESSONS.md` (skip if routine).

3. **Update `docs/ROADMAP.md` and affected docs**
   - Check off (`- [x]`) any completed tasks in `docs/ROADMAP.md`.
   - Update `docs/DESIGN_SYSTEM.md`, `docs/FEATURES.md`, `docs/ARCHITECTURE.md`, or `docs/PHILOSOPHY.md` if any spec changed during the chat.

4. **Persist generated mockups and video files**
   - Upload any generated or approved **mockup images** and **video files** from this chat to the connected **`DUMP App/`** Google Drive folder under clean revision folders (e.g., `DUMP App/Mockups/rev-01/`, `DUMP App/Videos/rev-01/`). Always check existing folders in `DUMP App/` first and create the next sequential revision folder (`rev-02`, `rev-03`, etc.) rather than overwriting older revisions.
   - For lightweight **approved** mockup images that future coding chats need to reference quickly, also save a copy in `docs/mockups/` in the repo (never commit large video files to git).

5. **Commit and push to GitHub**
   - Check `git status` and review changes to make sure no temporary files or secrets are included.
   - Stage, commit with a clear, concise message, and push to `origin` so the next chat clones the latest state automatically.
   - If there are no changes to commit, state that clearly.

6. **Deliver a brief handoff summary**
   - Summarize in a few bullet points:
     - What was updated and saved
     - Commit / push status
     - The exact next step to pick up in the next chat
