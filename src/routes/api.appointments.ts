import { createFileRoute } from "@tanstack/react-router";

type KV = {
  get: (k: string) => Promise<string | null>;
  put: (k: string, v: string) => Promise<void>;
};
function kv(context: unknown): KV | null {
  const c = context as { cloudflare?: { env?: Record<string, unknown> } } | undefined;
  const fromCtx = c?.cloudflare?.env?.["PEDRO_KV"] as KV | undefined;
  if (fromCtx) return fromCtx;
  const g = globalThis as Record<string, unknown>;
  return (g["PEDRO_KV"] as KV) ?? null;
}
const KEY = "appointments";

export const Route = createFileRoute("/api/appointments")({
  server: {
    handlers: {
      GET: async ({ context }: { context: unknown }) => {
        const store = kv(context);
        if (!store) return Response.json({ requests: [] });
        const raw = await store.get(KEY);
        return Response.json({ requests: raw ? JSON.parse(raw) : [] });
      },
      POST: async ({ request, context }: { request: Request; context: unknown }) => {
        const store = kv(context);
        let body: Record<string, string> = {};
        try { body = await request.json(); } catch { /* ignore */ }
        const item = {
          id: `r${Date.now()}`,
          name: String(body["name"] ?? "").slice(0, 120),
          phone: String(body["phone"] ?? "").slice(0, 40),
          date: String(body["date"] ?? "").slice(0, 20),
          message: String(body["message"] ?? "").slice(0, 1000),
          page: String(body["page"] ?? "contact").slice(0, 40),
          createdAt: Date.now(),
          read: false,
        };
        if (!item.name || !item.phone) return Response.json({ ok: false }, { status: 400 });
        if (!store) return Response.json({ ok: false, error: "no-db" }, { status: 503 });
        const raw = await store.get(KEY);
        const list = raw ? JSON.parse(raw) : [];
        list.unshift(item);
        await store.put(KEY, JSON.stringify(list.slice(0, 500)));
        return Response.json({ ok: true, id: item.id });
      },
    },
  },
});
