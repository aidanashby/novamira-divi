# 00. Status and roadmap

Planning, progress tracking and next steps for the project. The README describes the project; this file says where it stands. Test evidence is in docs/09, every site write in docs/08.

## Direction (decided 24 December 2026)

Elegant Themes released the Divi MCP with Divi 5.21.0. This repo is being reshaped into a small Claude Code plugin that works on top of it and holds only what it leaves out: turning content into pages, approving a design before the build, tested problems, and checks. docs/12 lists every item and what decides its future.

- `v1.2.0` is the final Novamira release. It stays available as a tag.
- Novamira stays on the development site until phase 3 ends, for comparison only.
- The repo will be renamed `divi-mcp-companion` at the release in phase 5. Until then the contents still match the current name.

| Phase | Work | Status |
|---|---|---|
| 1. Preserve | Final Novamira release tagged. Local files and stored skills copied (docs/13, section 0) | Done, except one site's own `site-design` skill, to be exported before Novamira is removed |
| 2. Connect and test | docs/13 on a development site | Mostly done (docs/09, T36 and T37). Left: the two page cache tests (C2, C3), an ACF text field in a loop, and S1 on a Studio site |
| 3. Decide | Mark each row of docs/12 as deleted or kept | Next |
| 4. Build | `page-from-content`, `design-showcase`, `divi5-field-notes`, site rules template | Drafted. To be revised after 3 |
| 5. Switch over | Rename, release, update linked skills, remove Novamira from sites | Waiting for 4 |

The earlier plan, written before the MCP was released, is in `docs/archive/14-divi-mcp-alongside-novamira.md`. The status sections below describe the Novamira version.

## Status (26 November 2026)

The skills were used on Divi 5.19.1 and Novamira 1.12.16 for a four-page build on a production site, at its owner's request and as an exception to the repo rule (T35, three sessions, 25 and 26 November). Findings are in `divi5-styling`, `divi5-modules` and `divi5-dynamic` and synced to that site. The Studio and staging test sites still hold the October copies.

### Status on 22 October 2026

The Studio site runs Divi 5.16.0 and Novamira 1.12.11. On 21 October:

- Upgrade check (T23): one change, Text module alignment, now in `divi5-styling`.
- Novamira 1.12.11 tells agents to load its `novamira-design` skill for visual work; a User Context sentence overrides that (T24).
- Global variable references verified for every type (T25); the Visual Builder saves variables on Studio (T27); all test variables deleted.
- Menu module collapsible mobile option added to `divi5-modules` (T26, render only).
- Outstanding desktop and phone checks done and the Button preset colour doubt resolved (T28).
- Moving date windows: `divi5-dynamic` explains Date Conditions for Divi, verified on a Movies loop: `after` and `before`, undated posts and the empty state (T29).
- README rewritten for a public audience.

The original plan (docs/archive/06-recommendations-and-plan.md, "Recommended order") is complete, and the scope was then widened to Theme Builder, dynamic content and custom post types. Both gates the user owned are decided: no Novamira Pro (gate e), and Divi globals stay the source of truth for design tokens (gate d, option 1). See docs/10.

### On the Studio site now

