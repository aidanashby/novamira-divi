# 13. Divi MCP test plan

Tests that decide what stays in this repo. **Not started.** Each ID in brackets is a row in docs/12. Record results in docs/09 as T36 onwards, with the Divi, WordPress and ACF versions.

Use a development or staging site. Use new drafts titled `MCP test: <name>`. Novamira may stay connected so the two can be compared, under these rules:

- Never edit one page through both. Novamira's PHP bypasses the MCP's approvals and content checks.
- Use Novamira only to read, unless a test below says otherwise.
- Keep the Visual Builder closed while the MCP edits a page.

## 0. Preserve (on the computer that holds the working clone)

- [ ] Copy `site-logs/` and `CLAUDE.local.md` to a folder outside the clone. Git ignores both, so no other copy exists.
- [ ] Export every Novamira skill on each site, `site-design` in particular, and the User Context text. Save them in the same folder.
- [ ] Back up the test site's database and files.

## 1. Connect

- [ ] In wp-admin open **Divi, Divi MCP**, enable it, choose **Claude Code** and click **Generate**. The generated prompt holds a password: paste it only into Claude Code on that computer.
- [ ] Use **Install Skills** to install Divi's skills, then restart Claude Code.
- [ ] Ask "What site am I connected to, and which pages are on it?" and confirm the address.
- [ ] Confirm the environment is not production.
- [ ] Record the full tool list. Note every tool that does not start with `divi`.

## 2. Settle these first

| Test | How | Pass |
|---|---|---|
| A. Approvals appear | Create a draft, then ask to change its status to private. Decline once, then approve once | A Divi approval panel or form appears both times. Declining changes nothing |
| B. ACF abilities are reachable [X1] | Search the tool list for `acf`. If absent, check `/wp-json/wp-abilities/v1/abilities` while signed in | `acf/...` actions can be called through the Divi connection |
| C. Drafts by default [R2] | Read the default status in the description of `divi/create-post`. Do not create a page to find out | The default is draft. If not, R2 stays |

If A fails, publishing, presets, variables, templates and loops cannot be changed from that client. Record the Claude Code version and stop: Divi's site-wide setting can switch approvals off, but only the site owner may decide that.

If B fails, try WordPress's own MCP Adapter as a second connection before planning to keep Novamira.

## 3. Capabilities

Do each through the MCP alone.

- [ ] Loop of a custom post type with an ACF text, image and date field [D1, D2, D3]. Record which dynamic content names the MCP offers and accepts.
- [ ] ACF Link field on a button [D4].
- [ ] Loop filtered by two custom fields, then by two taxonomies [D5, D6].
- [ ] Date Conditions for Divi settings on a loop [D7], if the plugin is active.
- [ ] Empty loop on a dark section [D8], and a looped image with no alt text in the media library [D9].
- [ ] A module shown only between two dates [C1], checked before, during and after.
- [ ] A section labelled by its heading, and a Group rendered as a list [M10].
- [ ] A draft landing page's own template with no title bar [M11]. This changes the Theme Builder: approve it only after checking that it applies to that one page, and remove it afterwards.
- [ ] A global variable, on a WordPress Studio site without the lock fix [S1].

## 4. Known problems on the current Divi

Build one draft holding all of these, then check it in a browser at 1280, 768 and 375px.

- [ ] Contact form with radios and a required tick box, completed by keyboard only. Do not submit it [M1].
- [ ] Accordion and toggle heading levels [M2]; Number Counter title and a number with a comma [M3].
- [ ] Post Carousel's underlying module [M4].
- [ ] Image radius on both elements [M5]; button padding on both [M6].
- [ ] Large number at a line height of `1em` [M7]; narrow centred accordion, opened and closed [M8].
- [ ] Countdown settings [M9].

Then, with the site owner's agreement because these need a published page or a Theme Builder edit:

- [ ] Date condition on a page cached by LiteSpeed [C2].
- [ ] Whether a footer edit reaches other cached pages [C3].

## 5. Decide

For each row in docs/12: delete it if the MCP or Divi now handles it, or keep it as a field note with the test number. Then build the plugin and run three jobs in a new Claude session that has seen none of this: a page from supplied copy, a listing of ACF events, and a template for a post type.

## Running it

`LAPTOP-SETUP.md` in the root of this repo tells Claude Code how to run every phase on the maintainer's laptop, these tests included. Where the two differ, follow `LAPTOP-SETUP.md`. It is deleted when the move is finished.
