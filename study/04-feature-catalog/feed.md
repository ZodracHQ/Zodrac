# Feed

20 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| FED-1 | **Personal timeline with an end** | Posts by day, newest first, stopping at "You are up to date" | Memos, Taskbook | Notes and tasks live in separate places |
| FED-2 | **Records linked to the exact words** | Every record opens the words it came from | No complete example found | "Why is this on my list?" |
| FED-3 | **Threads, references, tags and reactions** | Continue a thought and connect posts | Memos, Twist, Huly | Follow-ups scatter |
| FED-4 | **Voice, image and document posts** | Any material can be a post | Memos, Evernote | Not every thought is text |
| FED-5 | **Suggested records from posts** | Quiet suggestions for tasks, events and more | Todoist Comms, tududi | Turning notes into actions is postponed |
| FED-6 | **Forgotten commitments** | Finds promises with no record or answer | Research only | Promises vanish |
| FED-7 | **Share a post with chosen people** | A post can be shown to named people | Memos, Twist | Copying to chat loses the source |
| FED-8 | **Separate family, team and organization feeds** | Each space has its own feed and rules | Memos, Huly, Twist | Work and home mix |
| FED-9 | **Many records from one post** | One post can lead to several tasks, events and people | Huly (partly) | A brain dump holds many things |
| FED-10 | **Post history** | Every version is kept and can be compared | Evernote, Huly | Edits destroy the original meaning |
| FED-11 | **Source deletion choices** | Hide, keep privately, or erase everywhere | Proposed | Privacy against context |
| FED-12 | **Retention rules** | A person can set how long posts are kept | Leantime, enterprise tools | Old text becomes a privacy risk |
| FED-13 | **Pin and save** | Keep a few posts at hand | Memos, Planify | Useful text sinks |
| FED-14 | **On this day and random look back** | An optional look at older posts | Memos | Old ideas are never seen again |
| FED-15 | **Conclude a thread** | End a discussion with a short written result | Twist | Decisions hide in long threads |
| FED-16 | **Choose who is told** | The writer picks who gets a notice; nobody by default | Twist | Everyone is interrupted |
| FED-17 | **Calm shared digest** | New shared posts arrive together | OpenProject, Twist | Constant alerts |
| FED-18 | **Activity log kept apart** | System events are stored but not mixed with posts | Redmine, OpenProject, Plane | Machine events bury human words |
| FED-19 | **Feed filters and saved views** | By tag, person, project, type and date | Memos, Redmine | Long feeds are hard to scan |
| FED-20 | **Decision records** | Mark a sentence as a decision, with reason and date | Huly, Leantime | "What did we agree?" |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| FED-1 | High | Must | CAP-1 | Medium | MVP | No ranking; no automatic endless loading |
| FED-2 | High | Must | FED-1, TSK-1 | Large | MVP | 100% of records made from posts open the right version and words |
| FED-3 | Medium | Should | FED-1 | Medium | V1 | A reply keeps its place in the thread and in time |
| FED-4 | Medium | Should | FED-1, NOT-3 | Medium | V1 | Files upload in the background and resume after failure |
| FED-5 | High | Should | AI-2, FED-2 | Large | V1 | 90% of planted items found, under 2% invented |
| FED-6 | High | Should | FED-5 | Large | V1 | Checks whether it is already done; shows original words; at most three a week |
| FED-7 | Medium | Could | TEA-1 | Medium | V2 | Removing access takes effect at once, in search and AI too |
| FED-8 | Medium | Could | TEA-1 | Large | V2 | No post crosses spaces without a confirmed copy |
| FED-9 | High | Must | FED-2 | Medium | MVP | A post with five records shows all five and their states |
| FED-10 | Medium | Should | FED-1 | Medium | V1 | Links keep pointing to the version they came from |
| FED-11 | Medium | Must | FED-2 | Medium | MVP | Erasing removes the text from search, AI and later backups, and records say "source erased" |
| FED-12 | Low | Could | FED-11 | Medium | V2 | Nothing is erased without prior notice; linked sources are listed first |
| FED-13 | Medium | Should | FED-1 | Small | V1 | Up to five pins by default |
| FED-14 | Medium | Could | FED-1 | Small | V2 | Off by default; never mixed into the timeline |
| FED-15 | Medium | Could | FED-3 | Small | V2 | The result is shown first and becomes a decision record |
| FED-16 | High | Should | FED-8 | Small | V2 | Large groups start with nobody selected |
| FED-17 | High | Should | FED-8, REM-1 | Medium | V2 | No alert for each post unless chosen |
| FED-18 | Medium | Must | FED-1 | Medium | MVP | The feed shows no system events unless opened |
| FED-19 | Medium | Should | FED-1 | Medium | V1 | An active filter always shows how much it hides |
| FED-20 | Medium | Should | FED-2 | Small | V1 | Decisions can be listed by project and opened at their source |
