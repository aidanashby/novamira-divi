---
name: design-showcase
description: Use when the user asks for a new Divi 5 site, a new set of pages, a redesign, refresh or restyle, or what a site should look like. Works out whether the look is already set; if not, builds one showcase draft through the Divi MCP and stops for approval before any other page. Do not use for a single page on a site whose look is already set (use page-from-content), or for an audit or clean-up.
---

# Design showcase

The Divi MCP and Divi's own skills do the building. Start with `divi-start-here`. This skill gets the look approved before pages are built.

## 1. Is the look already set?

It is set when any of these exist. Then skip the showcase and follow it.

- A `site-design.md` in the user's project folder for this site.
- An approved mockup or design file, or design references the user supplied (screenshots, a site to reproduce, a brand guide with colours and fonts).
- A design brief the user calls approved.
- The user says to skip the showcase.

Otherwise build a showcase (step 2) and stop. Build no other content page until the user approves it, even if the brief asks for several. Setup that does not depend on the look (menus, empty page stubs, reading the content) may go ahead.

## 2. Build the showcase draft

One draft page titled `Design showcase: <site or project name>`, created as a draft with the status always passed. It shows the visual system through sample content that fits this site. Include only what the site will use.

1. Read the brief: audience, purpose, main actions, tone. Read the site's existing colours, variables and presets with `divi-design-system` and `divi-module-presets`.
2. Decide the system and write it down before building: colour roles (background, surface, text, accent, call to action), heading and body fonts with a size scale, spacing scale, corner radius, button style, image treatment.
3. Use existing colours and presets where they fit. Where the brief needs new ones, use plain values on the showcase and list them as proposals. Save nothing yet.
4. Sections, each with a small label heading:
   - Typography: H1 to H4, body copy, a link, a list, a quote.
   - Buttons and links, with hover states.
   - A hero. Add a second, labelled "Option A" and "Option B", only when there is a real choice.
   - Two or three row structures the site needs.
   - Content patterns from the brief, only those the site will use: statistics, testimonials, calls to action, notices, a form, an accordion, a team grid.
   - Light, tinted, dark and image sections, each with text on it.
5. Set the font on every text part, buttons included.
6. Make it look like a page of this site, not a style sheet: cards with a surface, at least one image and text row, small section labels.
7. Mark invented figures and names as samples ("[sample]").
8. Use media library images with meaningful alt text. If nothing fits, use a placeholder image and say so.

## 3. Check, then stop

1. Run `divi-quality-gate`, then check the preview in a browser at 1280, 768 and 375 pixels wide. Measure text contrast on every background.
2. Report: page ID and preview link, the system (colour roles with hex values, fonts, scale), proposed colours, variables and presets, and anything not checked.
3. Ask the user to review it at desktop and phone width, and approve or ask for changes. Approval covers the look and patterns, not the sample copy, accessibility compliance or publishing.
4. Stop.

## 4. After approval

1. Write the approved decisions to `site-design.md` in the user's project folder for this site: showcase page ID, colour roles and values, fonts and scale, spacing, button and image style, patterns approved and options rejected. Later pages follow it.
2. Save approved colours and variables with `divi-design-system`, and approved presets with `divi-module-presets`. Only now, and read them back.
3. Leave the showcase as a draft. It is the reference page.

## Redesign

Only when the user asks to redesign, refresh, modernise or restyle.

1. Agree the goal, audience and what must stay (brand colours, logo, content).
2. Build a new showcase as in step 2, titled `Design showcase: <name> (redesign)`, with the current look as one option if the user wants a comparison.
3. Stop for approval. Then update `site-design.md`, and change existing pages only through draft copies.
