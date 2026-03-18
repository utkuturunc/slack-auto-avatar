import { Hono } from "hono";
import { CronJob } from "cron";
import { randomizeAvatar } from "./avatar.ts";

const app = new Hono();

app.post("/randomize", async (c) => {
  try {
    const name = await randomizeAvatar();
    return c.json({ ok: true, avatar: name });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return c.json({ ok: false, error: message }, 500);
  }
});

const cron = new CronJob(
  "0 6 * * *",
  async () => {
    try {
      const name = await randomizeAvatar();
      console.log(`[cron] Profile photo set to ${name}`);
    } catch (e) {
      console.error("[cron] Failed to randomize avatar:", e);
    }
  },
  null,
  true,
  "UTC",
);

process.on("SIGINT", () => {
  cron.stop();
  process.exit(0);
});

export default app;
