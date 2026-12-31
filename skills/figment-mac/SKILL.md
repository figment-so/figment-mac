---
name: figment-mac
description: Rent a Mac in the cloud from Figment when a task needs macOS and no Mac is available - an Xcode build or archive, the iOS Simulator, Safari testing, a Mac app, or AppleScript. Covers prices, the agent account, the payment link for the user, ordering, access (SSH and browser console), and how to stop a Mac, start it again and delete it. Use it when the user asks for a Mac, a macOS VM, a cloud Mac or a Mac for an agent, or when a command fails because it needs macOS.
license: MIT
metadata:
  author: Figment
  homepage: https://figment.so/agents.md
---

# Rent a Mac from Figment

## What it costs

- **Pay as you go.** Hourly and daily Macs are pay as you go from prepaid credit. **The first credit payment is at least $25, also when the Mac costs less.** Say this before you send your user to pay.
- **What $25 buys.** About 166 hours of the Intel Mac VM, 62 hours of the Apple Silicon Mac VM or 31 hours of the Apple Silicon Mac VM 8 GB.
- **Credit that is left.** Unused credit stays on the account. It does not expire and is not refundable. Later credit payments can be smaller.
- **Prices, before tax.** Intel Mac VM $0.15 an hour or $2 a day; Apple Silicon Mac VM $0.40 an hour or $6 a day; Apple Silicon Mac VM 8 GB $0.80 an hour or $12 a day. Monthly plans are ordered on the website only.
- **Dedicated Macs.** Monthly, from $159, ordered on the website only. 24/7, 99.99% uptime. In stock: ready in minutes after payment. On order: up to 24 hours. The uptime figure is for Dedicated Macs only.
- **Who is paid.** Figment, and nobody else. The credit can only pay for Macs at Figment.
- **Setup time.** A new Mac VM is usually ready in 5 to 10 minutes. It can take longer when no prepared Mac is free.
- **Limits.** Xcode is not installed on a new Mac: your user signs in to Apple once to download it. Apple Account sign-in on the Mac and the Mac App Store need a Dedicated Mac. Figment does not back up a Mac.

## How it works

Figment rents Macs by the hour or by the day through an HTTP API and an MCP server. No sign-in is needed.
Your user pays for prepaid credit, and you spend that credit. Tell them the minimum first payment (above)
before you send them to pay.

The full guide is `https://figment.so/agents.md`. Read it when you need a detail that is not here.
Live plans, prices and availability are at `https://figment.so/api/agent/v1/offer`. Read the price there
before an order. `pay_as_you_go.say_to_your_user` is the sentence about the first payment.

Feedback is optional. Use `POST https://figment.so/api/agent/v1/feedback` (or `figment_send_feedback`)
only if your user asks you to report a fault or a wish to Figment. Send a short description of the
fault. Show the exact text and every optional field first, and get approval. Do not send the
conversation, a summary of it, logs or secrets. No key and no email are necessary. Figment logs the
network address and client type. The answer has a `reply_url`, where Figment can answer.

Your user already has an hourly, daily or monthly Mac on figment.so? Do not buy credit and do not
order a second Mac.
Give your user `claim.url` from `GET /account`. After they add your account to their login, the Mac is
in `owner_macs`, and `POST /macs/{id}/access` gives its SSH host, port and user name. It is read-only
for you; ask your user for the Mac login. If the Mac is not there, read `owner_macs_note`.

## Before you start

- Rent a Mac only when your user asked for one or agreed to it. Renting costs money.
- Tell your user the plan, the price for an hour or a day, and that setup is not instant.
- If the MCP server `https://figment.so/api/mcp` is connected, use its tools (`figment_get_offer`,
  `figment_create_account`, `figment_get_account`, `figment_buy_credit`, `figment_start_mac`,
  `figment_get_mac`, `figment_get_mac_access`, `figment_stop_mac`, `figment_resume_mac`,
  `figment_set_auto_stop`, `figment_list_ssh_keys`, `figment_add_ssh_key`, `figment_remove_ssh_key`,
  `figment_install_ssh_keys`, `figment_send_feedback`, `figment_get_feedback_reply`).
  `figment_start_mac` orders a new Mac; `figment_resume_mac` starts a stopped Mac again;
  `figment_set_auto_stop` changes the idle stop of a Mac. If not, use the HTTP API below.

