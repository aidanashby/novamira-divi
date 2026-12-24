# Laptop setup: move from Novamira to the Divi MCP

Instructions for Claude Code, running on the user's own laptop in a clone of this repo. The user has asked you to follow this file. Work through the stages in order, do everything you can yourself, and stop only where a step says **Ask** or **User**.

## Rules

- Read `CLAUDE.md` first and follow it.
- Work only on a development or staging site. If a site is production or you cannot tell, stop and ask.
- Delete nothing. Do not publish anything, install, activate or update plugins, or change site settings, except where a step says so and the user agrees.
- Use Novamira only to read. Make Divi changes through the Divi MCP only.
- Never print, log or commit a password, token or connection prompt. Do not print the contents of `CLAUDE.local.md`.
- This repo is public. Do not put an organisation, person, site address or private page title in a committed file. Those go in `site-logs/`, which Git ignores.
- If a step fails, say what happened and stop. Do not work around a refused approval or a blocked tool.

## Progress

Keep `site-logs/laptop-setup-progress.md`. Read it before anything else: if it exists, continue from the first unfinished step. Otherwise create it at step 1.5, after the copies are made. After every step, record the date, the result and anything outstanding, with no passwords.

## Stage 1. Preserve what is on this laptop

1. Record the operating system, the Claude Code version (`claude --version`) and the Node version, if Node is installed.
2. Check whether `site-logs/` and `CLAUDE.local.md` exist here. **Ask** if either is missing: the user has more than one laptop, and the only copy may be on another. Carry on if they say so, and list it as outstanding.
3. Create `novamira-archive-<today's date>` next to this clone, not inside it. If that name is taken, add a number. Copy `site-logs/` and `CLAUDE.local.md` into it.
4. Compare file counts and SHA-256 hashes between the originals and the copies. Stop if any differ.
5. Create the progress file.
6. Run `git status` and `git stash list`. If there are uncommitted changes, unpushed commits or stashes, show the user a summary and **Ask** what to do. Do not discard them.
7. Run `git fetch origin`. Use the branch `claude/determined-faraday-wuy453` if it exists on GitHub, otherwise an up-to-date `main`.

## Stage 2. Export from Novamira

1. List the connected Novamira servers and the site address of each. If none is connected, record that and go to stage 3.
2. **Ask** which of those sites you may read. Skip any production site unless the user names it and agrees to a read-only export.
3. On each agreed site, use `novamira/execute-php` to read, and change nothing:
   - every `novamira_skill` post in any status: title, slug, status, excerpt and content;
   - the options `novamira_instructions_content` and `nvp_instructions_content`;
   - versions of WordPress, Divi, ACF and Novamira, and the result of `wp_get_environment_type()`.
4. Save each skill as its own file in the archive folder, in a subfolder named after the site, with the site instructions beside them. Compare md5 hashes with the site.
5. Tell the user which stored skills are not in this repo's `skills/` folder, and which differ from it. A `site-design` skill matters most, because it holds approved design decisions.

If Novamira is inactive on the development site, do not activate it. Its skills should still be in the database, which the backup in stage 3 includes.

## Stage 3. Back up the development site

**User:** make a full backup of the development site's files and database at the host, and confirm when it is done. Do not continue without that confirmation.

## Stage 4. Connect the Divi MCP

1. If tools from a Divi MCP server are already available, go to step 5.
2. **User**, in the development site's wp-admin:
   - open **Divi, Divi MCP** and enable it;
   - choose **Claude Code** and click **Generate**;
   - prefer the **Terminal Command**, run in a separate terminal in this folder, because that keeps the password out of this conversation. Otherwise paste the text prompt here;
   - go to **Install Skills**, choose Claude Code, copy the install prompt and paste it here. It contains no password.
3. Install Divi's skills for the user, not inside this repo. If the installer reports an older or edited copy, stop and show the user.
4. Run `git status`. If the connection or skills created files in this repo, do not commit them, and tell the user. Then update the progress file and tell the user: "Restart Claude Code in this folder, then say: Follow LAPTOP-SETUP.md."
5. After the restart, use the MCP to confirm the site's name and address. **Ask** the user to confirm it is the development site. Stop if it is not.

## Stage 5. First tests

Follow Divi's `divi-start-here` skill. Use only new drafts titled `MCP test: <name>`, always passing `status: "draft"`. Read each one back and log it in `site-logs/` with how to undo it.

1. **Tool list.** Record how many tools there are, and the name of every one that does not start with `divi`.
2. **Test A, approvals.** Create a draft with one heading. Ask Divi to change its status to private. Tell the user first that they should decline the first request and approve the second, then make the request twice.
   - Pass: Divi's own approval panel or form appears both times, declining changes nothing, and approving changes the status. Claude Code's ordinary tool permission question does not count.
   - Then change the page back to draft, which may need another approval.
   - If no Divi approval appears, record the exact message. Do not switch approvals off.
3. **Test B, ACF.** Look for tools or actions starting `acf/` that can be called through the Divi connection. Call only one that reads, such as `acf/field-groups`.
   - If there are none, **ask** the user to open `/wp-json/wp-abilities/v1/abilities` while signed in to wp-admin and say whether it lists anything starting `acf/`. WordPress may refuse this address in a browser tab; record that as inconclusive.
4. **Test C, drafts.** Read the description and input settings of `divi/create-post` and record its default status. Do not test the default by creating a page.
5. **Update check.** If Node 18 or later is installed, run `node tools/check-divi-mcp.mjs <development site address>` and record the output.

Stop here. Do not start section 3 of `docs/13-divi-mcp-test-plan.md`.

## Stage 6. Report

1. Add the results to the end of `docs/09-test-results.md` under a new heading `T36`, in the style of the entries there: date, versions of Divi, WordPress, ACF and Claude Code, what was run, and pass, fail or inconclusive for each test. Name the site only as "a development site".
2. Show the user the exact change to `docs/09-test-results.md` and **ask** for permission to commit and push it. If they agree, commit that file alone. Push to `claude/determined-faraday-wuy453` if it is still an open pull request; otherwise create a new branch and push that. Never push to `main`.
3. Tell the user, in plain English and with the result first:
   - whether approvals work, and whether ACF is reachable;
   - where the archive folder is and what it holds;
   - which test drafts exist on the site;
   - anything outstanding, including files that may be on another laptop.
