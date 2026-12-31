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
| `figment_buy_credit` | Returns a Stripe payment link for Figment credit. You pay on the Stripe page. |
| `figment_start_mac` | Orders a new Mac. It uses prepaid Figment credit. |
| `figment_get_mac` | Shows the state and the cost of a Mac. |
| `figment_get_mac_access` | Returns the SSH address of a Mac, and on request a one-time link to its screen and its login name and password. |
| `figment_stop_mac` | Stops a Mac. A new agent Mac and its files are deleted 24 hours later, unless you approve paid storage. |
| `figment_resume_mac` | Starts a stopped Mac again. It uses prepaid credit. An Apple Silicon Mac stopped for more than 24 hours can be in our archive (`status: "archived"`): its files stay, and `start_takes_minutes` says how long its start takes. |
| `figment_set_auto_stop` | Changes after how many idle minutes a Mac stops, or turns that stop off. |
| `figment_list_ssh_keys`, `figment_add_ssh_key`, `figment_remove_ssh_key` | The saved SSH public keys of the account. Each new Mac accepts them. |
| `figment_install_ssh_keys` | Installs the saved SSH public keys on a Mac that already runs. |
| `figment_send_feedback`, `figment_get_feedback_reply` | Optional fault report to Figment, and its answer. |

## What Claude can do in your name

- **Order a Mac.** Claude shows you the plan and the price first. The order needs your approval, and your acceptance of the
  Figment terms and of Apple's macOS licence.
- **Use your Figment credit.** An order, a start and paid storage use credit. A running hourly Mac uses credit until it stops.
- **Stop a Mac.** A stop can lead to the deletion of the Mac and its files: a new agent Mac is deleted 24 hours after Claude
  stops it, unless you approve paid storage. The answer has the time in `delete_at`. A start before that time keeps the Mac.
- **Work on the rented Mac.** Claude can get the login of the Mac, copy your project to it and run commands there.
- **Make an agent account** at Figment, with a name for the agent. An email address is optional.
- **Send a fault report** to Figment, only when you ask. See "Feedback".

Claude cannot delete a Mac at once, change your spending limit, or pay another person or company. The plugin does not send
messages and does not publish anything.

## Cost and payment

The plugin is free. A Mac costs money. Pay as you go from prepaid credit. The first credit payment is at least $25, also when the Mac costs less.
Unused credit stays on the account and is not refundable. Live prices: https://figment.so/api/agent/v1/offer?view=prices

- **You pay, on a page of Stripe or Figment.** The plugin has no card, no wallet and no payment token, and it never asks for a card
  number. `figment_buy_credit` only returns the link. One payment through that link is at most 500 US dollars.
- **Only Figment is paid.** The credit is in US dollars. It pays for Macs at Figment and for nothing else. It cannot go to another payee.
- **The prices are fixed by Figment.** Claude chooses a plan from the list, and never a payee. For a payment link it proposes the
  amount of credit, and you see that amount on the Stripe page before you pay.
- **You set a limit.** When you link the agent to your Figment account, you choose on figment.so how much credit it can use, in total
  and each month. You can end that at any time at https://figment.so/mac-hosting/agents
- **Automatic top-ups are off** unless you agree to them on the payment page or on figment.so. When they are on, Figment charges
  your card again when the credit is low, up to the monthly limit that you see there. You can turn them off.
- **A stopped Mac** is kept for 24 hours at no charge. If you approve paid storage, each later day costs 1/4 of the daily price.

You can delete a Mac in the dashboard: https://figment.so/mac-hosting/account

## What the answers contain

The answers of the tools have the prices, the limits and the rules of the Mac plans, also of the plans that you can only order on
the website. When the credit does not cover an order, the answer has the
missing amount or the limit that stops it, and where you pay or change it. A payment always needs your approval. When no
Mac of a plan is free, the answer can name another Figment plan. The plugin has no other advertising.

## API key

You need no key to start. If you already have a Figment agent account, paste its key in the option **Figment API key**
when you enable the plugin. Claude Code keeps it in its credential store and sends it only to `https://figment.so/api/mcp`.
The plugin does not read a key from your environment or your files.

## Feedback

Feedback is optional. Claude sends it only when you ask to report a fault or a wish to Figment, and it shows you the exact
text first. The report goes to the Figment team, to repair the fault and to answer you. It is a short description of
the fault, at most 1,000 characters. It can also have the step that failed, the Mac, the plan, the name of the agent, and your email
address if you agree. It does not contain the conversation, a summary of it, logs or secrets. Figment logs the network
address and client type. No other tool sends a report.

## Data

The server receives the values that Claude passes to a tool, such as the plan, the Mac name and the account key. If you said where you
found Figment, Claude can add that when it makes the account. Figment keeps a usage log of the calls, with the network address. The files of
your project go to the rented Mac over SSH, and only when you ask for work there. Privacy policy: https://figment.so/privacy .
Terms: https://figment.so/terms

## Support

support@figment.so. Documentation: https://figment.so/mac-guide.md
