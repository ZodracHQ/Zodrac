# Risk Register

Reviewed on 27 December 2026. Likelihood and impact are judgments from 1 (low) to 5 (high). The score is their product. The founder is the default owner until roles are assigned.

## Risks that decide the project

| ID | Risk | L | I | Score | Early sign | Response |
| --- | --- | --- | --- | --- | --- | --- |
| RSK-01 | Scope grows before the core idea is proven | 5 | 5 | 25 | Work on V1 features before the MVP gate | Stage gates; the first slice is post, task, return and resume only |
| RSK-02 | No committed experienced developer or reviewer | 4 | 5 | 20 | AI-written changes merged without a named reviewer | Name one before stage 3, or choose a smaller scope |
| RSK-03 | Another app that people leave after two weeks | 4 | 5 | 20 | The founder stops using it daily | Founder use first, then outside testers, with clear stop rules |
| RSK-04 | Offline sync loses or duplicates data | 3 | 5 | 15 | A random conflict test fails | Prove it alone first; keep every operation; easy restore |
| RSK-05 | Founder-only testing misleads | 4 | 4 | 16 | Decisions are explained by "I like it" | Written measures; outside testers before the MVP is called complete |
| RSK-06 | Reminders do not arrive on iPhone | 4 | 4 | 16 | Missed items in the delivery log | Second channel; honest state display; native app in V1 |
| RSK-07 | Ten years of upkeep are not funded | 4 | 4 | 16 | Releases slow after launch | Few dependencies; decide on funding before public release |

## Product

| ID | Risk | L | I | Score | Response |
| --- | --- | --- | --- | --- | --- |
| RSK-08 | The feed becomes a new distraction | 3 | 4 | 12 | No ranking, no endless scroll, digest only; measure time spent |
| RSK-09 | Returning tasks feel like nagging | 3 | 4 | 12 | Three a day by default, adjustable, no blame; test it |
| RSK-10 | Medical or therapeutic claims | 2 | 5 | 10 | Wording review; no diagnosis, no treatment language |
| RSK-11 | The large feature list hides the idea | 4 | 3 | 12 | Seven or fewer controls; modules off by default |
| RSK-12 | A large company adds the same behaviors | 3 | 3 | 9 | Openness, privacy and the source link are harder to copy |

## Technical

| ID | Risk | L | I | Score | Response |
| --- | --- | --- | --- | --- | --- |
| RSK-13 | AI-written code that nobody understands | 4 | 4 | 16 | Small changes, strict tests, named reviewer, decision notes |
| RSK-14 | A harmful or abandoned package | 3 | 4 | 12 | Few direct packages, delay updates, replacement named for each |
| RSK-15 | Safari removes stored data | 3 | 4 | 12 | Send quickly, show unsent items, test on devices |
| RSK-16 | Calendar sync damages real calendars | 2 | 5 | 10 | Read first; three-way compare; limits on deletion |
| RSK-17 | Apple changes rules or interfaces | 4 | 3 | 12 | Small native modules behind our own interface; yearly review |
| RSK-18 | Costs of upgrading the phone framework | 4 | 3 | 12 | Rules kept outside the framework; one planned upgrade a year |
| RSK-19 | A failed update on a self-hosted server | 3 | 4 | 12 | Backup before migration; tested way back |

## Privacy, security and legal

| ID | Risk | L | I | Score | Response |
| --- | --- | --- | --- | --- | --- |
| RSK-20 | A private post reaches the wrong person | 2 | 5 | 10 | One access layer, tests for each role, row rules, outside review |
| RSK-21 | Instructions hidden in outside text control the assistant | 4 | 4 | 16 | Suggest only; no outside action after untrusted text without confirmation |
| RSK-22 | Personal data sent to an AI provider by surprise | 3 | 4 | 12 | Off by default; shows what is sent; local-only spaces |
| RSK-23 | Copied code breaks a license | 2 | 4 | 8 | Automatic checks; no AGPL or GPL code; clean written requirements |
| RSK-24 | Data protection duties of a hosted service | 3 | 4 | 12 | Self-hosted first; legal advice before hosting for others |
| RSK-25 | The name conflicts with a trademark | 2 | 4 | 8 | Search before spending on branding |

## Dependence

| ID | Risk | L | I | Score | Response |
| --- | --- | --- | --- | --- | --- |
| RSK-26 | A single maintainer stops | 4 | 5 | 20 | Second maintainer as a goal for V1; decisions and releases documented |
| RSK-27 | The push relay becomes a permanent duty | 3 | 3 | 9 | Encrypted IDs only; optional; the product works without it |
| RSK-28 | AI provider prices or terms change | 4 | 2 | 8 | Any provider, or none |

## Evidence risks in this study

| ID | Risk | L | I | Score | Response |
| --- | --- | --- | --- | --- | --- |
| RSK-29 | No product was run, so descriptions may be wrong | 3 | 3 | 9 | Try the three nearest products briefly, if approved |
| RSK-30 | One reviewer gave every score | 4 | 3 | 12 | Ask an experienced developer for a second opinion |
| RSK-31 | Effort estimates are wrong | 4 | 4 | 16 | Measure the proof stage, then estimate again |

Review this register at every stage gate. A risk of 15 or more needs a named owner and a date.
