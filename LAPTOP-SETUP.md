# Move this repo from Novamira to the Divi MCP

Complete instructions for Claude Code, running on the user's own laptop in a clone of this repo. The user has asked you to follow this file from start to finish.

**The result:** this repo becomes `divi-mcp-companion`, a small Claude Code plugin that adds to Elegant Themes' Divi MCP only what it lacks. The user's site then runs on the Divi MCP, with Novamira removed.

| Stage | What happens | Needs the user |
|---|---|---|
| 1 | Save local files, prepare the clone | Only if something is missing or unsaved |
| 2 | Export skills from Novamira | Choose sites |
| 3 | Back up the development site | Do the backup |
| 4 | Connect the Divi MCP | Generate the connection, restart |
| 5 | First tests | Decline and approve one change |
| 6 | Remaining tests | Approvals, sign in to a browser |
| 7 | Decide what stays | Approve the list |
| 8 | Build the plugin | No |
| 9 | Try it in a new session | Start three sessions |
| 10 | Release and rename | Approve each |
| 11 | Switch over and remove Novamira | Click in wp-admin |

## How to work

- Read the progress file first (below), then `CLAUDE.md`, `docs/12-divi-mcp-coverage.md` and `docs/13-divi-mcp-test-plan.md`.
- Do everything you can yourself. Stop only at **Ask** (get an answer) and **User** (the user must do it). At each one, say in plain English what is needed and why, and give exact clicks or text to paste. Combine questions that arise together.
- When one item is blocked, record it and carry on with work that does not depend on it.
- If this file disagrees with what Divi's own skills or tools say on the site, follow Divi and record the difference.

### Rules

- Work only on a development or staging site. If the site is production, or you cannot tell, stop and ask.
- Make Divi changes through the Divi MCP only. Use Novamira only to read. Never edit one page through both.
- Create drafts only, titled `MCP test: <name>`, and always pass `status: "draft"`. Never publish, change or delete content you did not create, except where a step says so and the user agrees to that exact item.
- Do not install, activate, update or remove plugins, or change site settings. The user does that where a step calls for it.
- Never switch off Divi's approvals, or use another tool to get round a refused or blocked one.
- After every site write, read it back and log it in `site-logs/<site host>.md` with the date, the change, the check and how to undo it.
- Never print, log or commit a password, token or connection prompt. Do not print `CLAUDE.local.md`.
- This repo is public. Never commit an organisation, person, site address, private page title or content from the site. Write "a development site". Private details go in `site-logs/`, which Git ignores.
- Never edit an Elegant Themes skill or copy one into this repo.
- Never claim a test passed unless you ran it. Use pass, fail, inconclusive or not run.

### Progress

Keep `site-logs/laptop-setup-progress.md`. **If it exists, continue from the first unfinished step.** If it does not, start at stage 1 and create it at step 1.5. After each step record the date, result, anything outstanding, and the IDs of drafts created. No passwords.

When you need a restart or a new session, update this file first, then tell the user: "Restart Claude Code in this folder and say: Follow LAPTOP-SETUP.md."

### Git

- Work on the branch `move-to-divi-mcp`, made from an up-to-date `main`. If it already exists on GitHub, continue on it.
- Before each commit, search the staged changes for the site's host name, organisation names, email addresses and anything that looks like a password.
- **Ask** before the first push, showing the user the changes, because the repo is public. After they agree, you may push later commits to this branch without asking. Never push to `main`, force-push or merge without being asked.
- Use `gh` if it is installed and signed in. Otherwise give the user the GitHub page to open.

---

## Stage 1. Save what is on this laptop

1. Record the operating system, `claude --version`, and whether `git`, `gh` and `node` are installed, with versions.
2. Check for `site-logs/` and `CLAUDE.local.md`. If either is missing, **Ask**: the only copy may be on the user's other laptop. Continue if they say so, and list it as outstanding.
3. Create `novamira-archive-<today's date>` next to this clone, not inside it. If that name is taken, add a number. Copy both into it.
4. Compare file counts and SHA-256 hashes with the originals. Stop if any differ.
5. Create the progress file.
6. Run `git status`, `git stash list` and `git log --branches --not --remotes --oneline`. If anything is uncommitted, stashed or unpushed, summarise it and **Ask**. Never discard it.
7. Run `git fetch origin`, update `main`, and create or continue `move-to-divi-mcp`.
8. Confirm the tag `v1.2.0` exists on GitHub (`git ls-remote --tags origin v1.2.0`). It is the permanent copy of the Novamira version. Stop if it is missing.

