import { NextResponse } from "next/server";
import { Resend } from "resend";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface ContactPayload {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  /** Hidden honeypot field for spam bots */
  website?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent accept for spam bots that fill hidden honeypot field
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const topic = (body.topic ?? "General Inquiry").trim().slice(0, 80);
    const message = (body.message ?? "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter your name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 5 || message.length > 5000) {
      return NextResponse.json(
        { error: "Please enter a message (5–5000 characters)." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error("[contact] Missing RESEND_API_KEY environment variable.");
      return NextResponse.json(
        {
          error:
            "Email service is not configured yet. Please email info@qevoras.com directly.",
        },
        { status: 503 }
      );
    }

    const resend = new Resend(apiKey);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "Qevoras <contact@qevoras.com>";
    const toAddress = process.env.CONTACT_TO_EMAIL || "info@qevoras.com";

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeTopic = escapeHtml(topic);
    const safeMessageHtml = escapeHtml(message).replace(/\n/g, "<br />");

    const { data, error } = await resend.emails.send({
      from: fromAddress,
      to: [toAddress],
      replyTo: email,
      subject: `[Qevoras · ${topic}] Message from ${name}`,
      text: [
        `New Qevoras Contact Submission`,
        `==============================`,
        `Name:  ${name}`,
        `Email: ${email}`,
        `Topic: ${topic}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background:#f7d9c6; padding:32px 16px; color:#1d1a1c;">
          <div style="max-width:560px; margin:0 auto; background:#ffffff; border-radius:16px; overflow:hidden; border:1px solid rgba(29,26,28,0.08);">
            <div style="background:linear-gradient(135deg,#4b3944,#4a0f3a); padding:24px 28px; color:#ffffff;">
              <div style="font-size:11px; letter-spacing:0.12em; text-transform:uppercase; color:#f7d9c6; font-weight:700;">Qevoras Contact</div>
              <h1 style="margin:6px 0 0; font-size:22px; font-weight:600;">${safeTopic}</h1>
            </div>
            <div style="padding:24px 28px;">
              <table style="width:100%; border-collapse:collapse; margin-bottom:20px; font-size:14px;">
                <tr>
                  <td style="padding:6px 0; color:#8a7f83; width:80px;">From</td>
                  <td style="padding:6px 0; font-weight:600; color:#1d1a1c;">${safeName}</td>
                </tr>
                <tr>
                  <td style="padding:6px 0; color:#8a7f83;">Email</td>
                  <td style="padding:6px 0;"><a href="mailto:${safeEmail}" style="color:#4a0f3a; font-weight:600; text-decoration:none;">${safeEmail}</a></td>
                </tr>
                <tr>
                  <td style="padding:6px 0; color:#8a7f83;">Topic</td>
                  <td style="padding:6px 0; color:#1d1a1c;">${safeTopic}</td>
                </tr>
              </table>
              <div style="background:#fdf4ee; border-radius:12px; padding:18px 20px; font-size:14px; line-height:1.65; color:#1d1a1c; border:1px solid rgba(29,26,28,0.06);">
                ${safeMessageHtml}
              </div>
              <p style="margin:20px 0 0; font-size:12px; color:#8a7f83;">
                Hit reply to respond directly to ${safeName} (${safeEmail}).
              </p>
            </div>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend error:", error);
      return NextResponse.json(
        {
          error:
            "Unable to deliver your message right now. Please email info@qevoras.com directly.",
        },
        { status: 502 }
      );
    }

    console.info("[contact] Email sent via Resend. ID:", data?.id);
    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    console.error("[contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Invalid request. Please try again." },
      { status: 400 }
    );
  }
}
