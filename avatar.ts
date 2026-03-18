import { readdir } from "node:fs/promises";
import { join, extname } from "node:path";

const IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".gif"]);

export async function randomizeAvatar(): Promise<string> {
  const token = process.env.SLACK_TOKEN;
  if (!token) {
    throw new Error("SLACK_TOKEN environment variable is required");
  }

  const avatarsDir = process.env.AVATARS_DIR ?? "./avatars";

  const entries = await readdir(avatarsDir, { withFileTypes: true });
  const images = entries.filter(
    (e) => e.isFile() && IMAGE_EXTENSIONS.has(extname(e.name).toLowerCase())
  );

  if (images.length === 0) {
    throw new Error(`No image files found in ${avatarsDir}`);
  }

  const picked = images[Math.floor(Math.random() * images.length)]!;
  const filePath = join(avatarsDir, picked.name);

  const file = Bun.file(filePath);
  const blob = new Blob([await file.arrayBuffer()], { type: file.type });

  const form = new FormData();
  form.append("image", blob, picked.name);

  const response = await fetch("https://slack.com/api/users.setPhoto", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}` },
    body: form,
  });

  const result = (await response.json()) as { ok: boolean; error?: string };

  if (!result.ok) {
    throw new Error(`Slack API error: ${result.error}`);
  }

  return picked.name;
}
