import { NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs"; // Password hash karne ke liye (npm install bcryptjs aur @types/bcryptjs)

export async function POST(req: Request) {
  try {
     if (!req.headers.get("content-type")?.includes("application/json")) {
      return NextResponse.json({ error: "Content-Type must be application/json" }, { status: 400 });
    }
    const { email, otp, newPassword } = await req.json();

    if (!email || !otp || !newPassword) {
      return NextResponse.json({ error: "All fields are required" }, { status: 400 });
    }

    // 1. Fetch user from DB
    const [user] = await db.select().from(users).where(eq(users.email, email.toLowerCase()));

    if (!user || !user.otp || !user.otpExpires) {
      return NextResponse.json({ error: "Invalid request" }, { status: 400 });
    }

    // 2. Check if OTP is expired
    if (new Date() > new Date(user.otpExpires)) {
      return NextResponse.json({ error: "OTP has expired. Please request a new one." }, { status: 400 });
    }

    // 3. Match OTP
    if (user.otp !== otp) {
      return NextResponse.json({ error: "Incorrect OTP code" }, { status: 400 });
    }

    // 4. Hash new password & update database
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await db.update(users)
      .set({ 
        password: hashedPassword, 
        otp: null,          // Clear OTP after success
        otpExpires: null 
      })
      .where(eq(users.email, email.toLowerCase()));

    return NextResponse.json({ message: "Password updated successfully" }, { status: 200 });

  } catch (error: any) {  // ✅ REPLACE YOUR EXISTING CATCH WITH THIS
    console.error("VERIFY_OTP_ERROR:", error);
    return NextResponse.json(
      { error: error?.message || "Internal server error" }, 
      { status: 500 }
    );
  }
}