## Stage 2. Export from Novamira

1. List the connected Novamira servers and each site's address. If there are none, record it and go to stage 3.
2. **Ask** which sites you may read. Skip production sites unless the user names one and agrees to a read-only export.
3. On each agreed site, use `novamira/execute-php` to read, changing nothing:
   - every `novamira_skill` post in any status: title, slug, status, excerpt, content;
   - the options `novamira_instructions_content` and `nvp_instructions_content`;
   - the versions of WordPress, Divi, ACF and Novamira, `wp_get_environment_type()`, and the active plugins.
4. Save each skill as its own file in the archive, in a subfolder named after the site, with the site instructions beside them. Compare md5 hashes with the site.
5. Report which stored skills are missing from this repo's `skills/` folder or differ from it. A `site-design` skill matters most: it holds approved design decisions and is needed in stage 11.

If Novamira is inactive on a site, do not activate it. Its skills should still be in the database, which the backup in stage 3 includes.

## Stage 3. Back up the development site

**User:** make a full backup of the development site's files and database at the host, and confirm when it has finished. Do not write to the site before that.

## Stage 4. Connect the Divi MCP

1. If Divi MCP tools are already available, go to step 6.
2. **User**, in the development site's wp-admin:
   1. Open **Divi, Divi MCP** and enable it. It needs Divi 5.21 or later, WordPress 6.9 or later and HTTPS.
   2. Choose **Claude Code** and click **Generate**.
   3. On **Mac or Linux**, copy the **Terminal Command** and run it in a separate terminal in this folder, which keeps the password out of this conversation. On **Windows**, use **Copy Text Prompt** and paste it here, because Divi's terminal command is for Mac and Linux only. The password then stays in this conversation's local history.
3. If the text prompt was pasted, follow it to add the connection to the user's own Claude Code configuration, never to a file in this repo. Do not repeat the password.
4. **User:** go to **Install Skills**, choose Claude Code, copy the install prompt and paste it here. It holds no password. Install the skills for the user, not in this repo. If the installer reports an older or edited copy, stop and show the user.
5. Run `git status`. If anything new appeared in this repo, do not commit it, and tell the user. Then ask for a restart, as described under Progress.
6. Read the site's name, address and environment through the MCP. **Ask** the user to confirm it is the development site.

If the connection fails, use Divi's `divi-connection-help` skill.

## Stage 5. First tests

Follow Divi's `divi-start-here` skill. Results of all tests go into `docs/09-test-results.md` as you finish them, under a new heading `T36` for this stage, `T37` for stage 6 and `T38` for stage 9, in the style of the entries there. Give the date and the versions of Divi, WordPress, ACF and Claude Code.

1. **Tool list.** Record how many tools there are, and every tool whose name does not start with `divi`.
2. **Test A: approvals.** Create a draft with one heading. Tell the user you will ask for the same change twice, and that they should decline the first and approve the second. Then ask Divi to change the page's status to private.
   - Pass: Divi's own panel or form appears both times, declining changes nothing, and approving changes the status. Claude Code's ordinary tool permission question does not count.
   - Afterwards change the page back to draft.
3. **Test B: ACF.** Look for actions starting `acf/` that can be called through this connection. Call only one that reads, such as `acf/field-groups`.
   - If there are none, **User:** while signed in to wp-admin, check whether **ACF, Settings, Features** has abilities switched on.
   - Record whether ACF actions exist on the site but are not passed through, or do not exist.
4. **Test C: draft default.** Read the description and inputs of `divi/create-post` and record its default status. Do not create a page to find out.
5. **Update check.** If Node 18 or later is installed, run `node tools/check-divi-mcp.mjs <development site address>`. Record the output.

**If test A fails:** follow "Native approval diagnosis" in `divi-connection-help`. Update Claude Code if a newer version exists, restart and try once more. If it still fails, record the exact message, mark every test that needs an approval as "not run", and **Ask** whether to wait for a Claude Code update or repeat stage 4 with Claude Desktop. Do the tests that need only drafts meanwhile.

**If test B fails:** record it and carry on. The choice of what to do about ACF is made in stage 7.

## Stage 6. Remaining tests

The IDs refer to rows in `docs/12-divi-mcp-coverage.md`.

**Before starting**, read which post types, taxonomies and ACF fields exist, and find published items to test with. Loops do not show drafts. Use existing items and do not change them. If a needed field or item does not exist, group everything missing into one **Ask**: the user may create it in wp-admin, or skip that test.

