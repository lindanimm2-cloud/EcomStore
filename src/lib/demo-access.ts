export const DEMO_ACCESS_COOKIE = "aheers_demo_access";

export const DEMO_ACCESS_CODE_HASH =
  process.env.AHEERS_DEMO_ACCESS_CODE_HASH ??
  "be3ab050141fb4ae44068d03ecebbad4da803fe65676615b3057c589dc518abb";

export const DEMO_ACCESS_TOKEN =
  process.env.AHEERS_DEMO_ACCESS_TOKEN ??
  "bc5c1ec30b2cd7163b34480ff886ac0930712c886b3ee3f5800ee36cc8780c7a";

export async function hashAccessCode(code: string): Promise<string> {
  const data = new TextEncoder().encode(code);
  const digest = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}
