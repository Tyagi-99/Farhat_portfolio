# Client copy-review workflow

Date: 2026-08-13  
Project: Farhat Tyagi portfolio  
Repo: `/home/tyagi/Downloads/Farhat_portfolio`

## Problem

The portfolio design is approved. The client wants to review every page and change wording. PDF, Figma, and a Google Doc alone are the wrong surface: he asked to click the live page.

Copy lives mainly in `src/data/profile.ts`, with leftovers in `src/routes/` and `src/components/sections/`. The site is already on a public URL. Localhost is not used for review.

## Decision

Use **Ruttl** on the live site. He clicks a sentence and types the new words. Those edits are an overlay, not a publish. Accepted wording is applied in this repo, then deployed.

Rejected:

- **PDF** — flattens long pages; hard to type replacements.
- **Figma** — rebuild the site as frames for text-only feedback.
- **Google Doc alone** — loses page context.
- **Pastel / Markup** — comment-only; he chose in-place edit.

## Setup

1. Create a Ruttl account at [web.ruttl.com](https://web.ruttl.com/).
2. Create one project: `Farhat portfolio — copy review`.
3. Add all 11 live pages (Ruttl does not crawl the site). Prefix each path with the public origin:

| Ruttl page name | Path |
| --- | --- |
| Home | `/` |
| About | `/about` |
| Experience | `/experience` |
| Expertise | `/expertise` |
| Projects | `/projects` |
| Simandou rail spur | `/projects/simandou-simfer-rail-spur` |
| Panipat Shamli NH-709AD | `/projects/panipat-shamli-nh-709ad` |
| Pratapgarh Allahabad bypass | `/projects/pratapgarh-allahabad-bypass` |
| Sasan power | `/projects/reliance-infra-sasan-power` |
| Carnation Green Oakwood Court | `/projects/carnation-green-oakwood-court` |
| Contact | `/contact` |

4. Invite his email as a collaborator with comment + edit access (needed for Edit mode). Also copy the guest share link as a backup if the invite fails.
5. Send one WhatsApp or email using the template below. No PDF, Figma file, or Google Doc.

Ruttl Edit mode does not change production. Only a deploy from this repo does.

## Client instructions

Send this message, replacing the Ruttl URL:

> Here is the review link: [Ruttl URL]
>
> Please open it on a laptop if you can. Walk every page in the left list (Home, About, Experience, Expertise, Projects, each project, Contact).
>
> To change wording: click the sentence and type the new text (Edit), or click it and write “change to: …” (Comment).
>
> Do not worry about design — only words. When you are done, reply here “review complete”.

He must use the Ruttl page list so no page is skipped. He must not click **Approve page** (that locks comments). One reminder after 2–3 days if he has not opened it. No review call unless he is stuck.

## Apply edits

Trigger: he replies “review complete”.

1. Collect every open comment and Edit-mode change, grouped by page.
2. Ignore design/layout notes unless they are factual (wrong name, role, number, country).
3. If a note has no replacement sentence, reply in Ruttl and ask for the exact words. Do not invent copy.
4. Write accepted strings into `src/data/profile.ts` first, then leftover hardcoded strings in `src/routes/` and `src/components/sections/` (titles, meta, buttons).
5. Resolve a Ruttl comment only after that string is in the code.
6. A page with zero comments is approved as-is unless he never opened it — ping once for that page only.
7. Deploy. Send the **live site URL** (not a new Ruttl project) for a 10-minute confirm. Open a second Ruttl round only if he finds leftovers.

## Out of scope

- Rebuilding in Figma, exporting a PDF, or keeping a parallel Google Doc
- Publishing from Ruttl to production
- Rewriting copy he did not mark
- Changing layout, photos, or motion unless a fact is wrong

## Done when

Every Ruttl comment is applied and resolved, or answered with a question; all 11 pages were opened; the live site matches his accepted wording.
