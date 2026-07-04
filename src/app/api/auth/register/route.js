import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
})

export async function POST(request) {
    try {
        const { email, name, role } = await request.json();

        if (!email || !name) {
            return NextResponse.json({ error: "Name and Email are required" }, { status: 400 })
        }

        const existingUser = await prisma.user.findUnique({
            where: { email }
        })

        if (existingUser) {
            return NextResponse.json({ error: "Email is already registered! Please login." })

        }

        const otpCode = Math.floor(100000 * Math.random()).toString();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000);

        await prisma.otp.upsert({
            where: { email },
            update: { code: otpCode, expiresAt },
            create: { email, code: otpCode, expiresAt }
        })

        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: "🔒 AI-LMS Verification Code",
            html: `
        <div style="font-family: Arial, sans-serif; padding: 20px; background-color: #f4f4f4;">
          <div style="max-width: 600px; margin: auto; background: white; padding: 20px; rounded: 8px;">
            <h2 style="color: #4f46e5; text-align: center;">Welcome to AI-LMS!</h2>
            <p>Hi ${name},</p>
            <p>Thank you for registering. Please use the following One-Time Password (OTP) to verify your email address. This code is valid for <b>5 minutes</b>.</p>
            <div style="text-align: center; margin: 30px 0;">
              <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #1e1b4b; background: #e0e7ff; padding: 10px 20px; border-radius: 5px;">
                ${otpCode}
              </span>
            </div>
            <p style="color: #6b7280; font-size: 12px; text-align: center;">If you didn't request this, please ignore this email.</p>
          </div>
        </div>
      `,
        };

        await transporter.sendMail(mailOptions);
        return NextResponse.json({ message: "OTP sent successfully", name, email, role }, { status: 200 })
    } catch (error) {
        console.error("Register/OTP Error: ", error);
        return NextResponse.json({ error: "Failed to process registration or send email" }, { status: 500 })
    }
}