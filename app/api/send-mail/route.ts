import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
    const { to, subject, html } = await req.json();

    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT,
        secure: false,
        auth: {
            user: process.env.SMTP_USERNAME,
            pass: process.env.SMTP_PASSWORD,
        }
    })

    try {
       await transporter.sendMail({
            from: process.env.SMTP_USERNAME,
            to,
            subject,
            html,
        })
        return NextResponse.json({ message: "Email sent successfully" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ message: "Failed to send email"}, {status: 500})
    }
}