# Capture

14 features. Part of the [feature catalog](./README.md), which explains the terms. **Nothing here is implemented.**

## What and why

| ID | Feature | Description | Seen in | Problem it answers |
| --- | --- | --- | --- | --- |
| CAP-1 | **Quick text inbox** | One box that saves plain text with no other choice | Memos, tududi, Todoist, Planify | Thoughts are lost while deciding where they go |
| CAP-2 | **Offline capture** | Posts are kept on the device and sent later | Memos, Super Productivity, Tasks.org | A poor connection loses the thought |
| CAP-3 | **Share from other apps** | Send a link, text or file into Zodrac | Todoist, Apple Reminders, Evernote | Copying between apps breaks attention |
| CAP-4 | **Voice to items** | Speak freely, then review separate suggested items | Todoist, TickTick, Any.do | Typing is too slow for a full head |
| CAP-5 | **Plain-language dates** | "Friday at 3" becomes a date, shown before saving | Todoist, tududi, Planify, Super Productivity | Date pickers add steps |
| CAP-6 | **Email and chat bot capture** | A private address or bot that creates posts | Todoist, Redmine, Any.do, tududi | Requests arrive in other places |
| CAP-7 | **Photo and document to items** | Read text in a picture and suggest items | Evernote, Todoist | Paper notes are forgotten |
| CAP-8 | **Several items at once** | A pasted list can become one post or many tasks | Todoist, Super Productivity | Entering a list one by one is tedious |
| CAP-9 | **Short codes while typing** | Typing # for tags, @ for people and + for projects | Todoist, Vikunja, Super Productivity | Mouse work slows fast typists |
| CAP-10 | **Global quick-add window** | Open capture from anywhere with a key | Planify, Todoist, Super Productivity | Switching windows loses the thought |
| CAP-11 | **Browser extension and web clip** | Save a page, selection or link | Evernote, Any.do, Todoist | Open tabs become a hidden to-do list |
| CAP-12 | **Draft protection** | Unfinished text survives closing | Memos | An interruption destroys half-written thoughts |
| CAP-13 | **Assistant and shortcut capture** | "Hey Siri" and similar, through a Shortcut or Reminders list | Apple Reminders | Hands are busy |
| CAP-14 | **Location, time and device on posts** | Optional facts stored with a post | Memos | "Where was I when I wrote this?" |

## Plan and acceptance

| ID | ADHD relevance | Priority | Needs | Complexity | Phase | Accepted when |
| --- | --- | --- | --- | --- | --- | --- |
| CAP-1 | High | Must | None | Small | MVP | Opening to saved in two interactions or fewer; empty fields never block saving |
| CAP-2 | High | Must | PLT-4 | Medium | MVP | Zero lost posts in 1,000 random offline and crash tests |
| CAP-3 | High | Must | CAP-1 | Medium | MVP | Works from Android and desktop browsers; iPhone uses a Shortcut until MOB-2 |
| CAP-4 | High | Should | CAP-1, AI-2 | Large | V1 | A 60-second recording gives a preview that can be corrected; audio kept or deleted by choice |
| CAP-5 | High | Must | CAP-1 | Medium | MVP | 95% exact on a fixed English test set; one tap to undo |
| CAP-6 | Medium | Should | CAP-1 | Medium | V1 | Only approved senders; replies confirm receipt |
| CAP-7 | Medium | Could | AI-2, NOT-3 | Large | V2 | Original image is kept; every suggestion shows its area of the image |
| CAP-8 | High | Should | CAP-1 | Small | V1 | A 20-line paste asks one question and is undone in one action |
| CAP-9 | Medium | Should | CAP-1 | Small | V1 | Codes are optional; unknown codes remain plain text |
| CAP-10 | High | Could | CAP-1 | Medium | V2 | Opens in under half a second on a desktop |
| CAP-11 | Medium | Could | CAP-3 | Medium | V2 | Saves title, address and selection without leaving the page |
| CAP-12 | High | Must | CAP-1 | Small | MVP | A draft returns after closing the app or restarting the device |
| CAP-13 | High | Should | SEC-5 | Medium | V1 | An item spoken to Siri arrives as a post within one sync |
| CAP-14 | Low | Could | CAP-1 | Small | Later | Off by default and removable |
