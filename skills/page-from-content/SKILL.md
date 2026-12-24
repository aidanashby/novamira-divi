---
name: page-from-content
description: Use when the user supplies content for a Divi 5 page (a page spec, document, notes, structured data or pasted copy) and asks for a page built from it through the Divi MCP. Writes a page spec, sorts gaps into blocking and editorial, hands the build to Divi's own skills, then checks every content item and reports. Do not use when no visual direction is set for the site (use design-showcase first), or to research or write new content.
---

# Page from content

The Divi MCP and Divi's own skills do the building. Start with `divi-start-here`. This skill decides what goes on the page and checks that it all arrived; it does not say how to build anything.

Before the first write, follow the site's `CLAUDE.md` if the project folder has one: confirm the site, stop on production, drafts only. If the folder has a `site-design.md`, follow it. If no visual direction is set (no `site-design.md`, no approved mockup or design file), use `design-showcase` first.

## Rules

- Invent nothing. If the source does not say it, the page does not say it. That includes what you know in general about a platform, funder or scheme (how a match-funding site works, deadlines, tax rules).
- Never drop source content silently. If something does not fit, say what and why in the report.
- Reordering is allowed. Rewording facts is not.

## 1. Page spec

Write a short spec from what the user gave you. If they supplied one, check it against this list.

- Purpose, in one sentence.
- Audience, and what they arrive wanting.
- Main message, the one main action, and any secondary actions.
- Content inventory: every section, fact, figure, name, date, link, image and form in the source, in source order.
- Calls to action with their link targets.
- Page title, slug and meta description, if supplied.
- Constraints: rules from `site-design.md`, words to use or avoid, accessibility needs.

## 2. Gaps

- **Blocking:** a missing fact the page cannot work without (a date, price, address, link target, eligibility rule), or two sources that contradict each other. Do not guess. Put a visible placeholder in the page, such as `[placeholder: opening hours]`, and list it in the report. If the page would mislead without the fact, ask one question before building.
- **Editorial:** headings, ordering, short link labels, splitting a long paragraph, button wording the source implies. Decide these yourself and list them in the report.

## 3. Structure

1. Order sections by what the reader needs first, ending at the main action.
2. Choose each section's pattern from what its content is: steps, comparable options, a single strong message, questions, people, sourced figures.
3. Reuse patterns approved in `site-design.md` and on the showcase draft. Say so if you add one it did not show.
4. One `h1` (the page heading). Section headings `h2`, sub-headings `h3`, in order without skipping levels.

## 4. Build

Hand the spec to `divi-plan-from-brief`, then build with `divi-page-building`. Create the page as a draft, always passing the status. Use the site's existing presets, colours and variables; propose new ones in the report rather than saving them (`divi-module-presets`). For loops, dates, forms and caching, read `divi5-field-notes`.

## 5. Check

1. Run `divi-quality-gate`.
2. Open the preview in a browser at 1280, 768 and 375 pixels wide, after a reload. Use `divi-browser-verify` if the browser is available to it.
3. Check that:
   - every inventory item appears on the page;
   - every link works or is listed as a placeholder;
   - every image has meaningful alt text;
   - the heading outline has one `h1` and no skipped levels;
   - text contrast is at least 4.5:1 (3:1 for large text), measured from computed styles;
   - every link, button and form control can be reached and used by keyboard;
   - link and button text makes sense out of context (no bare "Read more").

## 6. Report

- Page ID, title, status (draft) and preview link.
- Sources used.
- Blocking gaps and contradictions, each with where its placeholder sits.
- Editorial decisions.
- Presets, colours and variables used, and any you propose.
- Content left out, and why.
- Checks run and passed, checks not run, and what only the user can check (facts, final copy, publishing).
