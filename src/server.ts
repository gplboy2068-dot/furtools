import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

import { setWorkerEnv } from "./lib/cloudflare-context";
import { FALLBACK_FOODS } from "./data/fallback-foods";
import { FALLBACK_BREEDS } from "./data/fallback-breeds";
import {
  applyBreedImageOverrides,
  BREED_ASSET_KEY_OVERRIDES,
} from "./lib/breed-image-overrides";

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const cfEnv =
      env ||
      (globalThis as any).__env__ ||
      (globalThis as any).__CF_ENV__ ||
      (request as any)?.runtime?.cloudflare?.env;
    setWorkerEnv(cfEnv);

    const url = new URL(request.url);

    // Canonical Domain 301 Redirect:
    // Seamlessly redirect any traffic hitting the *.workers.dev subdomain
    // to the official primary domain https://www.furtools.com
    if (url.hostname.endsWith(".workers.dev")) {
      const target = new URL(request.url);
      target.hostname = "www.furtools.com";
      target.protocol = "https:";
      target.port = "";
      return Response.redirect(target.toString(), 301);
    }

    // Legacy URL 301 redirects (GSC "Not found (404)" cleanup, 2026-11-09):
    // - /tools/pet-emergency-kit-guide: the guide is a blog post; old links and
    //   Google still chase it under /tools/ where it 404s.
    // - /tools/paw-licking-causes: a long-removed tool URL; the symptom checker
    //   is the closest live equivalent (paw licking is a symptom it covers).
    // 2026-12-25 GSC cleanup (258-URL drilldown; the rest was /assets/*.js
    // and route-pattern junk where 404 is correct):
    // - /tools/wet-vs-dry-cat-food: comparison lives as a blog post.
    // - /tools/rabbit-litter-box-size: covered by the rabbit litter boxes review.
    // - /foods/crab-cakes: no such food page; crab is the closest live page.
    // - /en, /de, /ar: bare locale roots with no pages behind them.
    const LEGACY_REDIRECTS: Record<string, string> = {
      "/tools/pet-emergency-kit-guide": "/blog/pet-emergency-kit-guide",
      "/tools/paw-licking-causes": "/tools/pet-symptom-checker",
      "/tools/wet-vs-dry-cat-food": "/blog/wet-vs-dry-cat-food",
      "/tools/rabbit-litter-box-size": "/reviews/best-rabbit-litter-boxes",
      "/foods/crab-cakes": "/foods/crab",
      "/en": "/",
      "/de": "/",
      "/ar": "/",
    };
    const legacyTarget = LEGACY_REDIRECTS[url.pathname];
    if (legacyTarget) {
      return Response.redirect(new URL(legacyTarget, url.origin).toString(), 301);
    }

    // Direct Google Auth Verification Endpoint
    if (url.pathname === "/api/auth/google-verify" && request.method === "POST") {
      try {
        const body = (await request.json()) as { credential?: string };
        const credential = body?.credential;
        if (!credential) {
          return new Response(JSON.stringify({ success: false, error: "Missing credential" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }

        const verifyRes = await fetch(
          `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
        );
        const logVerify = async (ok: boolean, detail: string) => {
          try {
            const { getD1 } = await import("./lib/cloudflare-context");
            const vdb = getD1();
            if (vdb) {
              await vdb.prepare("CREATE TABLE IF NOT EXISTS auth_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT DEFAULT (datetime('now')), source TEXT, ok INTEGER, detail TEXT)").run();
              await vdb.prepare("INSERT INTO auth_attempts (source, ok, detail) VALUES ('google-verify', ?, ?)").bind(ok ? 1 : 0, detail.slice(0, 300)).run();
            }
          } catch { /* logging must never break login */ }
        };
        if (!verifyRes.ok) {
          await logVerify(false, `tokeninfo status ${verifyRes.status}`);
          return new Response(JSON.stringify({ success: false, error: "Invalid Google token" }), {
            status: 401,
            headers: { "content-type": "application/json" },
          });
        }

        const info = (await verifyRes.json()) as any;
        await logVerify(true, `email=${info.email || "?"} aud=${info.aud || "?"}`);
        const user = {
          googleId: info.sub,
          email: info.email,
          name: info.name || info.email,
          picture: info.picture || "",
          givenName: info.given_name || "",
          familyName: info.family_name || "",
          emailVerified: info.email_verified === "true" || info.email_verified === true,
        };

        return new Response(JSON.stringify({ success: true, user }), {
          headers: { "content-type": "application/json" },
        });
      } catch (err: any) {
        return new Response(
          JSON.stringify({ success: false, error: err?.message || "Verification failed" }),
          { status: 500, headers: { "content-type": "application/json" } }
        );
      }
    }

    // Fast-path API: D1 Auth (signup / signin / signout / session / google / bootstrap-admin)
    if (url.pathname.startsWith("/api/auth/d1/")) {
      const jsonRes = (body: unknown, status = 200) =>
        new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
      try {
        const { getD1 } = await import("./lib/cloudflare-context");
        const db = getD1();
        if (!db) return jsonRes({ error: "Database not available" }, 500);

        const ensureTables = async () => {
          await db.prepare("CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, password_hash TEXT, google_id TEXT, display_name TEXT, avatar_url TEXT, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))").run();
          await db.prepare("CREATE TABLE IF NOT EXISTS auth_sessions (token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at TEXT NOT NULL, created_at TEXT DEFAULT (datetime('now')))").run();
          await db.prepare("CREATE TABLE IF NOT EXISTS profiles (id TEXT PRIMARY KEY, display_name TEXT, avatar_url TEXT, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))").run();
          await db.prepare("CREATE TABLE IF NOT EXISTS user_roles (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, role TEXT NOT NULL DEFAULT 'user', created_at TEXT DEFAULT (datetime('now')))").run();
          await db.prepare("CREATE TABLE IF NOT EXISTS auth_attempts (id INTEGER PRIMARY KEY AUTOINCREMENT, at TEXT DEFAULT (datetime('now')), source TEXT, ok INTEGER, detail TEXT)").run();
        };
        const logAttempt = async (source: string, ok: boolean, detail: string) => {
          try { await db.prepare("INSERT INTO auth_attempts (source, ok, detail) VALUES (?, ?, ?)").bind(source, ok ? 1 : 0, String(detail).slice(0, 300)).run(); } catch { /* never break login */ }
        };
        await ensureTables();

        const sha256Hex = async (text: string) => {
          const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
          return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
        };
        const randomHex = (bytes: number) =>
          Array.from(crypto.getRandomValues(new Uint8Array(bytes))).map((b) => b.toString(16).padStart(2, "0")).join("");
        const b64encode = (buf: ArrayBuffer | Uint8Array) => {
          const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
          let s = ""; for (const b of bytes) s += String.fromCharCode(b);
          return btoa(s);
        };
        const b64decode = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
        const hashPassword = async (password: string) => {
          const salt = crypto.getRandomValues(new Uint8Array(16));
          const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
          const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt as BufferSource, iterations: 100000, hash: "SHA-256" }, keyMaterial, 256);
          return `pbkdf2$100000$${b64encode(salt)}$${b64encode(bits)}`;
        };
        const verifyPassword = async (password: string, stored: string) => {
          try {
            const [, iterStr, saltB64, hashB64] = stored.split("$");
            const keyMaterial = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
            const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt: b64decode(saltB64) as BufferSource, iterations: parseInt(iterStr, 10) || 100000, hash: "SHA-256" }, keyMaterial, 256);
            const expected = b64decode(hashB64);
            const actual = new Uint8Array(bits);
            if (expected.length !== actual.length) return false;
            let diff = 0; for (let i = 0; i < expected.length; i++) diff |= expected[i] ^ actual[i];
            return diff === 0;
          } catch { return false; }
        };
        // Deterministic UUID for Google users — must match googleIdToUuid() in src/lib/custom-google-auth.ts
        const googleIdToUuid = (input: string) => {
          let hash = 0;
          for (let i = 0; i < input.length; i++) { const ch = input.charCodeAt(i); hash = ((hash << 5) - hash) + ch; hash |= 0; }
          const hex = Math.abs(hash).toString(16).padStart(8, "0");
          const full = (hex + hex + hex + hex).slice(0, 32);
          return `${full.slice(0, 8)}-${full.slice(8, 12)}-4${full.slice(13, 16)}-a${full.slice(17, 20)}-${full.slice(20, 32)}`;
        };
        const upsertProfileRole = async (userId: string, name: string, avatar: string) => {
          await db.prepare("INSERT INTO profiles (id, display_name, avatar_url) VALUES (?, ?, ?) ON CONFLICT(id) DO UPDATE SET display_name = excluded.display_name, avatar_url = excluded.avatar_url, updated_at = datetime('now')").bind(userId, name || null, avatar || null).run();
          const existing = await db.prepare("SELECT id FROM user_roles WHERE user_id = ? LIMIT 1").bind(userId).first();
          if (!existing) await db.prepare("INSERT INTO user_roles (id, user_id, role) VALUES (?, ?, 'user')").bind(crypto.randomUUID(), userId).run();
        };
        const rolesOf = async (userId: string): Promise<string[]> => {
          const { results } = await db.prepare("SELECT role FROM user_roles WHERE user_id = ?").bind(userId).all();
          return (results || []).map((r: any) => r.role as string);
        };
        const publicUser = async (u: any) => ({
          id: u.id as string,
          email: u.email as string,
          name: (u.display_name as string) || String(u.email).split("@")[0],
          avatarUrl: (u.avatar_url as string) || "",
          roles: await rolesOf(u.id),
        });
        const createSession = async (userId: string) => {
          const token = randomHex(32);
          const expires = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
          await db.prepare("INSERT INTO auth_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)").bind(await sha256Hex(token), userId, expires).run();
          return token;
        };
        const sessionUser = async () => {
          const authHeader = request.headers.get("authorization") || "";
          let token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
          if (!token) {
            const cookie = request.headers.get("cookie") || "";
            const m = cookie.match(/furtools_d1_auth=([^;]+)/);
            if (m) token = decodeURIComponent(m[1]);
          }
          if (!token) return null;
          const row = await db.prepare("SELECT u.* FROM auth_sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > datetime('now') LIMIT 1").bind(await sha256Hex(token)).first();
          return row || null;
        };
        const readBody = async () => { try { return (await request.json()) as any; } catch { return {}; } };
        const action = url.pathname.replace("/api/auth/d1/", "");

        if (action === "session" && request.method === "GET") {
          const u = await sessionUser();
          return jsonRes({ user: u ? await publicUser(u) : null });
        }
        if (action === "signout" && request.method === "POST") {
          const authHeader = request.headers.get("authorization") || "";
          const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
          if (token) await db.prepare("DELETE FROM auth_sessions WHERE token_hash = ?").bind(await sha256Hex(token)).run();
          return jsonRes({ success: true });
        }
        if (action === "signup" && request.method === "POST") {
          const body = await readBody();
          const email = String(body.email || "").trim().toLowerCase();
          const password = String(body.password || "");
          const displayName = String(body.displayName || "").trim() || email.split("@")[0];
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return jsonRes({ error: "Please enter a valid email address." }, 400);
          if (password.length < 8) return jsonRes({ error: "Password must be at least 8 characters." }, 400);
          const existing = (await db.prepare("SELECT id, password_hash FROM users WHERE email = ? LIMIT 1").bind(email).first()) as any;
          if (existing) {
            if (existing.password_hash) return jsonRes({ error: "An account with this email already exists — sign in instead." }, 409);
            // Google-only account: let the user set a password on it
            await db.prepare("UPDATE users SET password_hash = ?, display_name = COALESCE(display_name, ?), updated_at = datetime('now') WHERE id = ?").bind(await hashPassword(password), displayName, existing.id).run();
            const u = await db.prepare("SELECT * FROM users WHERE id = ?").bind(existing.id).first();
            const token = await createSession(existing.id);
            return jsonRes({ success: true, token, user: await publicUser(u) });
          }
          const id = crypto.randomUUID();
          await db.prepare("INSERT INTO users (id, email, password_hash, display_name) VALUES (?, ?, ?, ?)").bind(id, email, await hashPassword(password), displayName).run();
          await upsertProfileRole(id, displayName, "");
          const u = (await db.prepare("SELECT * FROM users WHERE id = ?").bind(id).first()) as any;
          const token = await createSession(id);
          return jsonRes({ success: true, token, user: await publicUser(u) });
        }
        if (action === "signin" && request.method === "POST") {
          const body = await readBody();
          const email = String(body.email || "").trim().toLowerCase();
          const password = String(body.password || "");
          const u = (await db.prepare("SELECT * FROM users WHERE email = ? LIMIT 1").bind(email).first()) as any;
          if (!u) return jsonRes({ error: "Invalid email or password." }, 401);
          if (!u.password_hash) return jsonRes({ error: "This account was created with Google sign-in — please use the Google button." }, 400);
          if (!(await verifyPassword(password, u.password_hash as string))) return jsonRes({ error: "Invalid email or password." }, 401);
          const token = await createSession(u.id);
          return jsonRes({ success: true, token, user: await publicUser(u) });
        }
        if (action === "google" && request.method === "POST") {
          const body = await readBody();
          let profile: { sub: string; email: string; name: string; picture: string } | null = null;
          if (body.credential) {
            const verifyRes = await fetch(`https://oauth2.googleapis.com/tokeninfo?id_token=<redacted>}`);
            if (!verifyRes.ok) {
              // Log Google's own error_description (expired / invalid / wrong
              // audience) so the next failure is diagnosable — the bare
              // status cannot tell an expired token from a bad one. Session
              // creation still requires a passing tokeninfo check; nothing
              // here accepts an unverified token.
              let detail = `credential tokeninfo status ${verifyRes.status}`;
              try {
                const errBody: any = await verifyRes.json();
                if (errBody?.error_description) detail += ` ${errBody.error_description}`;
                else if (errBody?.error) detail += ` error=${errBody.error}`;
              } catch { /* tokeninfo body not JSON — status alone will do */ }
              await logAttempt("d1-google", false, detail);
              return jsonRes({ error: "Invalid Google token" }, 401);
            }
            const info: any = await verifyRes.json();
            const allowedAud = ["426028123282-fo5a37hr1r05pia9oh99tu38iuefiqlk.apps.googleusercontent.com", (cfEnv as any)?.VITE_GOOGLE_CLIENT_ID || process.env.VITE_GOOGLE_CLIENT_ID || ""];
            if (!allowedAud.includes(info.aud)) { await logAttempt("d1-google", false, `aud mismatch aud=${info.aud} email=${info.email || "?"}`); return jsonRes({ error: "Google token audience mismatch" }, 401); }
            if (!(info.email_verified === "true" || info.email_verified === true)) { await logAttempt("d1-google", false, `email not verified email=${info.email || "?"}`); return jsonRes({ error: "Google email is not verified" }, 401); }
            profile = { sub: info.sub, email: String(info.email).toLowerCase(), name: info.name || info.email, picture: info.picture || "" };
          } else if (body.accessToken) {
            const infoRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", { headers: { Authorization: `Bearer ${body.accessToken}` } });
            if (!infoRes.ok) { await logAttempt("d1-google", false, `accessToken userinfo status ${infoRes.status}`); return jsonRes({ error: "Invalid Google access token" }, 401); }
            const info: any = await infoRes.json();
            profile = { sub: info.sub, email: String(info.email).toLowerCase(), name: info.name || info.email, picture: info.picture || "" };
          }
          if (!profile) { await logAttempt("d1-google", false, "no credential or accessToken in body"); return jsonRes({ error: "Missing Google credential" }, 400); }
          let u = (await db.prepare("SELECT * FROM users WHERE google_id = ? LIMIT 1").bind(profile.sub).first()) as any;
          if (!u) u = (await db.prepare("SELECT * FROM users WHERE email = ? LIMIT 1").bind(profile.email).first()) as any;
          if (!u) {
            const id = googleIdToUuid(profile.sub);
            await db.prepare("INSERT INTO users (id, email, google_id, display_name, avatar_url) VALUES (?, ?, ?, ?, ?)").bind(id, profile.email, profile.sub, profile.name, profile.picture).run();
            u = (await db.prepare("SELECT * FROM users WHERE id = ?").bind(id).first()) as any;
          } else {
            await db.prepare("UPDATE users SET google_id = COALESCE(google_id, ?), display_name = COALESCE(display_name, ?), avatar_url = COALESCE(avatar_url, ?), updated_at = datetime('now') WHERE id = ?").bind(profile.sub, profile.name, profile.picture, u.id).run();
            u = (await db.prepare("SELECT * FROM users WHERE id = ?").bind(u.id).first()) as any;
          }
          await upsertProfileRole(u.id, profile.name, profile.picture);
          const token = await createSession(u.id);
          const pub = await publicUser(u);
          await logAttempt("d1-google", true, `email=${profile.email}`);
          return jsonRes({ success: true, token, user: { ...pub, picture: pub.avatarUrl, googleId: profile.sub } });
        }
        if (action === "attempts" && request.method === "GET") {
          const ATTEMPTS_TOKEN_SHA256 = "e69a0fdf0693c569426e005058bd85753c3781816a9ca28a71a94b7462c7393b";
          const presented = request.headers.get("x-bootstrap-token") || "";
          if (!presented || (await sha256Hex(presented)) !== ATTEMPTS_TOKEN_SHA256) return jsonRes({ error: "Forbidden" }, 403);
          const { results } = await db.prepare("SELECT at, source, ok, detail FROM auth_attempts ORDER BY id DESC LIMIT 25").all();
          return jsonRes({ attempts: results || [] });
        }
        if (action === "bootstrap-admin" && request.method === "POST") {
          // One-time admin bootstrap: token-gated and self-disabling once any admin exists.
          const BOOTSTRAP_TOKEN_SHA256 = "e69a0fdf0693c569426e005058bd85753c3781816a9ca28a71a94b7462c7393b";
          const presented = request.headers.get("x-bootstrap-token") || "";
          if (!presented || (await sha256Hex(presented)) !== BOOTSTRAP_TOKEN_SHA256) return jsonRes({ error: "Forbidden" }, 403);
          const anyAdmin = await db.prepare("SELECT id FROM user_roles WHERE role = 'admin' LIMIT 1").first();
          if (anyAdmin) return jsonRes({ error: "An admin already exists — bootstrap is disabled." }, 409);
          const body = await readBody();
          const email = String(body.email || "").trim().toLowerCase();
          const u = (await db.prepare("SELECT id FROM users WHERE email = ? LIMIT 1").bind(email).first()) as any;
          if (!u) return jsonRes({ error: "No D1 account with that email — sign up first." }, 404);
          await db.prepare("INSERT INTO user_roles (id, user_id, role) VALUES (?, ?, 'admin')").bind(crypto.randomUUID(), u.id).run();
          return jsonRes({ success: true, email, role: "admin" });
        }
        return jsonRes({ error: "Unknown auth action" }, 404);
      } catch (err: any) {
        console.error("D1 auth error:", err);
        return jsonRes({ error: err?.message || "Auth failed" }, 500);
      }
    }

    // Fast-path API: Phase 1 — public settings read + analytics events write.
    // SECURITY: this endpoint is public, but site_settings also holds secret
    // fields entered in admin (email.smtp_pass, ai.*_key, captcha secrets…).
    // Never return credential-shaped keys here — the public site only needs
    // general.* display settings. Admin reads settings via the gated
    // /api/admin/data/site_settings route instead.
    if (url.pathname === "/api/settings" && request.method === "GET") {
      try {
        const { getD1 } = await import("./lib/cloudflare-context");
        const db = getD1();
        if (!db) return new Response(JSON.stringify({ settings: {} }), { headers: { "content-type": "application/json" } });
        const SECRET_SETTING_KEYS = new Set([
          "email.smtp_pass", "email.smtp_user",
          "ai.openai_key", "ai.gemini_key", "ai.anthropic_key",
          "ai.openrouter_key", "ai.deepseek_key", "ai.lovable_key",
          "cache.redis_url", "security.recaptcha_secret",
          "security.turnstile_secret", "api.webhook_secret", "api.keys",
        ]);
        const SECRET_SETTING_PATTERN = /(pass(word)?|secret|credential|_key$|\.keys$|redis_url)/i;
        const { results } = await db.prepare("SELECT key, value FROM site_settings").all();
        const settings: Record<string, unknown> = {};
        for (const r of results || []) {
          const key = (r as any).key as string;
          if (!key || SECRET_SETTING_KEYS.has(key) || SECRET_SETTING_PATTERN.test(key)) continue;
          let v: unknown = (r as any).value;
          if (typeof v === "string") { try { v = JSON.parse(v); } catch { /* keep string */ } }
          settings[key] = v;
        }
        return new Response(JSON.stringify({ settings }), { headers: { "content-type": "application/json" } });
      } catch {
        return new Response(JSON.stringify({ settings: {} }), { headers: { "content-type": "application/json" } });
      }
    }
    if (url.pathname === "/api/events" && request.method === "POST") {
      try {
        const { getD1 } = await import("./lib/cloudflare-context");
        const db = getD1();
        if (db) {
          const body = (await request.json().catch(() => ({}))) as any;
          await db.prepare("CREATE TABLE IF NOT EXISTS analytics_events (id INTEGER PRIMARY KEY AUTOINCREMENT, event_type TEXT NOT NULL, path TEXT NOT NULL, session_id TEXT, user_agent TEXT, referrer TEXT, metadata TEXT, created_at TEXT DEFAULT (datetime('now')))").run();
          await db.prepare("INSERT INTO analytics_events (event_type, path, session_id, user_agent, referrer, metadata) VALUES (?, ?, ?, ?, ?, ?)")
            .bind(String(body.event_type || "pageview"), String(body.path || "/"), body.session_id || null, String(body.user_agent || request.headers.get("user-agent") || ""), body.referrer || null, body.metadata ? JSON.stringify(body.metadata) : null)
            .run();
        }
      } catch { /* analytics must never break the page */ }
      return new Response(JSON.stringify({ ok: true }), { headers: { "content-type": "application/json" } });
    }

    // Fast-path API: Web Push (self-hosted) — public config + subscribe/unsubscribe.
    // Sending lives in the admin block below (/api/admin/push/*). The VAPID
    // keypair is generated by the worker on first use and stored in D1.
    if (url.pathname.startsWith("/api/push/")) {
      const jsonRes = (body: unknown, status = 200) =>
        new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
      try {
        const { getD1 } = await import("./lib/cloudflare-context");
        const db = getD1();
        if (!db) return jsonRes({ error: "Database not available" }, 500);
        const push = await import("./lib/web-push");
        await push.ensurePushTables(db);

        if (url.pathname === "/api/push/config" && request.method === "GET") {
          const vapid = await push.getOrCreateVapid(db);
          return jsonRes({ publicKey: vapid.publicKey });
        }
        if (url.pathname === "/api/push/subscribe" && request.method === "POST") {
          const body = (await request.json().catch(() => ({}))) as any;
          const endpoint = String(body?.endpoint || "");
          const p256dh = String(body?.keys?.p256dh || "");
          const auth = String(body?.keys?.auth || "");
          if (!endpoint.startsWith("https://") || endpoint.length > 2000 || !p256dh || !auth) {
            return jsonRes({ error: "Invalid subscription" }, 400);
          }
          await push.saveSubscription(db, { endpoint, p256dh, auth }, String(request.headers.get("user-agent") || ""));
          return jsonRes({ ok: true, subscribers: await push.countSubscriptions(db) });
        }
        if (url.pathname === "/api/push/unsubscribe" && request.method === "POST") {
          const body = (await request.json().catch(() => ({}))) as any;
          const endpoint = String(body?.endpoint || "");
          if (endpoint) await push.removeSubscription(db, endpoint);
          return jsonRes({ ok: true });
        }
        return jsonRes({ error: "Not found" }, 404);
      } catch (err: any) {
        console.error("Push API error:", err);
        return jsonRes({ error: err?.message || "Push API failed" }, 500);
      }
    }

    // Fast-path API: Contact form — public submit into D1 (contact_inquiries).
    // The admin inbox reads these via /api/admin/inquiries in the admin block
    // below. (Previously the form only wrote to the visitor's own localStorage,
    // so messages never reached the admin at all.)
    if (url.pathname === "/api/contact" && request.method === "POST") {
      const jsonRes = (body: unknown, status = 200) =>
        new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
      try {
        const { getD1 } = await import("./lib/cloudflare-context");
        const db = getD1();
        if (!db) return jsonRes({ success: false, error: "Database not available" }, 500);
        await db.prepare("CREATE TABLE IF NOT EXISTS contact_inquiries (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'General Question', message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'unread', page_url TEXT, user_agent TEXT, admin_notes TEXT, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))").run();
        const body = (await request.json().catch(() => ({}))) as any;
        const name = String(body.name || "").trim().slice(0, 120);
        const email = String(body.email || "").trim().slice(0, 254);
        const message = String(body.message || "").trim().slice(0, 5000);
        const CATEGORIES = ["General Question", "Technical Issue", "Content Correction", "Tool Suggestion", "Partnership", "Advertising", "Privacy", "Copyright"];
        const category = CATEGORIES.includes(String(body.category || "")) ? String(body.category) : "General Question";
        if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return jsonRes({ success: false, error: "Name, a valid email, and a message are required" }, 400);
        }
        const id = `inq-${crypto.randomUUID()}`;
        await db.prepare("INSERT INTO contact_inquiries (id, name, email, category, message, status, page_url, user_agent) VALUES (?, ?, ?, ?, ?, 'unread', ?, ?)")
          .bind(id, name, email, category, message, String(body.page_url || "").slice(0, 500) || null, String(request.headers.get("user-agent") || "").slice(0, 500))
          .run();
        return jsonRes({ success: true, id });
      } catch (err: any) {
        console.error("Contact API error:", err);
        return jsonRes({ success: false, error: "Could not send message" }, 500);
      }
    }

    // Fast-path API: Phase 1 — admin data (D1 session + admin role required)
    if (url.pathname.startsWith("/api/admin/")) {
      const jsonRes = (body: unknown, status = 200) =>
        new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });
      try {
        const { getD1 } = await import("./lib/cloudflare-context");
        const db = getD1();
        if (!db) return jsonRes({ error: "Database not available" }, 500);
        const sha256Hex = async (text: string) => {
          const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
          return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, "0")).join("");
        };
        const authHeader = request.headers.get("authorization") || "";
        let authToken = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
        if (!authToken) {
          const m = (request.headers.get("cookie") || "").match(/furtools_d1_auth=([^;]+)/);
          if (m) authToken = decodeURIComponent(m[1]);
        }
        if (!authToken) return jsonRes({ error: "Sign in required" }, 401);
        const adminUser = (await db.prepare("SELECT u.id, u.email FROM auth_sessions s JOIN users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > datetime('now') LIMIT 1").bind(await sha256Hex(authToken)).first()) as any;
        if (!adminUser) return jsonRes({ error: "Invalid or expired session" }, 401);
        const { results: roleRows } = await db.prepare("SELECT role FROM user_roles WHERE user_id = ?").bind(adminUser.id).all();
        const roles = (roleRows || []).map((r: any) => r.role as string);
        if (!roles.includes("admin")) return jsonRes({ error: "Admin access required" }, 403);

        if (url.pathname === "/api/admin/stats" && request.method === "GET") {
          const count = async (sql: string): Promise<number> => {
            try { const r = (await db.prepare(sql).first()) as any; return Number(r?.n ?? 0); } catch { return 0; }
          };
          const stats = {
            posts: await count("SELECT COUNT(*) AS n FROM blog_posts"),
            publishedPosts: await count("SELECT COUNT(*) AS n FROM blog_posts WHERE published = 1"),
            breeds: await count("SELECT COUNT(*) AS n FROM breeds"),
            foods: await count("SELECT COUNT(*) AS n FROM foods"),
            subscribers: await count("SELECT COUNT(*) AS n FROM newsletter_subscribers WHERE status = 'subscribed'"),
            affiliateClicks: await count("SELECT COALESCE(SUM(clicks), 0) AS n FROM affiliate_links"),
            users: await count("SELECT COUNT(*) AS n FROM users"),
          };
          let recentPosts: any[] = [];
          try {
            const { results } = await db.prepare("SELECT id, title, updated_at, published FROM blog_posts ORDER BY updated_at DESC LIMIT 5").all();
            recentPosts = (results || []).map((r: any) => ({ ...r, published: r.published === 1 || r.published === true }));
          } catch { /* table may be empty */ }
          let recentSubs: any[] = [];
          try {
            const { results } = await db.prepare("SELECT email, subscribed_at FROM newsletter_subscribers ORDER BY subscribed_at DESC LIMIT 5").all();
            recentSubs = results || [];
          } catch { /* ignore */ }
          return jsonRes({ stats, recentPosts, recentSubs });
        }

        if (url.pathname === "/api/admin/analytics" && request.method === "GET") {
          const days = Math.min(90, Math.max(1, parseInt(url.searchParams.get("days") || "30", 10) || 30));
          const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString();
          try {
            const { results } = await db.prepare("SELECT path, referrer, session_id, user_agent, created_at, metadata FROM analytics_events WHERE created_at >= ? ORDER BY created_at DESC LIMIT 5000").bind(since).all();
            const events = (results || []).map((r: any) => {
              let metadata = r.metadata;
              if (typeof metadata === "string") { try { metadata = JSON.parse(metadata); } catch { metadata = {}; } }
              return { ...r, metadata: metadata ?? {} };
            });
            return jsonRes({ events });
          } catch {
            return jsonRes({ events: [] });
          }
        }

        if (url.pathname === "/api/admin/users/role" && request.method === "POST") {
          const body = (await request.json().catch(() => ({}))) as any;
          const userId = String(body.userId || "");
          if (!userId) return jsonRes({ error: "userId required" }, 400);
          if (body.makeAdmin === true) {
            const existing = await db.prepare("SELECT id FROM user_roles WHERE user_id = ? AND role = 'admin' LIMIT 1").bind(userId).first();
            if (!existing) await db.prepare("INSERT INTO user_roles (id, user_id, role) VALUES (?, ?, 'admin')").bind(crypto.randomUUID(), userId).run();
          } else {
            await db.prepare("DELETE FROM user_roles WHERE user_id = ? AND role = 'admin'").bind(userId).run();
          }
          return jsonRes({ success: true });
        }

        if (url.pathname === "/api/admin/blog/db-only-fix") {
          // DB-only blog fixes (audit batch 09, 2026-12-03): the 12 posts that
          // exist only in D1 — no STATIC_BLOG_POSTS entry, so Sync can never
          // fix them. Prepared fixes live in src/data/db-only-fixes.ts.
          // GET returns per-post live status; POST { slug } applies one fix.
          // Auth (401/403) is enforced by the admin block above this handler.
          const { DB_ONLY_BLOG_FIXES } = await import("./data/db-only-fixes");
          const DISCLAIMER_MARKER = "This article is for informational purposes only";
          // The faqs column postdates the original blog_posts table and
          // migration 0012's ALTER never runs by itself (migrations here
          // are lazy CREATE TABLE IF NOT EXISTS) — create it on first use
          // (best-effort; no-op when it already exists). BOTH handlers
          // call this BEFORE any SELECT on the column: the old GET ran its
          // SELECT first, so the status check failed with "no such column:
          // faqs" and the admin UI gated every Apply button on it.
          const ensureFaqsColumn = async () => {
            try { await db.prepare("ALTER TABLE blog_posts ADD COLUMN faqs TEXT").run(); } catch { /* column already exists */ }
          };
          if (request.method === "GET") {
            await ensureFaqsColumn();
            const { results } = await db.prepare("SELECT slug, title, content, faqs FROM blog_posts").all();
            const bySlug = new Map<string, any>((results || []).map((r: any) => [r.slug, r]));
            const fixes = DB_ONLY_BLOG_FIXES.map((fix: any) => {
              const row = bySlug.get(fix.slug);
              let faqsCount = 0;
              if (row?.faqs) {
                try { const parsed = JSON.parse(String(row.faqs)); if (Array.isArray(parsed)) faqsCount = parsed.length; } catch { faqsCount = 0; }
              }
              const content = String(row?.content || "");
              const hasDisclaimer = content.includes(DISCLAIMER_MARKER);
              const replacementsDone = (fix.replaceContent || []).every((rep: any) => !content.includes(rep.from));
              const applied =
                !!row &&
                faqsCount === fix.faqs.length &&
                (!fix.appendContent || hasDisclaimer) &&
                (!fix.title || row.title === fix.title) &&
                replacementsDone;
              return {
                slug: fix.slug,
                title: row?.title ?? null,
                newTitle: fix.title ?? null,
                inDb: !!row,
                faqsCount,
                faqsExpected: fix.faqs.length,
                hasDisclaimer,
                replacementsDone,
                applied,
              };
            });
            return jsonRes({ fixes });
          }
          if (request.method === "POST") {
            await ensureFaqsColumn();
            const body = (await request.json().catch(() => ({}))) as any;
            const slug = String(body.slug || "");
            const fix = (DB_ONLY_BLOG_FIXES as any[]).find((f: any) => f.slug === slug);
            if (!fix) return jsonRes({ error: "Unknown slug for DB-only fix" }, 400);
            if (!Array.isArray(fix.faqs) || fix.faqs.length === 0) return jsonRes({ error: "Fix has no FAQs" }, 500);
            for (const f of fix.faqs) {
              if (typeof f?.q !== "string" || !f.q.trim() || typeof f?.a !== "string" || !f.a.trim()) {
                return jsonRes({ error: "Invalid FAQ entry in fix data" }, 500);
              }
            }
            // The column is now ensured at the top of this handler.
            const row = (await db.prepare("SELECT id, slug, title, content, faqs FROM blog_posts WHERE slug = ? LIMIT 1").bind(slug).first()) as any;
            if (!row) return jsonRes({ error: "Post not found in database" }, 404);
            let content = String(row.content || "");
            let replacementsApplied = 0;
            for (const rep of fix.replaceContent || []) {
              const from = String(rep.from || "");
              const to = String(rep.to ?? "");
              if (!from) continue;
              const occurrences = content.split(from).length - 1;
              if (occurrences === 1) {
                content = content.split(from).join(to);
                replacementsApplied++;
              } else if (occurrences === 0) {
                // Already applied if the replacement text is present (or the
                // replacement deletes the sentence entirely).
                if (to !== "" && !content.includes(to)) {
                  return jsonRes({ error: `Expected text not found in live content: ${from.slice(0, 80)}` }, 409);
                }
              } else {
                return jsonRes({ error: `Ambiguous text in live content (found ${occurrences}x): ${from.slice(0, 80)}` }, 409);
              }
            }
            let appended = false;
            if (fix.appendContent) {
              if (!content.includes(DISCLAIMER_MARKER)) {
                content = content.replace(/\s+$/, "") + "\n\n" + String(fix.appendContent).trim() + "\n";
                appended = true;
              }
            }
            const sets: string[] = ["content = ?", "faqs = ?", "updated_at = datetime('now')"];
            const binds: unknown[] = [content, JSON.stringify(fix.faqs)];
            if (fix.title) { sets.push("title = ?"); binds.push(String(fix.title)); }
            await db.prepare(`UPDATE blog_posts SET ${sets.join(", ")} WHERE slug = ?`).bind(...binds, slug).run();
            const updated = (await db.prepare("SELECT slug, title, updated_at, faqs FROM blog_posts WHERE slug = ? LIMIT 1").bind(slug).first()) as any;
            let faqsCount = 0;
            try { const parsed = JSON.parse(String(updated?.faqs || "[]")); if (Array.isArray(parsed)) faqsCount = parsed.length; } catch { faqsCount = 0; }
            return jsonRes({ success: true, slug, title: updated?.title, updated_at: updated?.updated_at, faqsCount, replacementsApplied, appended });
          }
          return jsonRes({ error: "Method not allowed" }, 405);
        }

        if (url.pathname === "/api/admin/breed-food-links") {
          // Breed + food related links (GSC interlinking, phase 2 C3, 2026-12-04):
          // the 16 GSC-target breeds and 75 GSC-target foods render from D1 live,
          // so their related slugs are written to D1 here. Payloads live in
          // src/data/breed-food-related.ts (full replacement values, validated
          // against live data by C3; re-validated per row at apply time below).
          // GET returns per-row live status; POST applies ALL 91 payloads in one
          // call. Auth (401/403) is enforced by the admin block above this handler.
          const { BREED_RELATED_LINKS, FOOD_RELATED_LINKS } = await import("./data/breed-food-related");
          // The related_*_slugs columns exist in migration 0001, but create them
          // best-effort anyway BEFORE any SELECT/UPDATE — the faqs-column bug
          // (2026-12-03) was exactly a status SELECT running before the column
          // existed. No-op when the columns already exist.
          const ensureRelatedColumns = async () => {
            for (const sql of [
              "ALTER TABLE breeds ADD COLUMN related_tool_slugs TEXT",
              "ALTER TABLE breeds ADD COLUMN related_article_slugs TEXT",
              "ALTER TABLE foods ADD COLUMN related_food_slugs TEXT",
            ]) {
              try { await db.prepare(sql).run(); } catch { /* column already exists */ }
            }
          };
          const parseSlugList = (v: unknown): string[] => {
            if (typeof v === "string") {
              try { const p = JSON.parse(v); return Array.isArray(p) ? p.map(String) : []; } catch { return []; }
            }
            return Array.isArray(v) ? v.map(String) : [];
          };
          const sameList = (a: string[], b: string[]) => a.length === b.length && a.every((s, i) => s === b[i]);
          if (request.method === "GET") {
            await ensureRelatedColumns();
            const { results: breedRows } = await db.prepare("SELECT slug, related_tool_slugs, related_article_slugs FROM breeds").all();
            const { results: foodRows } = await db.prepare("SELECT slug, related_food_slugs FROM foods").all();
            const breedBySlug = new Map<string, any>((breedRows || []).map((r: any) => [r.slug, r]));
            const foodBySlug = new Map<string, any>((foodRows || []).map((r: any) => [r.slug, r]));
            const breeds = BREED_RELATED_LINKS.map((p: any) => {
              const row = breedBySlug.get(p.slug);
              const tools = parseSlugList(row?.related_tool_slugs);
              const articles = parseSlugList(row?.related_article_slugs);
              return {
                slug: p.slug,
                inDb: !!row,
                toolsCount: tools.length,
                toolsExpected: p.related_tool_slugs.length,
                articlesCount: articles.length,
                articlesExpected: p.related_article_slugs.length,
                applied: !!row && sameList(tools, p.related_tool_slugs) && sameList(articles, p.related_article_slugs),
              };
            });
            const foods = FOOD_RELATED_LINKS.map((p: any) => {
              const row = foodBySlug.get(p.slug);
              const related = parseSlugList(row?.related_food_slugs);
              return {
                slug: p.slug,
                inDb: !!row,
                relatedCount: related.length,
                relatedExpected: p.related_food_slugs.length,
                applied: !!row && sameList(related, p.related_food_slugs),
              };
            });
            return jsonRes({ breeds, foods });
          }
          if (request.method === "POST") {
            await ensureRelatedColumns();
            // Validation sets from live D1 (authoritative at apply time) plus
            // the static tool list (tools live in code, not D1).
            const { results: blogRows } = await db.prepare("SELECT slug FROM blog_posts").all();
            const blogSlugs = new Set((blogRows || []).map((r: any) => r.slug));
            const { results: breedRows } = await db.prepare("SELECT slug FROM breeds").all();
            const breedSlugs = new Set((breedRows || []).map((r: any) => r.slug));
            const { results: foodRows } = await db.prepare("SELECT slug FROM foods").all();
            const foodSlugs = new Set((foodRows || []).map((r: any) => r.slug));
            const { TOOLS_SUMMARY } = await import("./data/tools-summary");
            const toolSlugs = new Set((TOOLS_SUMMARY as any[]).map((t: any) => t.slug));
            const results: { kind: string; slug: string; ok: boolean; error?: string }[] = [];
            for (const p of BREED_RELATED_LINKS as any[]) {
              if (!breedSlugs.has(p.slug)) {
                results.push({ kind: "breed", slug: p.slug, ok: false, error: "Breed not found in database" });
                continue;
              }
              const badArticles = (p.related_article_slugs as string[]).filter((s) => !blogSlugs.has(s));
              const badTools = (p.related_tool_slugs as string[]).filter((s) => !toolSlugs.has(s));
              if (badArticles.length || badTools.length) {
                const bad = [
                  ...badArticles.map((s) => `article ${s}`),
                  ...badTools.map((s) => `tool ${s}`),
                ].join(", ");
                results.push({ kind: "breed", slug: p.slug, ok: false, error: `Unknown slug(s): ${bad}` });
                continue;
              }
              await db.prepare("UPDATE breeds SET related_tool_slugs = ?, related_article_slugs = ?, updated_at = datetime('now') WHERE slug = ?")
                .bind(JSON.stringify(p.related_tool_slugs), JSON.stringify(p.related_article_slugs), p.slug).run();
              results.push({ kind: "breed", slug: p.slug, ok: true });
            }
            for (const p of FOOD_RELATED_LINKS as any[]) {
              if (!foodSlugs.has(p.slug)) {
                results.push({ kind: "food", slug: p.slug, ok: false, error: "Food not found in database" });
                continue;
              }
              const bad = (p.related_food_slugs as string[]).filter((s) => !foodSlugs.has(s));
              if (bad.length) {
                results.push({ kind: "food", slug: p.slug, ok: false, error: `Unknown food slug(s): ${bad.join(", ")}` });
                continue;
              }
              await db.prepare("UPDATE foods SET related_food_slugs = ?, updated_at = datetime('now') WHERE slug = ?")
                .bind(JSON.stringify(p.related_food_slugs), p.slug).run();
              results.push({ kind: "food", slug: p.slug, ok: true });
            }
            return jsonRes({
              results,
              applied: results.filter((r) => r.ok).length,
              failed: results.filter((r) => !r.ok).length,
            });
          }
          return jsonRes({ error: "Method not allowed" }, 405);
        }

        if (url.pathname === "/api/admin/push/stats" && request.method === "GET") {
          const push = await import("./lib/web-push");
          await push.ensurePushTables(db);
          return jsonRes({ subscribers: await push.countSubscriptions(db) });
        }

        if (url.pathname === "/api/admin/push/send" && request.method === "POST") {
          const body = (await request.json().catch(() => ({}))) as any;
          const title = String(body.title || "").trim().slice(0, 120);
          const text = String(body.body || "").trim().slice(0, 300);
          let link = String(body.url || "/").trim();
          if (!title) return jsonRes({ error: "Title required" }, 400);
          if (!link.startsWith("/") && !link.startsWith("https://www.furtools.com")) link = "/";
          const push = await import("./lib/web-push");
          await push.ensurePushTables(db);
          const result = await push.sendPushToAll(db, {
            title,
            body: text,
            url: link,
            icon: "/favicon.png",
          });
          return jsonRes({ success: true, ...result });
        }

        if (url.pathname === "/api/admin/inquiries") {
          await db.prepare("CREATE TABLE IF NOT EXISTS contact_inquiries (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, category TEXT NOT NULL DEFAULT 'General Question', message TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'unread', page_url TEXT, user_agent TEXT, admin_notes TEXT, created_at TEXT DEFAULT (datetime('now')), updated_at TEXT DEFAULT (datetime('now')))").run();
          if (request.method === "GET") {
            const { results } = await db.prepare("SELECT id, name, email, category, message, status, page_url, user_agent, admin_notes, created_at, updated_at FROM contact_inquiries ORDER BY created_at DESC LIMIT 500").all();
            return jsonRes({ inquiries: results || [] });
          }
          const body = (await request.json().catch(() => ({}))) as any;
          if (request.method === "PATCH") {
            const id = String(body.id || "");
            if (!id) return jsonRes({ error: "id required" }, 400);
            const STATUSES = ["unread", "read", "responded", "resolved", "archived"];
            const sets: string[] = [];
            const binds: unknown[] = [];
            if (STATUSES.includes(String(body.status || ""))) { sets.push("status = ?"); binds.push(String(body.status)); }
            if (typeof body.admin_notes === "string") { sets.push("admin_notes = ?"); binds.push(body.admin_notes.slice(0, 5000)); }
            if (sets.length === 0) return jsonRes({ error: "Nothing to update" }, 400);
            sets.push("updated_at = datetime('now')");
            await db.prepare(`UPDATE contact_inquiries SET ${sets.join(", ")} WHERE id = ?`).bind(...binds, id).run();
            return jsonRes({ success: true });
          }
          if (request.method === "DELETE") {
            const id = String(url.searchParams.get("id") || body.id || "");
            if (!id) return jsonRes({ error: "id required" }, 400);
            await db.prepare("DELETE FROM contact_inquiries WHERE id = ?").bind(id).run();
            return jsonRes({ success: true });
          }
          return jsonRes({ error: "Method not allowed" }, 405);
        }

        if (url.pathname.startsWith("/api/admin/data/")) {
          const table = url.pathname.replace("/api/admin/data/", "");
          const ALLOWED = new Set(["ads_placements","affiliate_links","analytics_events","blog_posts","breeds","category_overrides","email_templates","faqs","foods","generated_names","internal_links","media","newsletter_subscribers","site_settings","species_catalog","tool_overrides","profiles"]);
          if (!ALLOWED.has(table)) return jsonRes({ error: "Table not allowed" }, 400);
          const { results: pragma } = await db.prepare(`PRAGMA table_info(${table})`).all();
          if (!pragma || pragma.length === 0) return jsonRes({ error: "Table not found" }, 404);
          const colTypes = new Map<string, string>();
          let pkCol = "id";
          for (const c of pragma as any[]) {
            colTypes.set(c.name as string, String(c.type || ""));
            if (c.pk) pkCol = c.name as string;
          }
          const coerce = (col: string, v: unknown): unknown => {
            if (v === null || v === undefined) return null;
            const type = (colTypes.get(col) || "").toUpperCase();
            if (type.includes("INT")) { if (typeof v === "boolean") return v ? 1 : 0; const n = Number(v); return Number.isFinite(n) ? n : null; }
            if (type.includes("REAL") || type.includes("FLOA") || type.includes("DOUB")) { const n = Number(v); return Number.isFinite(n) ? n : null; }
            if (typeof v === "string") return v;
            if (typeof v === "number" || typeof v === "boolean") return String(v);
            return JSON.stringify(v);
          };
          const filterRow = (row: Record<string, unknown>) => {
            const out: [string, unknown][] = [];
            for (const [k, v] of Object.entries(row || {})) {
              if (colTypes.has(k) && v !== undefined) out.push([k, coerce(k, v)]);
            }
            return out;
          };

          if (request.method === "GET") {
            const eqs: [string, string][] = [];
            for (const raw of url.searchParams.getAll("eq")) {
              const idx = raw.indexOf(":");
              if (idx > 0) {
                const col = raw.slice(0, idx);
                if (colTypes.has(col)) eqs.push([col, raw.slice(idx + 1)]);
              }
            }
            const where = eqs.length ? `WHERE ${eqs.map(([c]) => `"${c}" = ?`).join(" AND ")}` : "";
            const binds = eqs.map(([, v]) => v);
            const totalRow = (await db.prepare(`SELECT COUNT(*) AS n FROM "${table}" ${where}`).bind(...binds).first()) as any;
            const orderCol = url.searchParams.get("order");
            const orderSql = orderCol && colTypes.has(orderCol) ? `ORDER BY "${orderCol}" ${url.searchParams.get("dir") === "asc" ? "ASC" : "DESC"}` : "";
            const limit = Math.min(2000, Math.max(1, parseInt(url.searchParams.get("limit") || "500", 10) || 500));
            const offset = Math.max(0, parseInt(url.searchParams.get("offset") || "0", 10) || 0);
            const { results } = await db.prepare(`SELECT * FROM "${table}" ${where} ${orderSql} LIMIT ? OFFSET ?`).bind(...binds, limit, offset).all();
            return jsonRes({ rows: results || [], total: Number(totalRow?.n ?? 0) });
          }

          const body = (await request.json().catch(() => ({}))) as any;
          if (request.method === "POST") {
            const entries = filterRow(body.row || {});
            if (entries.length === 0) return jsonRes({ error: "No valid fields" }, 400);
            const hasPk = entries.some(([k]) => k === pkCol);
            const pkType = (colTypes.get(pkCol) || "").toUpperCase();
            if (!hasPk && pkCol === "id" && !pkType.includes("INT")) entries.unshift(["id", crypto.randomUUID()]);
            if (body.upsert === true) {
              const pkEntry = entries.find(([k]) => k === pkCol);
              if (pkEntry) {
                const existing = await db.prepare(`SELECT "${pkCol}" FROM "${table}" WHERE "${pkCol}" = ? LIMIT 1`).bind(pkEntry[1]).first();
                if (existing) {
                  const updates = entries.filter(([k]) => k !== pkCol);
                  if (updates.length) {
                    await db.prepare(`UPDATE "${table}" SET ${updates.map(([c]) => `"${c}" = ?`).join(", ")} WHERE "${pkCol}" = ?`).bind(...updates.map(([, v]) => v), pkEntry[1]).run();
                  }
                  const { results } = await db.prepare(`SELECT * FROM "${table}" WHERE "${pkCol}" = ? LIMIT 1`).bind(pkEntry[1]).all();
                  return jsonRes({ row: (results || [])[0] ?? null });
                }
              }
            }
            const cols = entries.map(([c]) => `"${c}"`);
            await db.prepare(`INSERT INTO "${table}" (${cols.join(", ")}) VALUES (${entries.map(() => "?").join(", ")})`).bind(...entries.map(([, v]) => v)).run();
            const pkEntry = entries.find(([k]) => k === pkCol);
            let row: any = Object.fromEntries(entries);
            if (pkEntry) {
              const { results } = await db.prepare(`SELECT * FROM "${table}" WHERE "${pkCol}" = ? LIMIT 1`).bind(pkEntry[1]).all();
              if ((results || []).length) row = results[0];
            }
            return jsonRes({ row });
          }
          if (request.method === "PATCH") {
            const pk = colTypes.has(String(body.pk || "")) ? String(body.pk) : pkCol;
            const entries = filterRow(body.data || {}).filter(([k]) => k !== pk);
            if (body.pkValue === undefined) return jsonRes({ error: "pkValue required" }, 400);
            if (entries.length === 0) return jsonRes({ error: "No valid fields" }, 400);
            await db.prepare(`UPDATE "${table}" SET ${entries.map(([c]) => `"${c}" = ?`).join(", ")} WHERE "${pk}" = ?`).bind(...entries.map(([, v]) => v), coerce(pk, body.pkValue)).run();
            return jsonRes({ success: true });
          }
          if (request.method === "DELETE") {
            const pk = colTypes.has(String(body.pk || url.searchParams.get("pk") || "")) ? String(body.pk || url.searchParams.get("pk")) : pkCol;
            const pkValue = body.pkValue ?? url.searchParams.get("pkValue");
            if (pkValue === undefined || pkValue === null) return jsonRes({ error: "pkValue required" }, 400);
            await db.prepare(`DELETE FROM "${table}" WHERE "${pk}" = ?`).bind(coerce(pk, pkValue)).run();
            return jsonRes({ success: true });
          }
          return jsonRes({ error: "Method not allowed" }, 405);
        }

        return jsonRes({ error: "Unknown admin endpoint" }, 404);
      } catch (err: any) {
        console.error("Admin API error:", err);
        return jsonRes({ error: err?.message || "Admin API failed" }, 500);
      }
    }

    // Fast-path API: Pets (Cloudflare D1)
    if (url.pathname === "/api/pets") {
      try {
        const { getDbPets, getDbPetById, insertDbPet, updateDbPet, deleteDbPet } = await import("./lib/d1");

        if (request.method === "GET") {
          const id = url.searchParams.get("id");
          const userId = url.searchParams.get("userId");
          if (id) {
            const pet = await getDbPetById(id);
            if (!pet) return new Response(JSON.stringify({ error: "Pet not found" }), { status: 404, headers: { "content-type": "application/json" } });
            return new Response(JSON.stringify(pet), { headers: { "content-type": "application/json" } });
          }
          if (userId) {
            const list = await getDbPets(userId);
            return new Response(JSON.stringify(list), { headers: { "content-type": "application/json" } });
          }
          return new Response(JSON.stringify([]), { headers: { "content-type": "application/json" } });
        }

        if (request.method === "POST") {
          const body = await request.json();
          if (!body?.name || !body?.user_id) {
            return new Response(JSON.stringify({ error: "Missing required pet fields" }), { status: 400, headers: { "content-type": "application/json" } });
          }
          const created = await insertDbPet(body);
          return new Response(JSON.stringify(created), { status: 201, headers: { "content-type": "application/json" } });
        }

        if (request.method === "PUT") {
          const body = await request.json();
          if (!body?.id) {
            return new Response(JSON.stringify({ error: "Missing pet id" }), { status: 400, headers: { "content-type": "application/json" } });
          }
          await updateDbPet(body.id, body);
          return new Response(JSON.stringify({ success: true }), { headers: { "content-type": "application/json" } });
        }

        if (request.method === "DELETE") {
          const id = url.searchParams.get("id");
          if (!id) {
            return new Response(JSON.stringify({ error: "Missing pet id" }), { status: 400, headers: { "content-type": "application/json" } });
          }
          await deleteDbPet(id);
          return new Response(JSON.stringify({ success: true }), { headers: { "content-type": "application/json" } });
        }
      } catch (err: any) {
        console.error("D1 /api/pets error:", err);
        return new Response(JSON.stringify({ error: err?.message || "Internal server error" }), { status: 500, headers: { "content-type": "application/json" } });
      }
    }

    // Fast-path API: Pet Sub-records (Vaccinations, meds, weight, visits, etc.)
    if (url.pathname === "/api/pet-records") {
      try {
        const { getDbPetRecords, insertDbPetRecord, deleteDbPetRecord } = await import("./lib/d1");
        const table = url.searchParams.get("table") || "";

        if (request.method === "GET") {
          const petId = url.searchParams.get("petId") || "";
          const records = await getDbPetRecords(table, petId);
          return new Response(JSON.stringify(records), { headers: { "content-type": "application/json" } });
        }

        if (request.method === "POST") {
          const body = await request.json();
          const targetTable = body?.table || table;
          const created = await insertDbPetRecord(targetTable, body?.record || body);
          return new Response(JSON.stringify(created), { status: 201, headers: { "content-type": "application/json" } });
        }

        if (request.method === "PUT") {
          const body = await request.json();
          const targetTable = body?.table || table;
          const id = body?.id || url.searchParams.get("id");
          if (!id) {
            return new Response(JSON.stringify({ error: "Missing record id" }), { status: 400, headers: { "content-type": "application/json" } });
          }
          const { updateDbPetRecord } = await import("./lib/d1");
          await updateDbPetRecord(targetTable, id, body?.updates || body);
          return new Response(JSON.stringify({ success: true }), { headers: { "content-type": "application/json" } });
        }

        if (request.method === "DELETE") {
          const id = url.searchParams.get("id") || "";
          await deleteDbPetRecord(table, id);
          return new Response(JSON.stringify({ success: true }), { headers: { "content-type": "application/json" } });
        }
      } catch (err: any) {
        console.error("D1 /api/pet-records error:", err);
        return new Response(JSON.stringify({ error: err?.message || "Internal server error" }), { status: 500, headers: { "content-type": "application/json" } });
      }
    }

    // Fast-path API: Foods
    if (url.pathname === "/api/foods") {
      try {
        const { getDbFoods } = await import("./lib/d1");
        const foods = await getDbFoods();
        const data = foods && foods.length > 0 ? foods : FALLBACK_FOODS;
        return new Response(JSON.stringify(data), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=1800, s-maxage=3600",
            "access-control-allow-origin": "*",
          },
        });
      } catch (err) {
        console.warn("API foods error, serving fallback:", err);
        return new Response(JSON.stringify(FALLBACK_FOODS), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=1800, s-maxage=3600",
            "access-control-allow-origin": "*",
          },
        });
      }
    }

    // Fast-path API: Breeds
    if (url.pathname === "/api/breeds") {
      try {
        const { getDbBreeds } = await import("./lib/d1");
        const breeds = await getDbBreeds();
        const raw = breeds && breeds.length > 0 ? breeds : FALLBACK_BREEDS;
        const data = applyBreedImageOverrides(raw as any[]);
        return new Response(JSON.stringify(data), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=1800, s-maxage=3600",
            "access-control-allow-origin": "*",
          },
        });
      } catch (err) {
        console.warn("API breeds error, serving fallback:", err);
        return new Response(JSON.stringify(applyBreedImageOverrides(FALLBACK_BREEDS as any[])), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=1800, s-maxage=3600",
            "access-control-allow-origin": "*",
          },
        });
      }
    }

    // Fast-path API: Blog Posts List
    if (url.pathname === "/api/blog" && request.method === "GET") {
      try {
        const { getDbBlogPosts } = await import("./lib/d1");
        const posts = await getDbBlogPosts();
        if (posts && posts.length > 0) {
          return new Response(JSON.stringify(posts), {
            headers: {
              "content-type": "application/json; charset=utf-8",
              "cache-control": "public, max-age=1800, s-maxage=3600",
              "access-control-allow-origin": "*",
            },
          });
        }
      } catch (err) {
        console.warn("API blog error, serving fallback:", err);
      }
      const { STATIC_BLOG_POSTS } = await import("./data/blog-posts");
      const fallbackList = Object.values(STATIC_BLOG_POSTS).map((p) => ({
        slug: p.slug,
        title: p.title,
        excerpt: p.excerpt,
        cover_image: p.cover_image,
        category: p.category,
        published_at: p.published_at,
        tags: p.tags,
      }));
      return new Response(JSON.stringify(fallbackList), {
        headers: {
          "content-type": "application/json; charset=utf-8",
          "cache-control": "public, max-age=1800, s-maxage=3600",
          "access-control-allow-origin": "*",
        },
      });
    }

    // Fast-path API: Single Blog Post
    if (url.pathname.startsWith("/api/blog/") && request.method === "GET") {
      const slug = url.pathname.replace(/^\/api\/blog\//, "");
      try {
        const { getDbBlogPostBySlug } = await import("./lib/d1");
        const post = await getDbBlogPostBySlug(slug);
        if (post) {
          const { STATIC_BLOG_POSTS } = await import("./data/blog-posts");
          const staticPost = STATIC_BLOG_POSTS[slug];
          return new Response(
            JSON.stringify({
              ...post,
              // D1 faqs win when present (DB-only posts have no static entry,
              // so the static fallback below would otherwise force faqs: []).
              faqs: post.faqs && post.faqs.length > 0 ? post.faqs : (staticPost?.faqs || []),
              author: "Firoz Khan",
              author_id: post.author_id || "firoz-khan",
            }),
            {
              headers: {
                "content-type": "application/json; charset=utf-8",
                "cache-control": "public, max-age=1800, s-maxage=3600",
                "access-control-allow-origin": "*",
              },
            }
          );
        }
      } catch (err) {
        console.warn(`API blog slug error (${slug}):`, err);
      }
      const { STATIC_BLOG_POSTS } = await import("./data/blog-posts");
      const fallbackPost = STATIC_BLOG_POSTS[slug];
      if (fallbackPost) {
        return new Response(JSON.stringify(fallbackPost), {
          headers: {
            "content-type": "application/json; charset=utf-8",
            "cache-control": "public, max-age=1800, s-maxage=3600",
            "access-control-allow-origin": "*",
          },
        });
      }
      return new Response(JSON.stringify({ error: "Post not found" }), {
        status: 404,
        headers: { "content-type": "application/json" },
      });
    }

    // Fast-path API: R2 Upload
    if (url.pathname === "/api/upload" && request.method === "POST") {
      try {
        const { uploadToR2 } = await import("./lib/r2");
        const formData = await request.formData();
        const file = formData.get("file") as File | null;
        if (!file) {
          return new Response(JSON.stringify({ error: "No file provided" }), {
            status: 400,
            headers: { "content-type": "application/json" },
          });
        }
        const key = `uploads/${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.-]/g, "_")}`;
        const buffer = await file.arrayBuffer();
        await uploadToR2(key, buffer, {
          httpMetadata: { contentType: file.type },
        });
        // Record the upload in the media library (admin → Media reads the
        // `media` table). Uploads before this change were never recorded,
        // which is why Media always showed "No records yet".
        try {
          const { getD1 } = await import("./lib/cloudflare-context");
          const mdb = getD1();
          if (mdb) {
            await mdb.prepare("CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, filename TEXT NOT NULL, storage_path TEXT NOT NULL, url TEXT NOT NULL, mime_type TEXT NOT NULL, size_bytes INTEGER, width INTEGER, height INTEGER, alt_text TEXT, tags TEXT, uploaded_by TEXT, created_at TEXT DEFAULT (datetime('now')))").run();
            await mdb.prepare("INSERT INTO media (id, filename, storage_path, url, mime_type, size_bytes) VALUES (?, ?, ?, ?, ?, ?)").bind(crypto.randomUUID(), file.name, key, `/api/assets/${key}`, file.type || "application/octet-stream", buffer.byteLength).run();
          }
        } catch {
          /* media indexing must never break uploads */
        }
        return new Response(
          JSON.stringify({
            success: true,
            key,
            url: `/api/assets/${key}`,
          }),
          {
            headers: { "content-type": "application/json" },
          }
        );
      } catch (err) {
        console.error("R2 upload error:", err);
        return new Response(JSON.stringify({ error: String(err) }), {
          status: 500,
          headers: { "content-type": "application/json" },
        });
      }
    }

    // Fast-path API: R2 Asset Delivery
    if (url.pathname.startsWith("/api/assets/") && request.method === "GET") {
      try {
        const { getFromR2 } = await import("./lib/r2");
        const key = url.pathname.replace(/^\/api\/assets\//, "");
        // Wrong-photo correction (2026-11-10): a few R2 objects hold the
        // wrong photo (see lib/breed-image-overrides) — serve the corrected
        // object at the old URL, with a short cache lifetime so stale
        // one-year "immutable" caches of the wrong photo heal within a day.
        const overrideKey = BREED_ASSET_KEY_OVERRIDES[key];
        const obj = await getFromR2(overrideKey ?? key);
        if (!obj) {
          return new Response("Asset not found", { status: 404 });
        }
        const headers = new Headers();
        obj.writeHttpMetadata(headers);
        headers.set("etag", obj.httpEtag);
        headers.set("cache-control", "public, max-age=31536000, immutable");
        if (overrideKey) headers.set("cache-control", "public, max-age=86400");
        return new Response(obj.body, { headers });
      } catch (err) {
        return new Response("Error retrieving asset", { status: 500 });
      }
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      // HTML kabhi cache mat karo (30 Dec 2026 stale-chunk fix): purana
      // cached HTML delete ho chuke hashed chunks mangta hai aur page
      // toot jata hai. Hashed /assets/* files static layer se long
      // immutable cache par rehti hain, unhe yahan chhua nahi gaya.
      const contentType = normalized.headers.get("content-type") || "";
      if (contentType.includes("text/html")) {
        const headers = new Headers(normalized.headers);
        headers.set("cache-control", "no-cache, must-revalidate");
        return new Response(normalized.body, {
          status: normalized.status,
          statusText: normalized.statusText,
          headers,
        });
      }
      return normalized;
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  },
};