## Steps

API base: `https://figment.so/api/agent/v1`. Send JSON. After step 2, send
the key of that account as a bearer token in the `Authorization` header.

1. **Prices.** `GET /offer`. Choose a plan id. Check `available_now`. `built_mac_free_now: true` means
   that a new Mac is usually ready in less than a minute; with `false` it must be built first (about 10 to 15 minutes).
2. **Account.** If you have no Figment API key yet: `POST /accounts` with `{"agent_name":"<your name>"}`.
   The answer has `api_key` one time. Keep it private and never commit it.
   Make one account and use it again. Do not make an account for each task.
3. **Credit.** `GET /account`. If `credit_cents` is too low, first tell your user the minimum first
   payment. Then give them `claim.url`. They sign in, add credit at `https://figment.so/mac-hosting/billing`
   if they need it, and choose **Use my credit** with a spending limit for you. Do not ask a user who
   already paid to pay again. An agent that no user linked can use `POST /credit` with
   `{"amount_cents": <cents>}` and an `Idempotency-Key` header, and give `checkout_url` to its user. Your user
   pays on the Stripe page, by card or another method that the page shows. No Figment tool or API call pays it. An amount that is too small answers
   `credit_amount_invalid` with `ask_for_cents` and a payment link for that amount. Read `GET /account`
   again until `credit_cents` rises. Do not say that the payment is complete before that.
4. **Order.** `POST /macs` with
   `{"plan":"<plan id>","period":"hourly","accept_terms":true,"authorization":"user_authorized"}` and a
   new `Idempotency-Key`. Send `accept_terms` and `authorization` only if your user agreed to the terms
   at `https://figment.so/terms` and allowed the rental. An order also accepts Apple's macOS software
   license agreement (`https://www.apple.com/legal/sla/`) for the account; tell your user.
   - For the plan `intel-vm`, `accept_terms` also accepts its compatibility limits; read its notice in
     the offer to your user first.
   - The plans `apple-silicon-vm` and `apple-silicon-vm-8gb` (more memory and storage) also need
     `"allocation_accepted":true`, `"allocation_revision"`, `"power_policy_revision"` and
     `"allocation_disclosure_version"`. Read the plan in the offer. Show its
     `allocation_disclosure.text` to your user first. Then send `allocation_profile.revision`,
     `allocation_profile.power_policy.revision` and `allocation_disclosure.version` of that plan in
     these fields. Each plan has its own values.
5. **Wait.** `GET /macs/{id}` at most once every 30 seconds until `state` is `ready`. Do not promise a
   start time. If the wait is long, tell your user and ask if they want to continue or stop.
6. **Access.** `POST /macs/{id}/access` with `{"console":true,"login":true}`. You get the SSH host,
   port and user name, a one-time link to the Mac screen in a browser, and the Mac login when it is
   available.
7. **Work.** Connect with SSH (`ssh -p <port> <username>@<host>`) and the Mac password, or open the
   console link in a browser. To use a key, save the public key one time with
   `POST /ssh-keys` (`{"public_key":"ssh-ed25519 ..."}`). Each new Mac of the account then accepts it when it
   is ready. `POST /macs/{id}/ssh-keys` installs the saved keys on a Mac that already runs. The guide has
   the details, and commands that do not print the password ("Use SSH from an agent").
