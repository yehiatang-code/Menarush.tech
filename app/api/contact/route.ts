import { Resend } from "resend";

export const runtime = "nodejs"; // 必须保留

function esc(v: unknown) {
  return String(v ?? "").replace(/[&<>"']/g, (c) => {
    const map: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return map[c] || c;
  });
}

export async function POST(req: Request) {
  try {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error("RESEND_API_KEY is missing");
    }

    const resend = new Resend(apiKey); // ✅ 放到函数里

    const body = await req.json();

    const {
      name,
      email,
      company,
      subject,
      message,
      website, // honeypot
    } = body;

    // 🛑 Honeypot 防垃圾
    if (website) {
      return Response.json({ success: true });
    }

    if (!name || !email || !message) {
      return Response.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return Response.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    const emailSubject = `[${subject || "General Inquiry"}] Contact Form – MENARUSH`;

    const html = `
      <h2>New Contact Form Submission</h2>
      <table style="border-collapse: collapse;">
        <tr><td><strong>Name:</strong></td><td>${esc(name)}</td></tr>
        <tr><td><strong>Email:</strong></td><td>${esc(email)}</td></tr>
        <tr><td><strong>Company:</strong></td><td>${esc(company || "-")}</td></tr>
        <tr><td><strong>Subject:</strong></td><td>${esc(subject || "General Inquiry")}</td></tr>
      </table>
      <hr />
      <p><strong>Message:</strong></p>
      <p>${esc(message).replace(/\n/g, "<br />")}</p>
    `;

    const { data, error } = await resend.emails.send({
      from: "MENARUSH Contact <onboarding@resend.dev>",
      to: ["menarush2022@gmail.com"],
      reply_to: email,
      subject: emailSubject,
      html,
    });

    if (error) {
      console.error("Resend error:", error);
      return Response.json({ success: false, error: "Email failed" }, { status: 500 });
    }

    console.log("Contact email sent:", data?.id);
    return Response.json({ success: true });
  } catch (err) {
    console.error(err);
    return Response.json({ success: false, error: "Email failed" }, { status: 500 });
  }
}
