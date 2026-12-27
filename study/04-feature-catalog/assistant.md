# Assistant and automation

20 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| AI-1 | **Choice of provider, including local** | None, local or cloud, by feature | Memos, tududi, OpenProject | Privacy and cost |
| AI-2 | **Suggestions with preview and undo** | Nothing changes silently | Todoist, Huly | Loss of control |
| AI-3 | **Readable personal memory** | Facts with source and date, all editable | Seshat, Evernote | Repeating oneself |
| AI-4 | **MCP server** | Outside assistants use Zodrac safely | Vikunja, OpenProject, Todoist, Any.do, Google Tasks, tududi, Memos | Copying to an assistant |
| AI-5 | **MCP client** | Zodrac uses approved outside tools | No reviewed project confirmed | Many tools |
| AI-6 | **Signed webhooks** | Tell other systems about changes | Plane, Vikunja, Memos, tududi | Integration |
| AI-7 | **Automation rules** | "When this, do that" in short sentences | Kanboard, WeKan, Todoist | Repeated chores |
| AI-8 | **Break work into steps** | Suggests a first step and a few more | Todoist, Any.do, Goblin Tools | Vague tasks |
| AI-9 | **Spending limits** | Monthly limit by feature | Proposed | Surprise bills |
| AI-10 | **Assistant history** | What it read, suggested and changed | Proposed | Trust |
| AI-11 | **Local-only spaces** | Content that never leaves the server | Proposed | Sensitive life areas |
| AI-12 | **Tool permission presets** | Read only, capture only, or full | Vikunja | Over-powerful access |
| AI-13 | **Bot identities** | Automated changes have their own name | Vikunja | "Who did this?" |
| AI-14 | **Conversation with the assistant** | Ask, plan and correct in words | Evernote, TickTick, tududi | Learning screens |
| AI-15 | **Inbox sorting help** | Suggests project, tag and duplicates | tududi, Todoist | Sorting is a chore |
| AI-16 | **Rewrite in my tone** | Drafts short messages | Leantime, Goblin Tools | Hard messages are avoided |
| AI-17 | **Weekly summary** | What happened, in one minute | TickTick, Leantime | No sense of progress |
| EXT-1 | **Public API** | Everything the app can do, documented | Vikunja, Plane, Memos, OpenProject | Closed data |
| EXT-2 | **Plugins** | Small additions with limited permissions | Super Productivity, Kanboard, Redmine | Special needs |
| EXT-3 | **Themes** | Colors and density | Super Productivity, Dooit, TickTick | Comfort |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| AI-1 | Medium | Should | None | Medium | V1 | Shows what is sent before first use; works with none |
| AI-2 | High | Should | AI-1 | Medium | V1 | Zero silent changes in tests |
| AI-3 | High | Should | FED-2, AI-1 | Large | V1 | Every fact opens its source; forget is complete |
| AI-4 | Medium | Should | SEC-5 | Medium | V1 | Works with two different clients; capture-only access available |
| AI-5 | Medium | Could | AI-2 | Large | V2 | Owner approves each server and tool |
| AI-6 | Low | Should | SEC-5 | Small | V1 | Signed, retried, private networks blocked |
| AI-7 | Medium | Could | AI-6 | Large | V2 | Ten rules to start; every run is logged and reversible |
| AI-8 | High | Should | AI-2, TSK-3 | Medium | V1 | Rated useful by 70% of testers |
| AI-9 | Medium | Should | AI-1 | Small | V1 | Stops at the limit and falls back to plain rules |
| AI-10 | Medium | Should | AI-2 | Medium | V1 | Kept for 90 days by default; exportable |
| AI-11 | Medium | Should | AI-1 | Medium | V1 | Automated test finds zero outside calls |
| AI-12 | Medium | Should | AI-4 | Small | V1 | Capture-only is the default |
| AI-13 | Low | Could | AI-4 | Small | V2 | Shown in every history |
| AI-14 | Medium | Could | AI-2, NOT-16 | Large | V2 | Every answer links to its sources |
| AI-15 | High | Should | AI-2 | Medium | V1 | Accept all or some in one action |
| AI-16 | Medium | Could | AI-1 | Small | V2 | Never sent automatically |
| AI-17 | High | Could | PLN-9 | Medium | V2 | Starts with what was done; sources linked |
| EXT-1 | Low | Should | SEC-5 | Large | V1 | The web app uses the same API; versions are announced |
| EXT-2 | Low | Could | EXT-1 | Very large | Later | A plugin cannot read what it was not granted |
| EXT-3 | Medium | Could | ACC-1 | Small | V2 | Contrast is checked automatically |