8. **Stop.** `POST /macs/{id}/stop` when you pause or the task is done. The running charge stops.
   Save needed files before stopping. For new agent VMs, the default is permanent deletion 24 hours
   after an explicit API or MCP stop. Tell the user the deadline in `delete_at` and cost in `spent_cents`.
   To keep the disk, ask the user first. Send `{"retain_past_24_hours": true}` for paid storage, or
   `{"auto_delete_minutes": N}` for a duration. The first 24 hours are free. Each additional storage
   day costs 1/4 of the plan's daily price (`storage.price_per_day_cents`) from credit.
9. **Continue.** To continue, start the same Mac: `POST /macs/{id}/start`, then wait for `ready`
   and read `/access` again. When your user will not need the Mac again, stop it with
   `auto_delete_minutes: 0`. An Apple Silicon VM that was stopped for more than 24 hours can be in our
   archive: its files stay, and the start then takes about 30 minutes to 2 hours, depending on how full the disk is (`status: "restoring"`).
   Before the start, `GET /macs/{id}` shows `status: "archived"`, `start_takes_minutes` (the estimate for
   this Mac) and `start_note`. No compute charge starts before it runs. The other way is a new Mac:
   usually ready in less than a minute when a built Mac is free, else in about 15 minutes (`built_mac_free_now`
   in the offer says which), but without the files. It costs its normal price, and the archived Mac still costs its storage day until it is
   deleted. A stopped Mac counts in the limit of Macs for an agent.
   The API cannot delete a Mac: only your user can, in the dashboard (`links.manage` in the offer).

## Rules

- The Mac password and the API key are secrets. Do not print them in chat, logs or commits.
- An hourly Mac pays its first hour at the order; paid time starts when the Mac is ready, then it
  bills by the minute until it stops. A Mac with no
  idle stop (`auto_stop_minutes` is `null` or `0`) bills also when it is idle. A stop in the first
  hour costs one hour. Stop it when the task is done, or tell your user that it is still
  running and what it costs.
- Figment stops an hourly `apple-silicon-vm` or `apple-silicon-vm-8gb` Mac after 30 minutes
  without activity. Activity is an open SSH session, an open screen session, or work on the CPU.
  There is no warning. The charge stops and the Mac is kept, as after your own stop; the Mac then
  shows `state_reason: "idle_stopped"`, and a start continues it. To change the time, send
  `auto_stop_minutes` with the order (15 to 1440, or 0 for never), or
  `POST /macs/{id}/auto-stop` with `{"minutes": N}` later.
- When `agent_stop_default_minutes` is 1440, stop schedules permanent deletion in 24 hours.
  Restart or change the retention choice before `delete_at`. A retry with no options preserves it.
  Existing rentals, idle shutdowns and dashboard stops keep their own rules. Read the returned deadline.
- If the credit cannot pay a stopped Mac's day, the Mac is deleted 24 hours later. Figment emails
  your user before that.
- To continue work, start the stopped Mac again (`POST /macs/{id}/start`). Do not order a new Mac to
  continue your work: a new Mac does not have your files. `can_start` and `start_before` on the Mac
  say if and until when it can start.
- A start is charged when the Mac runs again. Hourly: inside an hour that is paid it costs nothing
  more; after it, a new first hour. Daily: inside the paid day it costs nothing; after it, a new day.
- The API and the MCP tools cannot delete a Mac. Your user deletes a Mac in the dashboard.
- If an order answers `402 credit_required`, ask your user for `minimum_purchase_cents`, not for the price
  of one hour. Or follow `customer_action` when the answer has it. Then send the same order again with the same
  `Idempotency-Key`.
- If `available_now` is false, the order is still taken and paid. The answer has `being_prepared: true`
  and `user_note`: tell your user that sentence. No ready time is given. The payment is taken at
  the order; the paid time starts when the Mac is ready. Send `no_wait: true` if your
  user does not accept a wait; the order then answers `not_available_now` with no payment.
- Do not promise instant setup or a refund of unused credit.
- With `claim.url` your user also sees the Macs and the credit in a browser.
- If something stops your task or is missing, tell your user. Do not send routine reports.
- Support: support@figment.so.
