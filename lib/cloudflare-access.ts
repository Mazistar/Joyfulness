import { env } from "cloudflare:workers";

// When the site runs on Cloudflare (not ChatGPT Sites), the ChatGPT identity
// headers are NOT set by any trusted proxy, so anyone could forge them.
// On Cloudflare we therefore ignore them and trust only a verified
// Cloudflare Access JWT. Without Access configured, nobody is an admin.

type AccessEnv = {
  DEPLOY_TARGET?: string;
  CF_ACCESS_TEAM_DOMAIN?: string; // e.g. "meshugaat.cloudflareaccess.com"
  CF_ACCESS_AUD?: string; // Application Audience (AUD) tag
};

const accessEnv = env as unknown as AccessEnv;

export function isCloudflareDeploy(): boolean {
  return accessEnv.DEPLOY_TARGET === "cloudflare";
}

type Jwk = JsonWebKey & { kid?: string };
let keyCache: { at: number; keys: Jwk[] } | null = null;

async function getKeys(team: string): Promise<Jwk[]> {
  if (keyCache && Date.now() - keyCache.at < 10 * 60_000) return keyCache.keys;
  const res = await fetch(`https://${team}/cdn-cgi/access/certs`);
  if (!res.ok) return [];
  const data = (await res.json()) as { keys?: Jwk[] };
  keyCache = { at: Date.now(), keys: data.keys ?? [] };
  return keyCache.keys;
}

function b64urlToBytes(value: string): Uint8Array<ArrayBuffer> {
  const b64 = value.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(value.length / 4) * 4, "=");
  const bin = atob(b64);
  // Backed by a plain ArrayBuffer, as WebCrypto's BufferSource type requires.
  const out = new Uint8Array(new ArrayBuffer(bin.length));
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

export async function verifiedAccessEmail(token: string | null): Promise<string | null> {
  const team = accessEnv.CF_ACCESS_TEAM_DOMAIN;
  const aud = accessEnv.CF_ACCESS_AUD;
  if (!token || !team || !aud) return null;
  try {
    const [h, p, s] = token.split(".");
    if (!h || !p || !s) return null;
    const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(h))) as { kid?: string; alg?: string };
    if (header.alg !== "RS256") return null;
    const jwk = (await getKeys(team)).find((k) => k.kid === header.kid);
    if (!jwk) return null;
    const key = await crypto.subtle.importKey("jwk", jwk, { name: "RSASSA-PKCS1-v1_5", hash: "SHA-256" }, false, ["verify"]);
    const ok = await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, b64urlToBytes(s), new TextEncoder().encode(`${h}.${p}`));
    if (!ok) return null;
    const claims = JSON.parse(new TextDecoder().decode(b64urlToBytes(p))) as {
      aud?: string | string[]; exp?: number; iss?: string; email?: string;
    };
    const auds = Array.isArray(claims.aud) ? claims.aud : [claims.aud];
    if (!auds.includes(aud)) return null;
    if (!claims.exp || claims.exp * 1000 < Date.now()) return null;
    if (claims.iss !== `https://${team}`) return null;
    return claims.email ?? null;
  } catch {
    return null;
  }
}
