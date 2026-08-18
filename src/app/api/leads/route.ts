import { NextRequest, NextResponse } from "next/server";
import { site } from "@/lib/site";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function field(form: FormData, key: string): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: NextRequest) {
  try {
    const form = await request.formData();
    if (field(form, "company_website")) {
      return NextResponse.json({ ok: true });
    }

    const payload = {
      name: field(form, "name"),
      phone: field(form, "phone"),
      email: field(form, "email"),
      postcode: field(form, "postcode"),
      panels: field(form, "panels"),
      protectionFitted: field(form, "protectionFitted"),
      noticedBirds: field(form, "noticedBirds"),
      contactMethod: field(form, "contactMethod"),
      notes: field(form, "notes"),
      source: field(form, "source") || "website",
      receivedAt: new Date().toISOString(),
      userAgent: request.headers.get("user-agent") ?? "",
      referer: request.headers.get("referer") ?? "",
    };

    if (!payload.name || payload.name.length < 2) {
      return NextResponse.json({ ok: false, error: "Please enter your name." }, { status: 400 });
    }
    if (!payload.phone || payload.phone.replace(/\D/g, "").length < 10) {
      return NextResponse.json({ ok: false, error: "Please enter a valid UK phone number." }, { status: 400 });
    }
    if (!EMAIL_RE.test(payload.email)) {
      return NextResponse.json({ ok: false, error: "Please enter a valid email address." }, { status: 400 });
    }
    if (!payload.postcode || payload.postcode.length < 5) {
      return NextResponse.json({ ok: false, error: "Please enter your postcode." }, { status: 400 });
    }

    const photo = form.get("photo");
    let photoName: string | undefined;
    let photoBytes: Buffer | undefined;
    let photoType: string | undefined;

    if (photo instanceof File && photo.size > 0) {
      if (photo.size > 8 * 1024 * 1024) {
        return NextResponse.json({ ok: false, error: "Photos must be under 8MB." }, { status: 400 });
      }
      if (!photo.type.startsWith("image/")) {
        return NextResponse.json({ ok: false, error: "Please upload an image file." }, { status: 400 });
      }
      photoName = photo.name.replace(/[^\w.\-]+/g, "_");
      photoType = photo.type;
      photoBytes = Buffer.from(await photo.arrayBuffer());
    }

    const storePath = process.env.LEAD_STORE_PATH;
    if (storePath) {
      const dir = path.resolve(storePath);
      await mkdir(dir, { recursive: true });
      const id = `${Date.now()}-${payload.postcode.replace(/\s+/g, "")}`;
      await writeFile(path.join(dir, `${id}.json`), JSON.stringify(payload, null, 2));
      if (photoBytes && photoName) {
        await writeFile(path.join(dir, `${id}-${photoName}`), photoBytes);
      }
    }

    const webhook = process.env.LEAD_WEBHOOK_URL;
    if (webhook) {
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, hasPhoto: Boolean(photoBytes) }),
      });
    }

    const resendKey = process.env.RESEND_API_KEY;
    if (resendKey) {
      const to = process.env.LEAD_TO_EMAIL || site.email;
      const from = process.env.LEAD_FROM_EMAIL || `leads@${site.domain}`;
      const attachments = photoBytes && photoName && photoType
        ? [{ filename: photoName, content: photoBytes.toString("base64") }]
        : [];

      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          subject: `Free solar check request — ${payload.name} (${payload.postcode})`,
          text: Object.entries(payload)
            .map(([key, value]) => `${key}: ${value}`)
            .join("\n"),
          attachments,
        }),
      });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: `Could not send just now. Please call ${site.phone}.` },
      { status: 500 },
    );
  }
}