**Browser.** Use Claude Code's browser or Claude in Chrome. **User:** sign in to the development site there once. Never sign in yourself. Check at 1280, 768 and 375 pixels wide, after a reload. Measure with computed styles; do not judge from the stored settings. If there is no browser tool, give the user the preview link and a short list of what to look for.

### 6a. What the MCP can do

Try each through the MCP alone, using the tools and values it offers. Do not copy setting names from this repo's old skills unless the MCP offers no other way to find them, and say so if you do.

| ID | Test | Pass |
|---|---|---|
| D1 | A loop of a custom post type showing an ACF text field and image field | Each card shows its own values. Record the dynamic content names used |
| D2, D3 | An ACF Date Picker and a Date Time Picker, inside and outside a loop, with a date format | The right date shows, not 1970 or raw text |
| D4 | An ACF Link field as a button's link | The button has the right address |
| D5 | A loop filtered by two custom fields | Only items matching both appear |
| D6 | A loop filtered by terms from two taxonomies | Only items matching both appear |
| D7 | A loop of items dated from today onwards. Then the Date Conditions for Divi settings, if that plugin is active | Past items are absent |
| D8 | A loop with no results on a dark section | The message is readable or can be hidden |
| D9 | A loop with an image that has no alt text | Record what the HTML contains, and whether Divi reports it |
| C1 | A module shown only between two times a few minutes apart | It shows only between them |
| M10 | A section labelled by its heading, and a Group rendered as a list | The right tags and attributes are in the HTML |
| M11 | Prepare, but do not apply, a template with no title bar for one draft page | The proposal affects that page only |
| S1 | Only if a WordPress Studio (SQLite) site has the MCP: save a global variable without this repo's lock fix | It saves |
| X4 | Read whether the site has a persistent object cache | Recorded. If it has, note any refusal it causes |

After M11's proposal, show the user what it affects and **Ask** whether to apply it. If applied, check the page and one other page, then remove the template and confirm the original list of templates is unchanged.

### 6b. Known problems

Build one draft with all of these and check it in the browser.

| ID | Check |
|---|---|
| M1 | Complete a contact form with radios and a required tick box using only the keyboard. Do not submit it |
| M2 | Heading levels of accordion and toggle titles |
| M3 | A Number Counter's title tag, and a number containing a comma |
| M4 | Which module Post Carousel really is |
| M5 | Image corner radius on the module, then on the image |
| M6 | Button padding on the module, then on the button |
| M7 | A large number in a Text module with a line height of `1em` |
| M8 | A narrow centred accordion, closed and open |
| M9 | Whether Countdown can hide seconds and leading zeros |

### 6c. Caching

These need a published page or a site-wide edit, so **Ask** first, naming the exact page or layout. Skip them if the user prefers.

| ID | Test |
|---|---|
| C2 | Publish one test page with a module that ends in a few minutes. Load it signed out until it is cached, then check whether the module goes at the right time |
| C3 | Make one small, reversible footer edit. Check signed out whether other cached pages show it, then restore the footer |

Return any page you published to draft. If signed-out visitors see a maintenance page, record these as inconclusive.

## Stage 7. Decide what stays

1. For every row in `docs/12`, apply its "Delete when" column to the results:
   - **Delete:** the MCP or Divi now handles it, with a test that shows so.
   - **Field note:** the problem is still there on this Divi version, or the MCP needs help to do it.
   - **Policy:** R1 to R5 stay.
   - **Untested:** stays, marked with the older version it was tested on.
2. Decide what replaces Novamira for work outside Divi (X1 to X3):
   - ACF actions reachable: nothing else is needed for field groups and post types.
   - Not reachable: the user creates them in ACF's own screens, which needs no extra connection. WordPress's MCP Adapter plugin is an alternative that needs its own test, so offer it as later work.
   - PHP, files and plugin updates: normal development tools, wp-admin or the host.
3. Show the user one table: ID, item, result, decision. **Ask** them to approve it or change it.
4. Update `docs/12` and commit.

## Stage 8. Build the plugin

Files to create:

```text
.claude-plugin/plugin.json
.claude-plugin/marketplace.json
skills/page-from-content/SKILL.md
skills/design-showcase/SKILL.md
skills/divi5-field-notes/SKILL.md
templates/CLAUDE.site.md
```

