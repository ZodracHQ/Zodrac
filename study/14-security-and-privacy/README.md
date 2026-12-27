# Security and Privacy

Zodrac would hold a person's commitments, contacts, habits and perhaps signs of a health condition. Privacy is part of the product, not an add-on.

## Data by sensitivity

| Class | Examples | Handling |
| --- | --- | --- |
| Highly sensitive | Memory, energy, focus history, habits, voice audio | Private to the person; excluded from AI, sharing and logs by default |
| Sensitive | Tasks, notes, contacts, calendar | Private by default; encrypted in transit and in backups |
| Operational | Sync status, errors | Short retention, no content |
| Secrets | Calendar and AI keys | Encrypted separately; never shown again after entry |

## Main threats

| Threat | Response |
| --- | --- |
| Lost or stolen device | Short sessions, device list, remote sign-out, local data cleared on sign-out |
| Server exposed on the internet | Safe defaults, passkeys or two-factor sign-in, rate limits, clear setup checks |
| Hidden instructions in email, web pages or shared notes | Outside text is data; approval outside the model; limited tools |
| Over-powerful access tokens | Narrow permissions, expiry, last-used date |
| Server tricked into calling private addresses | Block private networks for links, calendar feeds, webhooks and MCP |
| One member seeing another's private items | Access checked on the server for every read, with automated tests by role |
| Administrator curiosity | Administrators can manage accounts, not read private content in the interface |
| Lost data | Encrypted backups with restore tests |
| Harmful dependency | Locked versions, automated scanning, signed releases |

Prompt injection is ranked first in the 2026 OWASP list, and excessive agency third ([OWASP LLM Top 10 2026 (via CSA)](https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters)). Filters alone cannot remove prompt injection.

**An honest limit:** whoever runs the server can technically reach its database. End-to-end encryption would prevent this, but would also stop server-side search, reminders with content, and AI. The setup guide should say this plainly, especially for families and employers.

## Privacy rules

1. No telemetry by default. If offered, it is opt-in, documented and free of content.
2. No diagnosis is asked for, stored or inferred.
3. Export and full deletion are available to every user, not only administrators.
4. Deleted items leave backups on a stated schedule.
5. Notifications can hide their content on a locked screen.
6. Each AI feature states what is sent, and to whom.

## Legal points to check with a lawyer

- Data protection law for any hosted service, including the GDPR. Information that reveals ADHD may count as health data.
- Children's data in family accounts.
- Workplace monitoring rules.
- Health-related marketing claims and medical device rules.

A project that only publishes self-hosted software has different duties from one that hosts other people's data.

## Before a public release

Threat model review, automated access tests, dependency scan, outside security review, a `SECURITY.md` with a contact, and a practiced restore from backup.
