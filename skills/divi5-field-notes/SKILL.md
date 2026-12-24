---
name: divi5-field-notes
description: Use alongside the Divi MCP when building or checking Divi 5 loops, ACF dynamic content, dates, display conditions, page caching, forms, headings, counters, carousels, spacing or accessibility attributes. Lists problems found on real sites, what to do about each, and when to delete the note. Do not use as a guide to building; Divi's own skills and divi/modules cover that.
---

# Divi 5 field notes

<!-- DRAFT: every row below is carried over from tests on Divi 5.15.1 to 5.19.1 through Novamira. Stage 7 of LAPTOP-SETUP.md deletes the rows the Divi MCP tests show are fixed, and updates "Last tested". Remove this comment then. -->

First read the site's Divi version (`divi-start-here`). A note last tested on an older version than the site's is something to verify, not a fact: check it on a draft before relying on it, and tell the user what you found.

Each note gives the problem, what to do, the Divi version it was last tested on, how to retest it, and when to delete it. IDs match `docs/12-divi-mcp-coverage.md` in the repo.

## Policy

- **R2. Drafts.** `divi/create-post` defaults to publish for administrators. Always pass `status: "draft"`. Delete when the default becomes draft.

## Dynamic data

- **D1. ACF field in a loop.** The binding that worked through Novamira was a manual custom-field loop value; `divi/update-modules` refuses manual custom-field loop bindings. Use the dynamic content names the MCP offers for loop items and record which one rendered the field. Last tested 5.19.1. Retest: a loop of a custom post type showing an ACF text and image field. Delete: never, while the binding needs recording.
- **D2. ACF Date Picker shows 1970.** It stores `Ymd`, which Divi reads as a Unix timestamp when a date format is set. Ask the user to use a Date Time Picker. Last tested 5.16.0. Retest: a Date Picker value with a date format. Delete when it shows the right date.
- **D3. ACF date outside a loop.** Outside a loop Divi reads the field's Return Format, and a slashed format shows as raw text. Ask the user to set the Return Format to `Y-m-d H:i:s`. Last tested 5.16.0. Retest: a slashed Return Format on a single page. Delete when it displays correctly.
- **D4. ACF Link field.** As a button link it gave an empty `href`. Leave it out, say so, and suggest a URL field. Last tested 5.16.0. Delete when the link works.
- **D5. Two custom-field filters.** Several custom-field conditions in one loop join with OR. For a range use one BETWEEN condition. A custom field plus a taxonomy term both apply. Last tested 5.15.1. Delete when an AND option exists.
- **D6. Two taxonomies.** Terms from two taxonomies join with OR. Adding any exclude term makes every part join with AND. Last tested 5.19.1. Delete when an AND option exists.
- **D7. "From today" loops.** Loop filters take fixed values, so a date filter does not move on. Moving dates need the free plugin Date Conditions for Divi (ask the user; never install or activate it), whose `before` operator means "still to come". Posts with an empty date field pass every rule. Last tested 5.16.0 with plugin 0.1.4. Delete when loops accept a relative date.
- **D8. Empty loop message.** An empty loop prints "No Results Found." as an `h2` that ignores the item's own styling, so it can be unreadable on a dark section. Tell the user. Last tested 5.19.1. Delete when it can be styled or removed.
- **D9. Missing alt text.** A loop shows featured images with no alt text when the media item has none. Before building, list images without alt text and ask the user to add it in the Media Library. Last tested 5.15.1. Delete when Divi reports it.
- **Drafts in loops.** Loops skip drafts, so test loops with published items.

## Visibility and caching

- **C1. Date display conditions.** Two date conditions joined with AND make a window; with OR the pair shows all the time. Times use the site's timezone; say which. Last tested 5.16.0. Delete when the MCP sets them from its own schema.
- **C2. Cached date switches.** Conditions run when the page is built, so a cached page keeps the old state until its cache is purged. Tell the user to purge, or schedule a purge, at each switch time. Last tested 5.16.0 with LiteSpeed Cache 7.9.2. Delete when Divi purges at the switch time.
- **C3. Page cache.** `divi/clear-css-cache` clears Divi's CSS only. After a Theme Builder or shared layout edit, ask the user to purge the page cache plugin. Delete when a purge action is reachable.
- **Staging checks.** A staging site often shows signed-out visitors a maintenance page, and page caches skip signed-in visitors. Say when the page cache was not exercised.

## Modules and accessibility

- **M1. Form radios and tick boxes.** Divi hides them with `display: none`, so keyboard users cannot reach them and a required tick box cannot be ticked without a mouse. Tell the user; a fix needs custom CSS, added only if they agree. Last tested 5.19.1. Delete when they take focus.
- **M2. Accordion and toggle titles** default to `h5`. Set each to the next level below the section heading. Last tested 5.16.0. Delete when the default follows the heading order.
- **M3. Number Counter.** Titles are always headings, and the number takes digits only (no comma, prefix or unit). Put units in the title. Last tested 5.19.1. Delete when either changes.
- **M4. Post Carousel** is the old Portfolio module (image, title, date). For a carousel of cards use a Group Carousel with a looped Group. Last tested 5.19.1. Delete when the module is replaced.
- **M5. Image corner radius** works on the image element, not the module wrapper. Last tested 5.16.0. Delete when both work.
- **M6. Button padding** works on the module, not the button element, presets included. Keep buttons at least 44px high. Last tested 5.19.1. Delete when both work.
- **M7. Large text at line height `1em`** shows a scrollbar in a Text module. Use `1.3em` or more. Last tested 5.19.1. Delete when no scrollbar appears.
- **M8. Narrow centred modules** shrink to their content (an accordion changes width as items open) unless width is 100% with a maximum width. Last tested 5.16.0. Delete when it keeps its width.
- **M9. Countdown** cannot hide seconds or leading zeros. Offer custom CSS rather than adding it. Last tested 5.16.0. Delete when a setting exists.
- **M10. Semantic tags and ARIA.** A Group can render as `nav`, `ul`, `li` or `aside`, and a section as `section`; custom attributes such as `aria-labelledby` reach the wrapper. Label a section by giving its heading an `id` and the section `aria-labelledby`. A Group rendered as a list keeps the browser indent. Last tested 5.19.1. Delete when Divi's skills describe it.
- **M11. Page without the title bar.** A landing page that should open without the default title bar needs its own Theme Builder template with no body layout, assigned to that page only. Propose it first and check one other page afterwards. Last tested 5.16.0. Delete: never, while the pattern needs a template.

## Outside the MCP

- **X1. ACF field groups and post types.** [Result of test B, stage 5.] Until then the user creates them in ACF's own screens.
- **X2. Plugins.** The MCP can install a plugin but leaves it inactive. The user activates and updates plugins.
- **X4. Object cache.** Password, sticky and some Theme Builder changes are refused when the site has a persistent object cache. [Retest result.]
- **S1. WordPress Studio (SQLite).** Saving global variables needed a lock fix (`tools/studio-divi-variables-lock.php` in the repo). Last tested 5.16.0. Delete when saving works without it.
