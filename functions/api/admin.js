
async function sha256(value) {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)]
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

function json(data, status = 200) {
  return Response.json(data, { status });
}

export async function onRequestPost({ request, env }) {
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false }, 400);
  }

  const saved = await env.STORE.get("admin_pin_hash");
  const current = saved || await sha256("242001");

  if (!body.pin ||
      await sha256(String(body.pin)) !== current) {
    return json({ ok: false }, 401);
  }

  if (body.action === "login") {
    return json({ ok: true });
  }

  if (body.action === "save") {
    await env.STORE.put(
      "site_data",
      JSON.stringify(body.data)
    );
    return json({ ok: true });
  }

  if (body.action === "changePin") {
    const pin = String(body.newPin || "");
    if (pin.length < 4) return json({ ok: false }, 400);

    await env.STORE.put(
      "admin_pin_hash",
      await sha256(pin)
    );
    return json({ ok: true });
  }

  return json({ ok: false }, 400);
}
