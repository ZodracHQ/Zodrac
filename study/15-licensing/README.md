# License Review

An engineering reading of the licenses, not legal advice.

## Zodrac's own license

The repository's `LICENSE` file is the MIT License, "Copyright (c) 2026 ZodracHQ", and GitHub detects it as MIT. The README statement is therefore correct. ZodracHQ is a GitHub organization name. If no legal entity stands behind it, consider naming the founder or a company as the copyright holder.

## What each license allows

| License | Projects | Copy code into an MIT Zodrac? | Connect through an API? |
| --- | --- | --- | --- |
| MIT | Memos, tududi, Super Productivity | Yes, keeping the notice | Yes |
| Apache-2.0 | Mem0 | Yes, keeping notices and its terms for that code | Yes |
| AGPL-3.0 | Vikunja, Leantime, AppFlowy, Logseq, SiYuan, Trilium, Docmost, Plane, Nextcloud Tasks, Khoj | No, unless Zodrac adopts AGPL-3.0 | Usually yes, as a separate program |
| GPL-3.0 | Radicale, Tasks.org | No, for the same reason | Usually yes |
| Mixed | AFFiNE, Joplin | Only parts under a suitable license | Check the terms |
| Business Source, Any Source Available | Outline, Anytype | No | Check the terms |

AGPL-3.0 requires larger works that include its code to use the same license, and requires a modified version offered over a network to provide its source to those users ([AGPL-3.0 summary](https://choosealicense.com/licenses/agpl-3.0/)).

## Obligations when using MIT code

1. Keep the original copyright and license text in the source and in distributed builds.
2. Add a `THIRD_PARTY_NOTICES` file.
3. Use a different name, logo and visual identity. The license does not grant trademark rights.
4. Check images, fonts, translations and icons separately.

For tududi, ask the maintainer to confirm the license, because `package.json` says ISC while `LICENSE` says MIT.

## MIT or AGPL for Zodrac?

| | MIT (current) | AGPL-3.0 |
| --- | --- | --- |
| Adoption | Easiest for companies | Some companies avoid it |
| Hosted copies by others | Allowed without sharing changes | Must share changes |
| Usable foundations | MIT and Apache projects | Also Vikunja, Leantime and others |
| Changing later | Can move to a stricter license for new versions | Hard to relax once others contribute |

**Recommendation:** stay with MIT for now. It matches the current plan and keeps both leading options open. Decide again before accepting outside contributions, because each contributor holds copyright in their own work.

## Name

No trademark search was done. Search for "Zodrac" in the relevant countries before investing in branding.
