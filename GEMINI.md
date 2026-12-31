# Figment Mac

Use the `figment` MCP tools when a task needs macOS and this machine is not a Mac: an Xcode build, the
iOS Simulator, `swift build` for macOS, Safari, a Mac app or AppleScript. Signs: "xcodebuild: command
not found", "requires macOS", "No such module 'UIKit'", or a request to build for iOS.

- Renting a Mac costs money. Ask your user first. Read prices with `figment_get_offer`; never quote a price
  from memory.
- A new Apple Silicon Mac has Apple's Command Line Tools (`git`, `clang`, `swift`). Xcode needs a one-time
  Apple sign-in by your user.
- Pay as you go from prepaid credit. The first credit payment is at least $25, also when the Mac costs less.
  Tell your user before they pay. `pay_as_you_go.first_payment` in the offer says what the first payment is.
- Steps: `figment_create_account` (keep the `api_key` secret), `figment_get_account` (give your user
  `claim.url`: they add credit and set your spending limit), `figment_start_mac`, `figment_get_mac` until `ready`, `figment_get_mac_access`, then SSH.
- `figment_stop_mac` stops the running charge. New agent VMs and their files expire after 24 hours.
  For paid storage set `retain_past_24_hours: true` with the user's approval. The first day is free.
  Each later day costs 1/4 of the daily price. Check `delete_at`. Use `figment_resume_mac` before
  the deadline to restart the same Mac.
- An Apple Silicon Mac stopped for more than 24 hours can be in our archive (`status: "archived"`). Its files stay, and
  `start_takes_minutes` says about how long its start takes. A new Mac is usually ready in less than a minute when a built Mac
  is free, but it has no files, and the archived Mac still costs its storage day until it is deleted.
- The skills in `skills/figment-mac` and `skills/needs-macos` have the full steps. Guide:
  https://figment.so/agents.md
- Never print the Mac password or the API key.
