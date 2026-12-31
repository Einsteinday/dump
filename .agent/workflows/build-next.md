---
description: Read docs/ROADMAP.md, pick the next unchecked task, explain the plan in plain English, wait for "go", implement it, and check it off.
---

# Build Next Task

Follow these steps in order whenever this workflow is invoked:

1. **Read the roadmap**
   - Open `docs/ROADMAP.md` and locate the first unchecked (`- [ ]`) task.
   - If all tasks are complete, inform the user and ask what they would like to plan next.

2. **Check only the relevant docs**
   - Use the file map in `AGENTS.md` to read only the specific `docs/` file(s) needed for this task (for example, `docs/FEATURES.md` to verify v1 scope, `docs/DESIGN_SYSTEM.md` for UI work, or `docs/ARCHITECTURE.md` for structure/storage work).
   - Confirm the task stays strictly within `docs/FEATURES.md` v1 scope and does not add unapproved libraries.

3. **Explain the plan in plain English**
   - Present a clear, jargon-free explanation tailored for a non-expert covering:
     - **What we are building next** (the exact roadmap task and what it does for the user).
     - **How we will do it** (a brief, plain-English walkthrough of the changes and affected files).
     - **Any new dependencies or decisions** (if a new library or tradeoff is needed, call it out explicitly for approval).
     - **How we will test it** (how we will verify the change works).

4. **Wait for `"go"`**
   - Stop here and wait for the user to reply `"go"` (or request edits to the plan).
   - **Do not create or edit any code files until the user explicitly confirms.**

5. **Implement the task**
   - Once the user says `"go"`, build the task using small, focused, testable changes while following `AGENTS.md` and all applicable rules in `.agent/rules/`.

6. **Verify the work**
   - Run the relevant checks (build, lint, tests, or UI verification) and confirm the change works cleanly.

7. **Update project tracking**
   - Check off the completed task (`- [x]`) in `docs/ROADMAP.md`.
   - If any major technical or product choice was made, document it in `docs/DECISIONS.md`.

8. **Report back**
   - Summarize what was built and verified in plain English, and note what is next on the roadmap.
