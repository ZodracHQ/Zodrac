# Platform, security and access

35 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| PLT-1 | **Simple Docker installation** | One file, guided first run | Memos, tududi, Kanboard, Tasks.md | Self-hosting is hard |
| PLT-2 | **Automatic, tested backups** | Daily, encrypted, restored in a test | tududi, Tasks.org | Losing years of work |
| PLT-3 | **Full export in open formats** | JSON, Markdown, CSV and iCal | tududi, Taskwarrior, Tasks.md | Lock-in |
| PLT-4 | **Installable web app** | Phone and desktop from one address | Memos, tududi, WeKan | Installing apps |
| PLT-5 | **Offline editing and sync** | Change anything without a network | Super Productivity, Taskwarrior, Tasks.org | Unreliable networks |
| PLT-6 | **Native mobile app** | iPhone and Android | Habitica, Tasks.org, Kan, Todoist | Reminders and speed |
| PLT-7 | **English and Arabic** | Both directions, mixed text | WeKan, Leantime, Redmine | Language barrier |
| PLT-8 | **Health page** | Sync, reminders, backup and AI in plain words | Proposed | Silent failure |
| PLT-9 | **Safe updates** | Backup first, and a way back | Redmine, Memos | Fear of updating |
| PLT-10 | **Demo data and first steps** | Learn by using, no long tour | Focalboard, Leantime | Empty screen |
| PLT-11 | **Command line and keyboard** | Fast for power users | Taskwarrior, Tasks.md, Dooit | Mouse work |
| PLT-12 | **Desktop app** | Quick capture and tray | Super Productivity, Todoist, Planify | Browser tabs |
| SEC-1 | **Sign-in with passkeys and two-factor** | Strong and simple | Kanboard, tududi, Vikunja | Stolen passwords |
| SEC-2 | **Devices and sessions** | See and end sign-ins | Common practice | Lost phone |
| SEC-3 | **One access layer** | The same rules for app, search, AI and export | Vikunja | Leaks by a forgotten route |
| SEC-4 | **Safe sharing** | Expiry, preview and withdrawal | Vikunja, Evernote | Oversharing |
| SEC-5 | **Limited access tokens** | By action and time | Vikunja, Kan | Broken integrations |
| SEC-6 | **Encryption of secrets and backups** | Keys kept apart | Super Productivity | Stolen files |
| SEC-7 | **Complete deletion** | Every person can erase everything | Common practice, legal need | Being trapped |
| SEC-8 | **Private vault** | Content even the server cannot read | Super Productivity, Evernote (in-note) | Very sensitive notes |
| ACC-1 | **Accessibility standard** | WCAG 2.2 AA and cognitive guidance | OpenProject, Leantime | Exclusion |
| ACC-2 | **Low-stimulation mode** | Less color, motion and count | Leantime | Visual overload |
| ACC-3 | **Reading settings** | Size, spacing and font | WeKan, Planify, Leantime | Reading fatigue |
| ACC-4 | **Keyboard and screen reader** | Every action | Tasks.md, OpenProject | No mouse |
| ACC-5 | **Module switches** | Unused parts stay hidden | Kanboard, Leantime | Too many choices |
| ACC-6 | **Plain wording** | No blame, no urgency tricks | Proposed | Shame |
| MOB-1 | **Phone app core** | Feed, capture, Now and resume, offline | Tasks.org, Super Productivity | Zodrac at hand |
| MOB-2 | **Share sheet** | From any phone app | Todoist, Apple Reminders | Copying |
| MOB-3 | **Widgets** | Now, capture and next event | Habitica, Tasks.org, TickTick | Out of sight, out of mind |
| MOB-4 | **Dependable local reminders** | Scheduled on the phone | Tasks.org, Apple Reminders | Lost connection |
| MOB-5 | **Apple Reminders inbox** | A chosen list flows into the feed | Apple Reminders | "Hey Siri" habits |
| MOB-6 | **Two-way Apple Reminders** | Chosen lists, both ways | No open-source example confirmed | Family uses Apple |
| MOB-7 | **Focus on the lock screen** | Live activity | Super Productivity (partly) | Losing the timer |
| MOB-8 | **Watch** | Capture and Now | Todoist, Tasks.org, Apple Reminders | Phone is a trap |
| MOB-9 | **Offline voice** | Transcribe on the device | Apple dictation | Privacy |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| PLT-1 | Medium | Must | None | Medium | MVP | A non-developer finishes in 30 minutes |
| PLT-2 | Medium | Must | PLT-1 | Medium | MVP | A monthly restore is checked without help |
| PLT-3 | Medium | Must | TSK-1 | Medium | MVP | Export and import into an empty server gives the same data |
| PLT-4 | Medium | Must | None | Medium | MVP | Starts offline; main screen in under one second on a mid-range phone |
| PLT-5 | High | Should | CAP-2 | Very large | V1 | Zero lost changes in random conflict tests |
| PLT-6 | High | Should | PLT-5 | Very large | V1 | See MOB items |
| PLT-7 | Medium | Should | ACC-1 | Medium | V1 | Reviewed by a native reader on every screen |
| PLT-8 | Medium | Should | PLT-2 | Small | V1 | Each problem states what to do |
| PLT-9 | Low | Must | PLT-2 | Medium | MVP | Upgrade and return tested in every release |
| PLT-10 | High | Should | PLT-4 | Small | V1 | First useful capture in one minute |
| PLT-11 | Low | Could | EXT-1 | Medium | V2 | ? shows all keys |
| PLT-12 | Medium | Won't yet | PLT-4 | Large | Later | Only if the web app falls short |
| SEC-1 | Medium | Must | None | Medium | MVP | Recovery codes tested |
| SEC-2 | Medium | Must | SEC-1 | Small | MVP | Ends within one minute when online |
| SEC-3 | Low | Must | None | Large | MVP | Every route has an automated access test |
| SEC-4 | Low | Could | SEC-3 | Medium | V2 | Shows who can see it before sharing |
| SEC-5 | Low | Should | SEC-3 | Medium | V1 | Shown once; last use visible |
| SEC-6 | Low | Must | PLT-2 | Medium | MVP | A stolen backup alone cannot be read |
| SEC-7 | Medium | Must | FED-11 | Medium | MVP | Schedule for backups is stated |
| SEC-8 | Low | Won't yet | PLT-5 | Very large | Later | Says plainly what stops working |
| ACC-1 | High | Must | None | Medium | MVP | Automated checks and a manual test every release |
| ACC-2 | High | Must | ACC-1 | Small | MVP | Respects system settings |
| ACC-3 | High | Should | ACC-1 | Small | V1 | Works up to 200% without lost content |
| ACC-4 | Medium | Must | ACC-1 | Medium | MVP | All MVP tasks done without a mouse |
| ACC-5 | High | Must | None | Small | MVP | Seven or fewer controls on the first screen |
| ACC-6 | High | Must | None | Small | MVP | Every message reviewed against a word list |
| MOB-1 | High | Should | PLT-5 | Very large | V1 | Capture in two seconds from the icon |
| MOB-2 | High | Should | MOB-1 | Small | V1 | Saves without opening the app |
| MOB-3 | High | Should | MOB-1 | Medium | V2 | Hides sensitive text |
| MOB-4 | High | Should | MOB-1 | Medium | V1 | Rings with no network |
| MOB-5 | High | Should | MOB-1 | Medium | V1 | No duplicates after 100 repeated syncs |
| MOB-6 | Medium | Could | MOB-5 | Large | V2 | Fields that cannot sync are named on screen |
| MOB-7 | High | Could | FOC-1, MOB-1 | Medium | V2 | Ends when the session ends |
| MOB-8 | Medium | Won't yet | MOB-1 | Large | Later | After phone use is proven |
| MOB-9 | High | Could | CAP-4 | Large | V2 | Works in airplane mode for supported languages |
