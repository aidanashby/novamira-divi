# 12. Divi MCP coverage map

What the official Divi MCP covers, what this repo still adds, and what decides whether each item stays. Written 24 December 2026 for Divi 5.21.0.

**Nothing here has been run through the MCP yet.** MCP claims come from Elegant Themes' product page, launch post, help articles, changelog and the 35 skills Divi serves at `/wp-json/divi/v1/mcp/skills` [Docs]. The repo's own findings were run on Divi 5.15.1 to 5.19.1 (docs/09) and have not been rechecked on 5.21. The tests are in docs/13.

## The rule

The Divi MCP does the work on the site and explains how. This repo adds only what it leaves out: policy, process, tested problems and checks. When the MCP starts covering an item, the item is deleted here.

- Never copy an Elegant Themes skill into this repo or edit an installed one. Their installer compares digests and stops at an edited copy.
- Never list module settings here. `divi/modules` supplies them for the installed version.
- Repo skills do not use names starting `divi-`.

## Existing files

| File | Planned result | Replaced by |
|---|---|---|
| `skills/divi5-core.md` | Remove. The raw block and post meta recipes contradict `divi-start-here`, which forbids both. Checks move to R4 and R5 | `divi-page-building`, `divi-posts`, `divi-components` |
| `skills/divi5-styling.md` | Remove. Surviving problems move to field notes | `divi/modules`, `divi-design-system`, `divi-responsive-design` |
| `skills/divi5-modules.md` | Remove. Surviving problems move to field notes | `divi/modules`, `divi-module-schemas`, `divi-forms` |
| `skills/divi5-dynamic.md` | Remove. Surviving problems move to field notes | `divi-loops`, `divi-dynamic-content` |
| `skills/divi5-presets.md` | Remove | `divi-module-presets`, `divi-promote-layout-styles` |
| `skills/divi5-theme-builder.md` | Remove. The page-without-title-bar pattern moves to field notes if still needed | `divi-theme-builder` |
| `skills/divi5-page-production.md` | Keep, rewritten as `page-from-content` | Nothing equivalent found |
| `skills/divi5-design-system.md` | Keep, rewritten as `design-showcase` | `divi-design-system` manages variables; it has no approval page |
| `.claude/skills/novamira-setup/`, `docs/user-context-proposed.md` | Remove | Divi's own setup screen and install prompt |
| `tools/studio-divi-variables-lock.php` | Decide after S1 | Unknown |

These files stay until the tests in docs/13 are done. Release `v1.2.0` holds all of them permanently.

## Items to keep, retest or delete

Status: **Policy** (a rule we choose, no test needed), **Gap** (nothing in the MCP documents covers it), **Retest** (a tested problem that Divi 5.20 or 5.21 may have changed, or that the MCP may handle).

The `Divi skill` column is read by `tools/check-divi-mcp.mjs`: when one of those skills changes, the script lists the rows to review. Keep each ID in the first column and each skill name in backticks.

### Policy and process

| ID | Item | Status | Divi skill | Delete when |
|---|---|---|---|---|
| R1 | Check which site is connected, and stop on production | Policy | `divi-start-here` | Never |
| R2 | Always create drafts. `divi/create-post` defaults to publish for administrators | Policy | `divi-posts`, `divi-page-building` | The default becomes draft |
| R3 | Log each write with its undo in `site-logs/` | Policy | `divi-quality-gate` | The MCP keeps a readable history of changes |
| R4 | Check the page in a browser at desktop, tablet and phone width. `divi/preview-page` has no Divi styling, and `divi-browser-verify` runs only on request | Policy | `divi-browser-verify`, `divi-quality-gate` | Divi's skills make the check routine |
| R5 | Measure text contrast (4.5:1, or 3:1 for large text) and reach every control by keyboard | Policy | `divi-responsive-design`, `divi-quality-gate` | Divi's skills include both |
| P1 | Turn supplied content into a page, sorting gaps into blocking and editorial, and inventing nothing | Gap | `divi-plan-from-brief`, `divi-page-building` | Divi ships an equivalent |
| P2 | Get the look approved on a showcase draft before building other pages | Gap | `divi-design-system`, `divi-plan-from-brief` | Divi ships an equivalent |

### Dynamic data

