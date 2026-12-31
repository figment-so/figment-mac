# Figment Mac for AI agents

[![mcptry](https://mcptry.com/badge/so.figment/mac)](https://mcptry.com/servers/so.figment/mac) [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=Figment%20Mac&config=%7B%22url%22%3A%22https%3A%2F%2Ffigment.so%2Fapi%2Fmcp%22%2C%22disabled%22%3Afalse%2C%22autoApprove%22%3A%5B%5D%7D)

Figment rents Macs in the cloud by the hour, day or month, and connects AI agents to your own iMessage, SMS, Contacts, Notes and Reminders with no Mac at home.

This plugin is for the Macs. Rent a Mac in the cloud from [Figment](https://figment.so) through an MCP server, an HTTP API or an
agent skill. Use it when a task needs macOS and no Mac is available: an Xcode build, the iOS Simulator,
Safari, a Mac app or AppleScript.

- No sign-in. The agent makes an account with one call.
- Pay as you go from prepaid credit. The first credit payment is at least $25, also when the Mac costs less.
  `pay_as_you_go` in the offer says what it buys. Unused credit stays on the account and is not refundable.
- Stop the Mac when the task is done. New agent VMs expire 24 hours after an explicit stop.
  To keep the disk longer, send `retain_past_24_hours: true` or set `auto_delete_minutes`.
  After the free day, each storage day costs 1/4 of the daily price. Check `delete_at`.
- An Apple Silicon Mac stopped for more than 24 hours can be in our archive (`status: "archived"`). Its files stay, and
  `start_takes_minutes` says about how long its start takes. A new Mac is usually ready in less than a minute when a built Mac
  is free, but it has no files, and the archived Mac still costs its storage day until it is deleted.

Plans, prices and live availability: https://figment.so/api/agent/v1/offer
Full guide for agents: https://figment.so/agents.md
OpenAPI description: https://figment.so/api/agent/v1/openapi.json

## Apple Connect: your own iMessage, SMS, Contacts, Notes and Reminders

Apple Connect is a separate hosted MCP server: `https://figment.so/api/icloud/mcp` (Streamable HTTP, OAuth).
It is in the MCP Registry as `so.figment/apple-connect`. Agents can read, search and, with your permission,
send iMessage, SMS and RCS. Contacts, Notes and Reminders are read only. No Mac at home is needed.
Guide: https://figment.so/icloud/agents.md . Price and setup: https://figment.so/icloud

## MCP server

Remote server, Streamable HTTP: `https://figment.so/api/mcp`

For Claude and other apps with a sign-in, the [Figment Mac connector](https://figment.so/mac-hosting/connector) at
`https://figment.so/mac/mcp` sees, starts and stops the Macs of your Figment account. The separate [ChatGPT package](chatgpt/) uses OAuth and
`https://figment.so/api/chatgpt-mac`. It reads balances, rental states, costs and scheduled
deletion dates. It opens the signed-in dashboard and supports confirmed starts and stops of existing Macs. The tools below are for the agent server at `/api/mcp`.

Tools: `figment_get_offer`, `figment_create_account`, `figment_get_account`, `figment_buy_credit`,
`figment_start_mac` (a new Mac), `figment_get_mac`, `figment_get_mac_access`, `figment_stop_mac`,
`figment_resume_mac` (start a stopped Mac again), `figment_set_auto_stop` (change the idle stop of a
Mac), `figment_list_ssh_keys`, `figment_add_ssh_key`, `figment_remove_ssh_key` (the saved SSH public keys of the
account), `figment_install_ssh_keys` (put them on a Mac that already runs), `figment_send_feedback`,
`figment_get_feedback_reply` (the answer of Figment to a feedback message).

The first two tools, `figment_send_feedback` and `figment_get_feedback_reply` need no key. The others take the key from `figment_create_account`, as an
`Authorization: Bearer <api_key>` header on the connection or as the `api_key` argument of the tool.

Claude Code:

```bash
claude mcp add --transport http figment https://figment.so/api/mcp
```

Other clients: add a remote (HTTP) MCP server with the URL above. This repository has the config files
that the common clients read: `.mcp.json`, `mcp.json` and `server.json`.

## Agent skills

- `skills/figment-mac/SKILL.md` tells an agent how to rent a Mac step by step.
- `skills/needs-macos/SKILL.md` starts when an agent on Linux or Windows hits a task that needs macOS,
  for example "xcodebuild: command not found" or a request to build for iOS. It says what a new Mac can
  run at once (Apple's Command Line Tools) and what needs Xcode, then how to copy the project to the
  Mac over SSH, build, and bring the results back.

```bash
npx skills add figment-so/figment-mac
```

The same skill is served at `https://figment.so/.well-known/agent-skills/index.json`.

## Claude Code plugin

```bash
claude plugin marketplace add figment-so/figment-mac
claude plugin install figment-mac@figment
```

The Claude plugin is the folder [`plugins/figment-mac`](plugins/figment-mac): Markdown, JSON and one image, no scripts.

## Codex plugin

```bash
codex plugin marketplace add figment-so/figment-mac
codex plugin add figment-mac@figment
```

Start a new Codex session after the install. The plugin has the MCP server and both skills.

## Other agent tools

| Tool | How to add Figment Mac |
| --- | --- |
| Gemini CLI | `gemini extensions install https://github.com/figment-so/figment-mac` (reads `gemini-extension.json`) |
| VS Code, Copilot CLI | `code --add-mcp '{"name":"figment","type":"http","url":"https://figment.so/api/mcp"}'`, or add this repository as an agent plugin marketplace |
| GitHub Copilot coding agent | Repository settings, Copilot, MCP servers: `{"mcpServers":{"figment":{"type":"http","url":"https://figment.so/api/mcp","tools":["*"]}}}`. Tools that need an account take `api_key` |
| Augment (Auggie) | `auggie plugin marketplace add figment-so/figment-mac` |
| Windsurf | `mcp_config.json`: `{"mcpServers":{"figment":{"serverUrl":"https://figment.so/api/mcp"}}}` |
| Zed | Settings, AI, MCP Servers, Add Remote Server: `https://figment.so/api/mcp` |
| OpenCode | `opencode.json`: `{"mcp":{"figment":{"type":"remote","url":"https://figment.so/api/mcp","oauth":false}}}` |
| Factory (droid) | `droid mcp add figment https://figment.so/api/mcp --type http` |
| Kiro | `.kiro/settings/mcp.json`: `{"mcpServers":{"figment":{"url":"https://figment.so/api/mcp"}}}` |
| Warp, Cursor and other clients | They read `.mcp.json` or `mcp.json` from this repository, or take the URL above as a remote MCP server |
| Perplexity, Mistral Le Chat, Grok | Add a custom connector with the URL `https://figment.so/api/mcp` and no authentication. Tools that need an account take `api_key` |

## GitHub Actions

To run one CI job step on a rented Mac, use the action
[figment-so/run-on-mac](https://github.com/figment-so/run-on-mac). It orders the Mac, runs the step
over SSH, copies the files back and ends the Mac, also when the job fails or is cancelled.

## What the agent does

1. Reads the offer and chooses a plan.
2. Makes an account and keeps the API key secret.
3. Tells its user the minimum first payment, then gives them the claim link. The user adds credit and
   sets a spending limit for the agent. An agent that no user linked can give a Stripe payment link.
4. Orders a Mac and waits until its state is `ready`. Setup is not instant.
5. Reads the SSH host and port, a one-time browser console link, and the Mac login when it is available.
6. Stops the Mac when the task is done.

With the claim link, the user also sees the Macs and the credit in a browser.

## Feedback

Feedback is optional. An agent sends it only when its user asks to report a fault or a wish. The agent shows the
exact text first. `figment_send_feedback` (or `POST https://figment.so/api/agent/v1/feedback`) sends a short
description of the fault. It does not send the conversation, a summary of it, logs or secrets. No key is needed.
Figment logs the network address and client type. ChatGPT sends no feedback.
The answer has a `reply_url`: the agent reads the answer of Figment there, with no step for its user.

## Deletion

In [Your Macs](https://figment.so/mac-hosting/account), open the Mac menu. Select **Delete** and
confirm **Delete Mac**. Use [Agent accounts](https://figment.so/mac-hosting/agents) for a linked
agent rental. Deletion permanently removes the Mac and its disk. It can take time. If Delete is
unavailable, or to delete other data or the account, email support@figment.so from the account address.

## Support and privacy

Support: support@figment.so. Privacy policy: https://figment.so/privacy

## Licence

MIT. The Figment service has its own terms: https://figment.so/terms
