# slack-auto-avatar

Picks a random image from a folder and sets it as your Slack profile picture.

## Setup

### 1. Install dependencies

```bash
bun install
```

### 2. Get a Slack token

You need a **User OAuth Token** (`xoxp-...`) with the `users.profile:write` scope.

1. Go to [api.slack.com/apps](https://api.slack.com/apps) and click **Create New App** > **From scratch**.
2. Give it a name (e.g. "Avatar Randomizer") and select your workspace.
3. In the sidebar, go to **OAuth & Permissions**.
4. Under **User Token Scopes**, click **Add an OAuth Scope** and add `users.profile:write`.
5. Scroll up and click **Install to Workspace**, then approve the permissions.
6. Copy the **User OAuth Token** that appears (starts with `xoxp-`).

### 3. Configure environment

Copy the example env file and paste your token:

```bash
cp .env.example .env
```

Then edit `.env`:

```
SLACK_TOKEN=xoxp-your-token-here
```

### 4. Add images

Drop `.jpg`, `.jpeg`, `.png`, or `.gif` files into the `avatars/` directory.

## Usage

```bash
bun start
```

This picks a random image from `avatars/` and uploads it as your Slack profile photo.

Set `AVATARS_DIR` to use a different folder:

```bash
AVATARS_DIR=./my-photos bun start
```
