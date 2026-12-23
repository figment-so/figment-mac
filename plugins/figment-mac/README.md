# Figment Mac for Claude

Rent a Mac in the cloud from [Figment](https://figment.so) when a task needs macOS and no Mac is available: an Xcode
build, the iOS Simulator, Safari, a Mac app or AppleScript. The plugin has one remote MCP server and two skills. It has
no hooks, no scripts and no program that runs on your computer.

## Install

```
/plugin install figment-mac --marketplace figment-so/figment-mac
```

## What is in the plugin

- **MCP server** `https://figment.so/api/mcp` (Streamable HTTP), operated by Figment.
- **Skill `figment-mac`**: how to rent a Mac, connect to it, stop it and start it again.
- **Skill `needs-macos`**: for a task on Linux or Windows that needs macOS, such as an iOS build. It says what a new
  Mac can run at once and what needs Xcode, then how to copy the project over SSH and bring the results back.

## Tools

| Tool | What it does |
| --- | --- |
| `figment_get_offer` | Shows the plans, the prices and what is available now. No key needed. |
| `figment_create_account` | Makes an agent account and returns its key once. |
| `figment_get_account` | Shows the credit, the Macs and the link that connects the agent to your Figment login. |
| `figment_buy_credit` | Returns a Stripe payment link. It takes no money by itself. |
| `figment_start_mac` | Orders a new Mac and pays for it from credit. |
| `figment_get_mac`, `figment_get_mac_access` | Show the state of a Mac, and its SSH address and screen link. |
| `figment_stop_mac`, `figment_resume_mac`, `figment_set_auto_stop` | Stop a Mac, start it again, and change its idle stop. |
| `figment_send_feedback`, `figment_get_feedback_reply` | Optional fault report to Figment, and its answer. |

## Cost

The plugin is free. A Mac costs money. Pay as you go from prepaid credit. The first credit payment is at least $25, also when the Mac costs less.
Claude asks you before it orders a Mac. You open the payment page and pay there: the plugin never asks for a card number.
Unused credit stays on the account and is not refundable. Live prices: https://figment.so/api/agent/v1/offer

New agent Macs are deleted 24 hours after they are stopped, unless you approve paid storage. You can delete a Mac in
the dashboard: https://figment.so/mac-hosting/account

## API key

You need no key to start. If you already have a Figment agent account, paste its key in the option **Figment API key**
when you enable the plugin. Claude Code keeps it in its credential store and sends it only to `https://figment.so/api/mcp`.
The plugin does not read a key from your environment or your files.

## Feedback

Feedback is optional. Claude sends it only when you ask to report a fault or a wish to Figment, and it shows you the exact
text first. The report is a short description of the fault. It does not contain the conversation, a summary of it, logs
or secrets. Figment logs the network address and client type.

## Data

The server receives the values that Claude passes to a tool, such as the plan, the Mac name and the account key. The files of
your project go to the rented Mac over SSH, and only when you ask for work there. Privacy policy: https://figment.so/privacy .
Terms: https://figment.so/terms

## Support

support@figment.so. Full guide: https://figment.so/agents.md