`plugin.json`: name `divi-mcp-companion`, version `2.0.0`, a description, author name as in `LICENSE`, license `MIT`.
`marketplace.json`: name `divi-mcp-companion`, `owner.name`, a `description`, and one plugin with `source` `./`.

Each `SKILL.md` starts with `name` and `description` between `---` lines. The description says when to use the skill and when not to. In every skill:

- The Divi MCP and Divi's own skills do the building. Start with `divi-start-here`. Name the Divi skill to use for a job; do not explain how that job is done.
- No setting names that `divi/modules` supplies, except inside a field note where the name is the point.
- No PHP, no Novamira, no site-specific detail, and nothing longer than it needs to be.

**`page-from-content`**, rewritten from `skills/divi5-page-production.md`. Keep: the page spec; blocking and editorial gaps; visible placeholders; no invented facts, including general knowledge about a platform or scheme; never dropping content silently; ordering by what the reader needs; one `h1` and no skipped levels; the check of every inventory item; the report. Replace the build steps with a handover to `divi-plan-from-brief` and `divi-page-building`, and the checks with `divi-quality-gate` plus a browser check at three widths, contrast and keyboard use.

**`design-showcase`**, rewritten from `skills/divi5-design-system.md`. Keep: working out whether the look is already set; the showcase draft and its sections; stopping for approval; the redesign rules. An approved mockup or a design file counts as set. Use `divi-design-system` and `divi-module-presets` to save colours, variables and presets, only after approval. Store approved decisions in a `site-design.md` file in the user's project folder for that site, not in Novamira and not in this plugin.

**`divi5-field-notes`**, one entry per row kept in stage 7: the problem, what to do, the Divi version last tested, how to retest it, and when to delete it. Group them as in `docs/12`. Begin with an instruction to check the site's Divi version, and to treat a note tested on an older version as something to verify.

**`templates/CLAUDE.site.md`**, a short file the user copies into a site's project folder: the site address and whether it is development or live; confirm the site before the first write; stop on production; drafts only, always passing the status; publish only when asked; never delete or unpublish pages Claude did not create; propose shared colours, variables, presets and templates before saving them; log each write with its undo; check in a browser; where `site-design.md` is.

**Then change the rest of the repo:**

1. Remove with `git rm`: the eight old files in `skills/`, `skills/manifest.json`, `.claude/skills/novamira-setup/`, `docs/user-context-proposed.md`. Remove `tools/studio-divi-variables-lock.php` only if S1 passed; otherwise keep it, with a field note. `v1.2.0` keeps them all.
2. Move `docs/01`, `03`, `08` and `10` to `docs/archive/` and list them in its README. Keep `docs/07`, `09`, `12` and `13`. Fix links that the moves break.
3. Rewrite `README.md`: what the plugin adds to the Divi MCP, what it needs, how to install it, the three skills, the site template, the update check, that it is independent of Elegant Themes, and where to find the Novamira version (`v1.2.0`).
4. Rewrite `CLAUDE.md` for the new repo. Keep the safety, public-repo, evidence and attribution rules. Remove the Novamira rules, the transition section and the no-backslash rule.
5. Update `docs/00`, `docs/13` and `CHANGELOG.md` (`2.0.0`, with what was removed and why). Keep `NOTICE.md`'s attribution to `divilovewp/divi5-skill` unless nothing adapted from it remains, archive included.
6. Leave this file in place until stage 11.

**Check it:**

- `claude plugin validate .` passes. Warnings about a missing icon can stay.
- Install it from this folder: `claude plugin marketplace add ./` then `claude plugin install divi-mcp-companion@divi-mcp-companion`. `claude plugin list` shows it enabled.
- `node tools/check-divi-mcp.mjs <development site address>` still runs, if Node is available.
- Search for leftovers outside `docs/09`, `docs/archive/`, `CHANGELOG.md` and this file: `novamira`, `execute-php`, `divi5-core`, `serialize_blocks`. Explain or fix each one.
- Search for private details as described under Git.

Commit, push, and open a draft pull request.

## Stage 9. Try it in a new session

A session that built the skills cannot test them fairly. Make an empty folder next to this clone. Copy the site template into it as `CLAUDE.md` and fill it in for the development site. Write a short, clearly fictional page brief there as `brief.md`, with one missing date and one contradiction in it.

Give the user these prompts. **User:** start a new Claude Code session in that folder for each one, then return here. If Claude Code connects the Divi MCP only for this clone, add it to that folder first.

> Build a page from brief.md.

> Build a draft page listing our upcoming events in a grid, with each event's date and image.