| Item | Where | Notes |
|---|---|---|
| User Context | option `novamira_instructions_content` | Text in docs/user-context-proposed.md (revised 21 October: excludes `novamira-design`) |
| Skill `divi5-core` | post 30 | Structure, `serialize_blocks()` recipe, meta, rows and columns, module choice, clone, components, silent failures, verification including browser checks |
| Skill `divi5-styling` | post 53 | Decoration paths, fonts, hover, sticky, position, video background, responsive, global colours and variables of every type |
| Skill `divi5-modules` | post 54 | Shapes for every registered module, contact form fields, fullwidth sections, Menu collapsible mobile option |
| Skill `divi5-theme-builder` | post 90 | Theme Builder storage, editing layouts, creating templates for a post type and its archive |
| Skill `divi5-dynamic` | post 103 | Dynamic content, ACF fields, Loop Builder, pagination, filters by custom field and term, dates, custom post types, moving date windows through Date Conditions for Divi |
| Skill `divi5-presets` | post 131 | Read and apply module and option-group presets; propose new or changed ones, write after the user agrees |
| Skill `divi5-design-system` | post 136 | New-site and redesign workflow: design showcase draft and approval gate (T20) |
| Skill `divi5-page-production` | post 153 | Build a draft page from supplied content, with gaps and sources reported (T22) |
| Theme Builder template "All Movies" | template 99, body layout 98 | Single movie pages (`singular:post_type:movie:all`), with a "More movies" loop |
| Theme Builder template "Movies archive" | template 112, body layout 111 | `/movies/` (`archive:post_type:movie`), paginated grid |
| Theme Builder template for S5 | template 87, layouts 81 and 83 | Built by the user, header and footer edited by Claude |
| Test movies | posts 92, 93 | Published, with ACF values; post 91 is the user's |

The skill sources in `skills/` match the stored skills byte for byte (md5 checked after every upload, last on 21 October 2026). The repo has changed since; resync before relying on the Studio copies.

### What was tested (on Divi 5.15.1; T1, T6, T10 and T12 rerun on 5.16.0 in T23 and T12b)

| Area | Result |
|---|---|
| Storage method | `serialize_blocks()` from PHP arrays is byte-identical to the Visual Builder; parse, modify, serialise round-trips exactly (T0, T1) |
| Builder compatibility | Every PHP-written draft opened, edited and saved in the Visual Builder |
| Silent-failure rules from divi5-skill | Confirmed or corrected (T5, T6) |
| All registered modules | 62 of 63 visible in a browser; the rest need outside setup (T12) |
| Styling | Backgrounds, gradients, video backgrounds, spacing, borders, shadows, fonts, hover, sticky, position, breakpoints (T10, T12) |
| Clone a published page | Byte-identical draft copy, original untouched (T12) |
| Theme Builder | Edit layouts; create single and archive templates for a post type (T13, T14, T16) |
| Loops and ACF | Group, blurb and column loops; ACF text, WYSIWYG, image, URL, date; `excludeCurrentPost`; pagination; filters by custom field and by taxonomy term (T14 to T18) |
| Presets | Builder and PHP-made module and group presets, applied and checked in a browser; local settings override presets (T19, T28) |
| Variables | Number, font (custom and built-in), text, image, link and gradient references render and resolve in the browser; the builder saves variables on Studio (T21, T25, T27) |
| Upgrades | Divi 5.16.0 and Novamira 1.12.11 checked against their changelogs (T23, T24) |
| Fresh agents | Eight fresh agents with only the skills completed every task after one fix round (six on Opus, two on Haiku) |

## History

1. Chat session (Claude Desktop): Novamira installed and connected, research written up (docs/01 to docs/07).
2. Claude Code session: tests T0 to T7, User Context, `divi5-core`, sample tasks in two rounds, `divi5-styling` and `divi5-modules`, decision memo and gates.
3. Same session, widened scope: all-modules page, cloning, browser checks, Theme Builder, loops, ACF, Movies single and archive templates, `divi5-theme-builder` and `divi5-dynamic`.
4. 15 October: presets, design system and page production skills, global variables (T19 to T22), setup skill.
5. 21 October: upgrade check for Divi 5.16.0 and Novamira 1.12.11, design skill routing, variable types, Menu option, outstanding visual checks, date windows guidance, public README (T23 to T29); then footer widgets moved to inactive, Date Conditions and Menu browser checks, all-modules browser check on 5.16.0 (T29b, T26b, T26c, T12b), MIT licence and release 1.0.0.

## Open items

