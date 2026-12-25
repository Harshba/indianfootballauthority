import { getDb } from "@/db";
import type { ContactMessage } from "@/db/schema";
import { isRecord } from "@/lib/api-utils";
import { sendAdminNotification } from "@/lib/email-notifications";

export const runtime = "nodejs";

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function readText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Request body must be valid JSON." }, { status: 400 });
  }
  if (!isRecord(body)) {
    return Response.json({ ok: false, error: "Request body must be a JSON object." }, { status: 400 });
  }

  const name = readText(body.name);
  const email = readText(body.email);
  const phone = readText(body.phone);
  const subject = readText(body.subject);
  const message = readText(body.message);

  if (!name || !email || !message) {
    return Response.json(
      { ok: false, error: "Name, email and message are required." },
      { status: 400 },
    );
  }
  if (!isValidEmail(email)) {
    return Response.json(
      { ok: false, error: "Please provide a valid email address." },
      { status: 400 },
    );
  }
  if (
    name.length > 120 ||
    email.length > 160 ||
    phone.length > 30 ||
    subject.length > 200 ||
    message.length > 3000
  ) {
    return Response.json(
      { ok: false, error: "One or more fields exceed the allowed length." },
      { status: 400 },
    );
  }

  try {
    const savedMessage: ContactMessage = {
      name,
      email,
      phone: phone || null,
      subject: subject || null,
      message,
      status: "unread",
      createdAt: new Date(),
    };
    const result = await getDb().collection<ContactMessage>("contactMessages").insertOne(savedMessage);
    const notification = await sendAdminNotification({
      subject: "New website contact message",
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Subject: ${subject || "Not provided"}`,
        "",
        message,
      ].join("\n"),
      replyTo: email,
    });

    if (notification.status !== "sent") {
      console.warn("Contact message notification was not sent", notification);
    }

    return Response.json(
      { ok: true, id: result.insertedId.toString(), notification: notification.status },
      { status: 201 },
    );
  } catch (error) {
    console.error("Contact message submission failed", error);
    return Response.json(
      { ok: false, error: "Unable to send your message right now. Please try again later." },
      { status: 500 },
    );
  }
}