> I want a new look for this site's pages. Start with whatever you need me to approve.

If the site has no events, name a post type it does have.

Then check the drafts yourself through the MCP and in the browser:

- The Divi MCP did the work, everything is a draft, and Divi's own skills were used.
- Brief: the gap shows as a placeholder, the contradiction was reported and nothing was invented.
- Listing: each card shows its own values, and the field notes were followed where they apply.
- New look: one showcase draft was built, and the session stopped for approval.

Fix the skills where they failed and repeat that prompt in another new session. Record it as `T38`.

## Stage 10. Release and rename

Do these in order. **Ask** before each numbered item.

1. Mark the pull request ready and merge it into `main`.
2. Tag `v2.0.0` on `main` and publish a GitHub release using the changelog text.
3. Rename the repository to `divi-mcp-companion`: `gh repo rename divi-mcp-companion`, or **User:** GitHub, **Settings, General, Repository name**.

After the rename:

- Run `git remote set-url origin https://github.com/<owner>/divi-mcp-companion.git` and `git fetch`. GitHub redirects the old address, but never create a new repository with the old name, because that breaks the redirect.
- Replace the old name in links in `README.md`, `CHANGELOG.md` and the plugin files. Leave history as it is. Push this on a branch and **Ask** to merge it.
- Update the repository's description on GitHub.
- Leave the local folder name alone: Claude Code stores its connections and history by folder. Tell the user they may rename it later, and would then need to reconnect.
- Tell the user to check anything else that names the old repo, such as their sync script and Claude cloud environments, and list where.

## Stage 11. Switch over and remove Novamira

1. **Install the released plugin.** Remove the local copy: `claude plugin uninstall divi-mcp-companion@divi-mcp-companion`, then `claude plugin marketplace remove divi-mcp-companion`. Then add it from GitHub: `claude plugin marketplace add <owner>/divi-mcp-companion` and install it again. Confirm it is enabled.
2. **Update personal skills.** Search the user's own skills in `~/.claude`, and any skill folders they name, for `novamira`, `divi5-core`, `divi5-page-production`, `divi5-design-system` and `site-design`. For example, a skill that plans a website may tell Claude Code to load the old skills. Show the replacement text and **Ask** before changing the user's original copy. Do not edit copies that a plugin or claude.ai installed: they will be overwritten. For those, save the corrected version in the archive folder and tell the user where to upload it. The replacement tells Claude to use the Divi MCP, start with `divi-start-here`, use `page-from-content` for the build, `divi5-field-notes` for dates, loops, forms and caching, and to treat an approved mockup as the approved design.
3. **Move site rules.** For each site that moves over, **Ask** where its project folder is. Put the filled-in site template there, and turn its exported `site-design` skill into `site-design.md`. Carry over personal rules from `CLAUDE.local.md` that still apply, and show the user which you left out.
4. **Remove Novamira.** Only from sites where the Divi MCP is connected and tested, and only after the export and backup are confirmed. List the sites. **User**, for each one:
   - deactivate and delete the Novamira plugin in **Plugins**;
   - in **Users, Profile, Application Passwords**, revoke the Novamira one and leave the Divi MCP one;
   - load the site and one Divi page, and confirm both work.

   Sites without the Divi MCP keep Novamira and the `v1.2.0` skills. List them as outstanding.
5. **Remove old connections.** Run `claude mcp list` and **Ask** before removing the Novamira entry for each site that moved. Also remove its permission rules from `.claude/settings.local.json` and `~/.claude/settings.json`, after showing the user the lines.
6. **Tidy test content.** List every `MCP test:` draft, stage 9 draft and template this work created. **Ask** before moving them to the bin. Do not touch anything else.
7. **Save the new baseline** with `node tools/check-divi-mcp.mjs <development site address> --update`, if the site's Divi version changed during this work.
8. **Finish the repo.** Remove this file, mark the phases in `docs/00` as done, and open a pull request. **Ask** to merge it.

## Final report

Tell the user, result first and in plain English:

- what the plugin contains, and how to use it on a page;
- which sites now use the Divi MCP, and which still use Novamira;
- what the tests showed: approvals, ACF, and which old problems remain;
- where the archive folder is, and that `site-logs/` and the archive are not on GitHub;
- what to do after a Divi update (the list at the end of `docs/12`);
- anything outstanding, including the user's other laptop: sync the repo there, save its own `site-logs/` and `CLAUDE.local.md`, connect the Divi MCP with its own password, and install the plugin.
