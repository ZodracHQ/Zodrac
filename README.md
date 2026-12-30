﷽

# Zodrac

### Your Personal AI Assistant

**Less distraction. More clarity. Better execution.**

> **Status: version 0.1, in review.** The personal side can be installed and tried.
> It is new and has not been reviewed by an outside developer. See the [build plan](./plan/README.md).

Zodrac is planned as an open-source, self-hosted personal AI assistant for people
with ADHD, demanding workloads, complex responsibilities, and multiple ongoing projects.

Its mission is to reduce cognitive overload, simplify daily organization, and help
people remember, prioritize, focus, and follow through on their commitments.

It is intended to bring tasks, notes, calendars, personal knowledge, and intelligent
automation together in one unified workspace.

## Why Zodrac?

Managing multiple responsibilities can become overwhelming, especially when information
is scattered across applications, tasks are forgotten, and interruptions break concentration.

Zodrac is being designed to help users:

- Capture thoughts and tasks instantly.
- Remember important commitments.
- Automatically organize unscheduled tasks.
- Reduce unnecessary distractions.
- Resume interrupted work.
- Understand what to do next.
- Keep personal and professional knowledge connected.
- Manage demanding workloads with greater clarity.

## Product Vision

Zodrac aims to become a personal and collaborative productivity platform for individuals,
families, professionals, teams, and organizations.

### Capabilities

| Implemented | Planned |
| --- | --- |
| Personal feed, where a post can lead to tasks | Phone app, and saving while offline |
| Undated tasks that always return | Notes and events from posts |
| Web app in English and Arabic | Zodrac Circle, a feed for companies and groups |
| Installation with one command, and a daily backup | Encrypted backups |
| | Personal knowledge management |
| | Independent notes and documents |
| | Smart scheduling and calendar synchronization |
| | Intelligent reminders |
| | ADHD-friendly focus modes |
| | Personal and organizational memory |
| | Project and activity management |
| | Habit and goal tracking |
| | Team collaboration |
| | Voice and natural language capture |
| | AI assistant integration, MCP server and client |
| | Workflow automation |
| | Cross-device synchronization |

Planned capabilities may change or be dropped as the research and user testing progress.

## Design Principles

- Minimize cognitive overload.
- Make capturing information effortless.
- Keep important tasks visible.
- Reduce unnecessary decisions.
- Design for interruption and recovery.
- Respect individual working styles.
- Protect user privacy and data ownership.
- Keep the core experience simple.

## Install

Needs a Linux computer with Docker.

```sh
git clone https://github.com/ZodracHQ/Zodrac.git && cd Zodrac
cp .env.example .env      # then fill in the three values
docker compose up -d --build
```

Then open http://localhost:3000. The [server guide](./plan/server.md) covers a public address, updates and backups.

## Build

- [Build plan](./plan/README.md), with the order of work and the open questions
- [Work items](./plan/work-items.md)
- [Backend and web app guide](./plan/backend.md), with how to run it for development
- [Server guide](./plan/server.md)

## Research

All research and planning documentation is in the [study directory](./study/).

- [Executive Summary](./study/EXECUTIVE-SUMMARY.md)
- [Research Overview](./study/README.md)
- [Research Plan](./study/PLAN.md)
- [Research Progress](./study/PROGRESS.md)
- [Competitive Analysis](./study/02-competitors/)
- [Application Profiles](./study/02-competitors/apps/) and [Total Screenshots](./study/Total%20Screenshots/)
- [Memos Deep Dive](./study/03-memos/)
- [The Feed](./study/16-feed/)
- [Foundation Decision Matrix](./study/05-build-approaches/decision-matrix.md)
- [Feature Catalog](./study/04-feature-catalog/)
- [Technology Stack](./study/11-architecture/technology-stack.md)
- [Component Inventory](./study/05-build-approaches/component-inventory.md)
- [Apple Integration](./study/07-calendar-reminders-focus/apple-integration.md)
- [ADHD and High Workload](./study/20-adhd-and-high-workload/)
- [Product Roadmap](./study/13-roadmap/)
- [Risk Register](./study/17-risk-register/)

The preliminary direction is an independent core with selective reuse of compatible open-source parts. It is not a final architecture approval.

Zodrac is a productivity project. It is not a medical device and does not diagnose or treat ADHD.

## Founder

Founded by [Husam Safari](https://github.com/HusamSafari).

## Website

https://zodrac.com

## License

[MIT License](./LICENSE)
