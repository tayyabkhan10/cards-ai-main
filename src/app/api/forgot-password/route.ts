import { NextResponse } from "next/server";
import { db } from "@/db"; 
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import nodemailer from "nodemailer";

export const runtime = "nodejs"; // Nodemailer ke liye zaroori hai

export async function POST(req: Request) {
  try {
     if (!req.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
    }
    // Check karein ki request body khali to nahi hai ya header sahi hai
    const contentType = req.headers.get("content-type");
    if (!contentType || !contentType.includes("application/json")) {
      return NextResponse.json({ error: "Invalid Content-Type. Expected application/json" }, { status: 400 });
    }

    // Safe parsing ke liye variable pehle declare karein
    let body;
    try {
      body = await req.json();
    } catch (parseErr) {
      return NextResponse.json({ error: "Invalid JSON format in request body" }, { status: 400 });
    }

    const { email } = body;

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    // 1. Check if user exists
const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));    
    if (!user) {
      return NextResponse.json({ error: "User not found with this email" }, { status: 404 });
    }

    // 2. Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 10 * 60 * 1000); 

    // 3. Save OTP to Neon Database
    await db.update(users)
      .set({ otp, otpExpires })
      .where(eq(users.email, email.toLowerCase()));

    // 4. Nodemailer Transporter Config
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 5. Send Email
    await transporter.sendMail({
      from: `"Card Creator" <${process.env.SMTP_USER}>`,
      to: email,
      subject: "Password Reset Verification Code",
      html: `
        <div style="font-family: sans-serif; padding: 20px; max-width: 500px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2 style="color: #9333ea;">Reset Your Password</h2>
          <p>Thank you for signing up with Cards AI. Your One-Time Password (OTP) for email verification , Please use this code to complete your verification process. This OTP is valid for the next 10 minutes. For your security, please do not share this code with anyone. If you did not request this verification, you may safely ignore this email.</p>
          <div style="font-size: 32px; font-weight: bold; color: #9333ea; letter-spacing: 4px; margin: 20px 0; text-align: center;">
            ${otp}
          </div>
          <p style="font-size: 13px; color: #6b7280;">Yeh code sirf 10 minutes ke liye valid hai. Agar aapne yeh request nahi ki, to is email ka koi jawab na dein.</p>
        </div>
      `,
    });

    return NextResponse.json({ message: "OTP sent successfully" }, { status: 200 });

  } catch (error: any) {  // ✅ REPLACE YOUR EXISTING CATCH WITH THIS
    console.error("FORGOT_PASSWORD_ERROR:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error" }, 
      { status: 500 }
    );
  }
}