- 8881 needs every skill changed after 22 October 15:00 resynced (`divi5-core`, `divi5-dynamic`, `divi5-modules`, `divi5-styling`, `divi5-theme-builder`, `divi5-page-production`, `divi5-design-system`); it was not running.
- A charity's staging site on Krystal is set up (T31) and passed a fresh-agent regression run (T32); Divi's caches and LiteSpeed's page cache both refresh on save there (T33, T33b); a layout edit's reach into the LiteSpeed cache is untested; writes there are logged in the git-ignored `site-logs/`, not docs/08. Its PHP 8.3.35 needs checking with Krystal (CVE-2026-109618/109619).
- Rerun `novamira-setup` on a fresh site to exercise its new steps: inactive Divi, the footer-widget and permission offers, and `site-logs/`.

## Roadmap

| Next step | Why | Needs |
|---|---|---|
| Real sites | Use the skills on real charity site builds (one staging site so far, T31 to T34; one production build at its owner's request, T35) | Staging sites with Novamira; production only by explicit exception |
| Upgrade checks | Divi ships weekly | After each Divi or Novamira update, read the changelogs and rerun only the tests the changes touch (T23 is the pattern) |
| Divi MCP | Released 23 December 2026; the repo is being reshaped around it | See Direction above |

## Setup skill: version rules (decided 15 October 2026)

The `novamira-setup` Claude Code skill installs the Novamira skills and User Context on a new WordPress + Novamira site. Each check changes what it does:

- Divi missing or below 5: stop; the skills are Divi 5 only.
- Divi 5 below 5.7.0: warn, then run the T1 round-trip test before page work. 5.7.0 is the earliest version with every feature the skills use (gradient variables were added in 5.7.0; loop pagination targeting appears by 5.3.0; Loop Builder, ACF dynamic content, group presets, variables, flex rows, Theme Builder, sticky, position and video backgrounds were all in the 5.0.0 public betas). Source: Divi changelog, read 15 October 2026. Most lines there are fixes, so these are latest-possible dates. Components were excluded. No warning from 5.7.0 up.
- Novamira lacking `execute-php`, `skill-write`, `skill-edit` or User Context: stop and name what is missing.
- SQLite database (WP Studio): add the variables lock mu-plugin.
- Divi installed but not active (T30): offer to activate it. Novamira outside 1.12.9 to 1.12.11: continue with a note.
- WordPress version: not checked; nothing depends on it.

## Learnings worth keeping

- Novamira's skill storage strips every backslash from skill text, even doubled ones. Skills avoid backslashes and build class names with `implode(chr(92), [...])`.
- The Write tool turned `&` into `&` in a local file, so the local and stored skills differed by two bytes. Hash-check after every upload.
- Save to Library is under a section's three-dot hover menu in 5.15.1, not the right-click menu the local docs describe. The local docs also describe the breakpoint direction wrongly.
- Divi skips a save in the builder when nothing changed.
- Binning a page renames its slug (`__trashed-N`), and restoring it does not rename it back.
- Logged-in previews skip Divi's dynamic-assets cache, so cache bugs only show on published pages.
- The browser pane only shows drafts once the user signs in. `.et-l--body` wraps ordinary pages too, so check for content, not that class.

## Open from T35 (25 November 2026)

- Done 26 November 2026: T35 findings carried into `divi5-styling`, `divi5-modules` and `divi5-dynamic`, and synced to the T35 site. The two test sites still hold the older copies.
- The site build that produced T35 is paused. Its state and next steps are in the maintainer's git-ignored `site-logs/`.

## Resuming in a new session

1. Read `CLAUDE.md` (and `CLAUDE.local.md` if present), this file and the README.
2. Check the connection: `novamira/execute-php` returning `ET_BUILDER_VERSION`. If the Novamira tools are missing from a Claude Code session, switch the "Novamira, Divi 5" extension off and on in the session's + menu, Connectors, after Studio is running; the tools arrive on the next turn.
3. Compare the stored skills with `skills/` by md5 before editing either.
4. Pick from the Roadmap. Follow the standing approvals and gates in CLAUDE.local.md (maintainer only), and log every test-site write in docs/08.