| ID | Item | Status | Divi skill | Delete when |
|---|---|---|---|---|
| D1 | An ACF field inside a loop. The repo used `loop_post_meta_key_manual_custom_field`; `divi/update-modules` refuses manual custom-field loop bindings | Retest | `divi-loops`, `divi-dynamic-content` | Always a note: record the binding that works |
| D2 | ACF Date Picker (`Ymd`) displays as 1970 when a date format is set | Retest | `divi-dynamic-content` | It displays the right date |
| D3 | ACF date outside a loop needs the Return Format `Y-m-d H:i:s` | Retest | `divi-dynamic-content` | A slashed format displays correctly |
| D4 | ACF Link field gives an empty `href` | Retest | `divi-dynamic-content` | The link works |
| D5 | Several `metaQuery` items join with OR | Retest | `divi-loops` | An AND option exists |
| D6 | Terms from two taxonomies join with OR unless an exclude is added | Retest | `divi-loops` | An AND option exists |
| D7 | Loops have no "today" value. Moving dates need the Date Conditions for Divi plugin, whose `before` operator means "still to come" | Retest | `divi-loops`, `divi-module-schemas` | Loops accept a relative date |
| D8 | An empty loop prints "No Results Found." as an `h2`, which ignores the item's own styling | Retest | `divi-loops` | The message can be styled or removed |
| D9 | A loop shows images without alt text when the media item has none | Retest | `divi-media`, `divi-loops` | Divi reports it |

### Visibility and caching

| ID | Item | Status | Divi skill | Delete when |
|---|---|---|---|---|
| C1 | Set date display conditions (`module.decoration.conditions`) on a module | Retest | `divi-module-schemas`, `divi-page-building` | The MCP sets them from its own schema |
| C2 | A cached page keeps showing content after its date condition ends | Retest | `divi-start-here` | Divi purges the page cache at the switch time |
| C3 | `divi/clear-css-cache` clears Divi's CSS only. No LiteSpeed purge tool was found | Gap | `divi-start-here`, `divi-theme-builder` | A purge action is reachable |

### Modules and accessibility

| ID | Item | Status | Divi skill | Delete when |
|---|---|---|---|---|
| M1 | Contact form radios and tick boxes cannot be reached by keyboard | Retest | `divi-forms` | They take focus |
| M2 | Accordion and toggle titles default to `h5` | Retest | `divi-module-schemas` | The default follows the heading order |
| M3 | Number Counter titles are always headings, and numbers accept digits only | Retest | `divi-module-schemas` | Either changes |
| M4 | Post Carousel is the old Portfolio module. Use a Group Carousel for cards | Retest | `divi-module-schemas`, `divi-page-building` | The module is replaced |
| M5 | Image corner radius works on the image element, not the module wrapper | Retest | `divi-module-schemas` | Both work |
| M6 | Button padding works on the module, not the button element | Retest | `divi-module-schemas` | Both work |
| M7 | A Text module shows a scrollbar when large text has a line height of `1em` | Retest | `divi-module-schemas` | No scrollbar appears |
| M8 | A module narrower than its column shrinks unless width is 100% | Retest | `divi-responsive-design` | It keeps its width |
| M9 | Countdown cannot hide seconds or leading zeros | Retest | `divi-module-schemas` | A setting exists |
| M10 | Setting semantic tags and ARIA attributes, such as a labelled section | Retest | `divi-module-schemas` | Divi's skills describe it |
| M11 | A landing page without the default title bar needs its own template | Retest | `divi-theme-builder` | Always a note, if the MCP can build it |

### Outside the MCP's own tools

| ID | Item | Status | Divi skill | Delete when |
|---|---|---|---|---|
| X1 | Create ACF field groups and post types. ACF 6.8.12 and later registers abilities for this on WordPress 6.9. Whether the Divi connection reaches them is unknown | Gap | `divi-start-here` | They are reachable from one connection |
| X2 | Activate or update a plugin. The MCP can install one and leaves it inactive | Gap | `divi-start-here` | A tool exists |
| X3 | Edit theme or plugin files, or run PHP | Gap | `divi-custom-code` | Never expected. Use normal development tools |
| X4 | Password, sticky and some Theme Builder changes are refused when the site has a persistent object cache | Retest | `divi-posts`, `divi-theme-builder` | They work with an object cache |
| S1 | Saving global variables on WordPress Studio (SQLite) needs a lock fix | Retest | `divi-design-system` | Saving works without the fix |

## After each Divi update

1. Run `node tools/check-divi-mcp.mjs https://your-dev-site`. It compares the site's Divi skills with `tools/divi-mcp-baseline.json` and lists the rows above to review.
2. Read the Divi changelog for the same items. The script cannot see a module change that no skill mentions.
3. Retest the listed rows on a development site, then record the result in docs/09.
4. Delete the rows and notes that Divi now covers.
5. Save the new baseline with `--update`.
