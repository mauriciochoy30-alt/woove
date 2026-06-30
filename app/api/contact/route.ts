import { NextRequest, NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

const SERVICE_LABELS: Record<string, string> = {
  web: "Website Design & Development",
  ux: "UX/UI Strategy & Audits",
  seo: "SEO & Organic Growth",
  brand: "Branding & Content Creation",
  full: "Full integrated project",
  other: "Not sure yet",
}

export async function POST(req: NextRequest) {
  const { name, email, website, service, message } = await req.json()

  if (!name || !email || !service || !message) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
  }

  const serviceLabel = SERVICE_LABELS[service] ?? service

  const { error } = await resend.emails.send({
    from: "Woove Contact <onboarding@resend.dev>",
    to: "mcs7854@gmail.com",
    replyTo: email,
    subject: `New project inquiry from ${name}`,
    html: `
      <div style="font-family:'Helvetica Neue',Arial,sans-serif;max-width:600px;margin:0 auto;background:#FAF8F5;padding:40px;border-radius:4px;">
        <div style="margin-bottom:32px;padding-bottom:24px;border-bottom:2px solid #C1624A;">
          <span style="font-family:Georgia,serif;font-size:28px;color:#1C1917;letter-spacing:-0.5px;">Woove</span><span style="display:inline-block;width:7px;height:7px;border-radius:50%;background:#C1624A;margin-left:2px;vertical-align:super;"></span>
        </div>

        <h2 style="font-family:Georgia,serif;font-size:22px;color:#1C1917;font-weight:400;margin:0 0 24px;">New project inquiry</h2>

        <table style="width:100%;border-collapse:collapse;">
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;width:140px;">
              <span style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#7A6E64;">Name</span>
            </td>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;color:#1C1917;font-size:15px;">${name}</td>
          </tr>
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;">
              <span style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#7A6E64;">Email</span>
            </td>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;">
              <a href="mailto:${email}" style="color:#C1624A;text-decoration:none;font-size:15px;">${email}</a>
            </td>
          </tr>
          ${website ? `
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;">
              <span style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#7A6E64;">Website</span>
            </td>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;">
              <a href="${website}" style="color:#C1624A;text-decoration:none;font-size:15px;">${website}</a>
            </td>
          </tr>
          ` : ""}
          <tr>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;">
              <span style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#7A6E64;">Service</span>
            </td>
            <td style="padding:12px 0;border-bottom:1px solid #E5DDD4;color:#1C1917;font-size:15px;">${serviceLabel}</td>
          </tr>
        </table>

        <div style="margin-top:28px;">
          <span style="font-size:11px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#7A6E64;">Message</span>
          <p style="margin:12px 0 0;color:#1C1917;font-size:15px;line-height:1.7;white-space:pre-wrap;">${message}</p>
        </div>

        <div style="margin-top:40px;padding-top:24px;border-top:1px solid #E5DDD4;font-size:12px;color:#B5A99A;">
          Sent via woove.studio contact form
        </div>
      </div>
    `,
  })

  if (error) {
    console.error("Resend error:", error)
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 })
  }

  return NextResponse.json({ ok: true })
}
