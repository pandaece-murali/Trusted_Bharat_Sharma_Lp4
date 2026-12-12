import { NextResponse } from "next/server";

interface LeadPayload {
  name?: string;
  email?: string;
  phone?: string;
  telegram?: string;
  plan?: string;
  broker?: string;
}

function splitName(fullName: string) {
  const parts = fullName.trim().split(/\s+/);
  const firstName = parts[0] ?? "";
  const lastName = parts.slice(1).join(" ");
  return { firstName, lastName };
}

function slugTag(prefix: string, value: string) {
  const clean = value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return clean ? `${prefix}:${clean}` : "";
}

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = body.name?.trim() ?? "";
  const email = body.email?.trim() ?? "";
  const phone = body.phone?.trim() ?? "";
  const telegram = body.telegram?.trim() ?? "";
  const plan = body.plan?.trim() ?? "Trial";
  const broker = body.broker?.trim() ?? "";

  if (!name || !email || !phone) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and phone number are required." },
      { status: 400 }
    );
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const { firstName, lastName } = splitName(name);
  const tags = [
    "phd-fx-gold-trader",
    "lp4",
    slugTag("plan", plan),
    broker ? slugTag("broker", broker) : "",
  ].filter(Boolean);

  const ghlApiKey = process.env.GHL_API_KEY;
  const ghlLocationId = process.env.GHL_LOCATION_ID;
  const ghlWebhookUrl = process.env.GHL_WEBHOOK_URL;

  const results: { api?: boolean; webhook?: boolean; contactId?: string } = {};

  if (ghlApiKey && ghlLocationId) {
    try {
      const upsertRes = await fetch(
        "https://services.leadconnectorhq.com/contacts/upsert",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${ghlApiKey}`,
            Version: "2021-07-28",
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            locationId: ghlLocationId,
            firstName,
            lastName,
            name,
            email,
            phone,
            source: "Phd Fx & Gold Trader LP4",
            tags,
          }),
        }
      );

      if (!upsertRes.ok) {
        const errText = await upsertRes.text();
        console.error("GHL upsert failed:", upsertRes.status, errText);
        return NextResponse.json(
          {
            ok: false,
            error: "Could not save your details to CRM. Please try again.",
          },
          { status: 502 }
        );
      }

      const upsertJson = (await upsertRes.json()) as {
        contact?: { id?: string };
        id?: string;
      };
      const contactId = upsertJson.contact?.id ?? upsertJson.id;
      results.api = true;
      results.contactId = contactId;

      if (contactId) {
        const noteBody = [
          `Selected Plan: ${plan}`,
          `Selected Broker: ${broker || "None / Direct"}`,
          `Telegram: ${telegram || "Not provided"}`,
          `Source: Phd Fx & Gold Trader LP4`,
        ].join("\n");

        await fetch(
          `https://services.leadconnectorhq.com/contacts/${contactId}/notes`,
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${ghlApiKey}`,
              Version: "2021-07-28",
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ body: noteBody }),
          }
        ).catch((err) => console.warn("GHL note creation failed:", err));
      }
    } catch (err) {
      console.error("GHL API error:", err);
      return NextResponse.json(
        { ok: false, error: "Network error while saving to CRM." },
        { status: 502 }
      );
    }
  }

  if (ghlWebhookUrl) {
    try {
      const hookRes = await fetch(ghlWebhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          name,
          email,
          phone,
          telegram,
          plan,
          broker: broker || "None / Direct",
          tags,
          source: "Phd Fx & Gold Trader LP4",
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!hookRes.ok) {
        console.error("GHL webhook failed:", hookRes.status);
        if (!results.api) {
          return NextResponse.json(
            { ok: false, error: "Webhook submission failed. Please try again." },
            { status: 502 }
          );
        }
      } else {
        results.webhook = true;
      }
    } catch (err) {
      console.error("GHL webhook error:", err);
      if (!results.api) {
        return NextResponse.json(
          { ok: false, error: "Network error while submitting form." },
          { status: 502 }
        );
      }
    }
  }

  if (!ghlApiKey && !ghlWebhookUrl) {
    console.warn(
      "GHL CRM env vars (GHL_API_KEY + GHL_LOCATION_ID or GHL_WEBHOOK_URL) are not configured."
    );
  }

  return NextResponse.json({
    ok: true,
    synced: Boolean(results.api || results.webhook),
    contactId: results.contactId ?? null,
  });
}
