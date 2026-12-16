# Figment Mac for ChatGPT

Run `node chatgpt/build.mjs` from the repository root with Node 20 and zip installed.
The package ID is `figment-mac-status`. OpenAI binds the MCP URL to this ID.
The ZIP contains only the ChatGPT manifest, MCP configuration and logo. The root package
remains the agent connector for other clients.

Connect with OAuth. Select **Use my Figment account** for your own rentals. Reviewers
can select **Use sample Macs**, sign in with the supplied demo credentials and select
**Also allow Start and Stop** if shown. Select **Allow**. Each sample connection has independent fictional Macs and credit.

With `macs:read`, check credit, rental status, usage costs and deletion dates or get
a link to the signed-in Mac page. With `macs:power`, review the size and rate before
starting a stopped hourly or daily Mac with existing credit or paid time. Confirm a
stop only after saving your work. Figment schedules deletion of the Mac and disk
24 hours after stopping, or 7 days for older rentals, unless you restart it.
The tools cannot order a new Mac or buy credit.
Disconnect at [Figment Mac connections](https://figment.so/mac-hosting/connect/chatgpt).

To remove an eligible Mac and disk, open [Your Macs](https://figment.so/mac-hosting/account).
Open the Mac menu, select **Delete** and confirm **Delete Mac**. Deletion can take time.
For help, feedback, other data removal or account deletion, email support@figment.so.
See [Privacy and deletion](https://figment.so/privacy#chatgpt-mac).
