# Families, teams and organizations

16 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| TEA-1 | **Shared spaces with roles** | Separate places for people who share | Memos, Vikunja, Huly | Mixed lives |
| TEA-2 | **Assign and hand over** | A request with context | tududi, OpenProject, Any.do | Work arrives without explanation |
| TEA-3 | **Members without email** | For children and relatives | tududi | Not everyone has email |
| TEA-4 | **Organizational memory** | Shared decisions and procedures | Huly, OpenProject, Redmine | Knowledge leaves with people |
| TEA-5 | **Private and shared reports** | Personal insight, team progress | Kanboard, Redmine, tududi | Unclear progress |
| TEA-6 | **Mentions** | Point someone to an item | Most team applications | Missed questions |
| TEA-7 | **Guests** | Limited access to one project | Plane, Kan, Twist | Outside helpers |
| TEA-8 | **Share links** | A link with an expiry | Vikunja, Focalboard | Quick sharing |
| TEA-9 | **Direct messages and chat** | Live conversation | Huly, Twist | Several apps |
| TEA-10 | **Workload view** | Team load against time | OpenProject | Overload is hidden |
| TEA-11 | **Shared challenges** | Optional group goals | Habitica | Motivation alone |
| TEA-12 | **Approvals** | Accept or return work | Huly, OpenProject | Formal sign-off |
| ENT-1 | **Single sign-on** | OpenID Connect first | Vikunja, WeKan, OpenProject | Many passwords |
| ENT-2 | **Audit, provisioning and retention** | Control for organizations | OpenProject, Huly | Compliance |
| ENT-3 | **Organization isolation** | Data separated by organization | Memos, tududi (both limited) | Leaks between clients |
| ENT-4 | **Admin without content access** | Manage accounts, not read private items | Proposed | Fear of being watched |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| TEA-1 | Medium | Could | SEC-3 | Very large | V2 | Access tests for every role and route |
| TEA-2 | High | Could | TEA-1 | Medium | V2 | The receiver can accept, ask or decline |
| TEA-3 | Low | Could | TEA-1 | Medium | V2 | Managed by an adult |
| TEA-4 | Low | Won't yet | TEA-1, AI-3 | Large | Later | Never filled from personal spaces |
| TEA-5 | Medium | Could | FOC-7 | Medium | V2 | No ranking of people |
| TEA-6 | Low | Could | TEA-1 | Small | V2 | Only reaches people with access |
| TEA-7 | Low | Could | TEA-1 | Medium | V2 | Sees nothing outside the project |
| TEA-8 | Low | Could | SEC-4 | Small | V2 | Expires by default; can be withdrawn |
| TEA-9 | Low | Won't yet | TEA-1 | Very large | Later | Not planned: chat adds interruption |
| TEA-10 | Medium | Could | PLN-3 | Large | V2 | By team, or by person with consent |
| TEA-11 | Medium | Won't yet | HAB-1 | Medium | Later | No public ranking |
| TEA-12 | Low | Won't yet | TEA-2 | Medium | Later | Only on demand |
| ENT-1 | Low | Could | SEC-1 | Medium | V2 | Works with two common providers |
| ENT-2 | Low | Won't yet | ENT-1 | Large | Later | Agreed with a real customer first |
| ENT-3 | Low | Could | TEA-1 | Large | V2 | One installation each at first; row rules inside |
| ENT-4 | High | Must | SEC-3 | Medium | MVP | Interface and API refuse; limits stated honestly |
