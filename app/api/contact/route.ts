import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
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
      return NextResponse.json({ success: true });
    }

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Missing required fields" },
        { status: 400 }
      );
    }

    // 验证邮箱格式
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Invalid email address" },
        { status: 400 }
      );
    }

    const emailSubject = `[${subject || "General Inquiry"}] Contact Form – MENARUSH`;

    const html = `
      <h2>New Contact Form Submission</h2>
      <table style="border-collapse: collapse;">
        <tr><td><strong>Name:</strong></td><td>${name}</td></tr>
        <tr><td><strong>Email:</strong></td><td>${email}</td></tr>
        <tr><td><strong>Company:</strong></td><td>${company || "-"}</td></tr>
        <tr><td><strong>Subject:</strong></td><td>${subject || "General Inquiry"}</td></tr>
      </table>
      <hr />
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br />")}</p>
    `;

    const data = await resend.emails.send({
      from: "MENARUSH Contact <onboarding@resend.dev>",
      to: ["menarush2022@gmail.com"],
      reply_to: email,
      subject: emailSubject,
      html,
    });

    console.log("EMAIL SENT:", data);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("CONTACT FORM ERROR:", error);
    return NextResponse.json(
      { success: false, error: "Email failed" },
      { status: 500 }
    );
  }
}
