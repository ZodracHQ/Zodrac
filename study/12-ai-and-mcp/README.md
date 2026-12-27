# AI and MCP

## Role

The assistant reduces typing, sorting and remembering. It does not run the person's life. Every feature must still work, more simply, with AI turned off.

| Job | Without AI | With AI |
| --- | --- | --- |
| Capture | Save text; read simple dates | Split speech or long text into items |
| Start | Type a first step | Suggest a first step |
| Plan | Rules choose from dates and importance | Draft a plan with reasons |
| Return | Review dates and rules | Better matching to time and context |
| Find | Word search | Search by meaning, answers with sources |
| Resume | Last place saved | Short summary of where things stood |

The return guarantee for undated tasks is ordinary code, never a model decision. It must work every day and be testable.

## Levels of autonomy

| Level | Examples | Approval |
| --- | --- | --- |
| Read | Search, summarize | None, inside the person's own access |
| Suggest | Dates, first step, plan draft | Accept or ignore |
| Change with undo | Apply an accepted plan | One action, undo available |
| Outside effect | Send a message, invite someone, edit a shared calendar | Confirm each time, showing exact content |
| Never | Delete permanently, change access, change security settings | Not available to AI |

This follows what participants in [Chen, Meng and Nie 2026](https://arxiv.org/pdf/2603.17258) asked for, and current security guidance to keep approval outside the model for high-impact actions ([OWASP LLM Top 10 2026 (via CSA)](https://cloudsecurityalliance.org/blog/2026/10/21/the-owasp-top-10-for-llm-applications-2026-what-changed-and-why-it-matters)).

## Providers

- The owner chooses: none, a local model through Ollama or a compatible server, or a cloud provider with their own key.
- Different jobs can use different models. Small local models may be enough for dates and tags, which needs testing.
- The interface shows which provider will receive data before the first use, and per feature.
- Private spaces can be marked "local only".
- Monthly spending limits stop runaway cost.

## Quality

Keep a test set, in English, Arabic and mixed text, with consent from contributors:

| Job | Measure | First target |
| --- | --- | --- |
| Split a brain dump | Items found, nothing invented | 90% found, under 2% invented |
| Dates | Exactly right | 95% |
| First step | Rated useful by people | 70% |
| Answers from notes | Correct, with a correct source | 90% |

Wording should be honest: "This might be a task" and not "I organized your life."

## MCP server

Lets assistants such as Claude or ChatGPT work with Zodrac.

- Begin with a small set: capture, search, read the plan, propose changes, complete a task, save a resume point. tududi has 65 tools and Memos has 18. A long list costs context and makes mistakes easier.
- Separate permissions for read, capture, change and share. Capture-only is a useful safe default.
- Changes from outside assistants appear in the person's history with their source.

The 2026-07-28 version of MCP is a major change. It removes sessions and the opening handshake, moves long-running tasks to an extension, and deprecates roots, sampling, logging and dynamic client registration ([MCP 2026-07-28 changes](https://modelcontextprotocol.io/specification/2026-07-28/changelog)). New work should target this version and use a maintained SDK.

## MCP client

Lets Zodrac use outside tools, such as email or files. It carries more risk, so it comes in version 2.

- Only servers approved by the owner, with each tool switched on separately.
- Text from outside is treated as data, never as instructions.
- An assistant that has read untrusted content cannot take outside actions without a fresh confirmation.
- Requests to private network addresses are blocked unless allowed. This and other attacks are described in [MCP security best practices](https://modelcontextprotocol.io/specification/draft/basic/security_best_practices).
