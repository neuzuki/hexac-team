HEXAC TEAM WEBSITE
Open index.html for the static site. Live Discord profiles require Cloudflare Pages Functions (deploy via Git integration or Wrangler, not static-only upload).
Set DISCORD_BOT_TOKEN as a server-side secret in Pages. Use an authorized Discord bot. Never put a token in team.js or HTML.
Set TEAM_IDS to a comma-separated list of approved member IDs. Edit team.js to configure the second member. The API exposes only display name, username, avatar, banner and accent color when Discord provides them. It does not fetch private information, presence or bio. If unavailable, cards use fallback text and default avatars.
Download links have not been supplied. Replace the download placeholder text in index.html with real links when available.
