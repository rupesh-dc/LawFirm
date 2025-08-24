import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import * as z from "zod";

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(10),
  practiceArea: z.string().min(1),
  urgency: z.string().min(1),
  message: z.string().min(10),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Validate the data
    const validatedData = contactSchema.parse(body);
    
    // Create nodemailer transporter
    const transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email template for the law firm
    const firmEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
          New Contact Form Submission
        </h2>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">Client Information</h3>
          <p><strong>Name:</strong> ${validatedData.name}</p>
          <p><strong>Email:</strong> ${validatedData.email}</p>
          <p><strong>Phone:</strong> ${validatedData.phone}</p>
          <p><strong>Practice Area:</strong> ${validatedData.practiceArea}</p>
          <p><strong>Urgency:</strong> ${validatedData.urgency}</p>
        </div>
        
        <div style="background-color: #fff; padding: 20px; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h3 style="color: #374151; margin-top: 0;">Message</h3>
          <p style="white-space: pre-wrap; line-height: 1.6;">${validatedData.message}</p>
        </div>
        
        <div style="margin-top: 20px; padding: 15px; background-color: #fef3c7; border-radius: 8px;">
          <p style="margin: 0; font-size: 14px; color: #92400e;">
            <strong>Urgency Level:</strong> ${validatedData.urgency}
            ${validatedData.urgency === "emergency" ? " - Please respond immediately!" : ""}
          </p>
        </div>
      </div>
    `;

    // Email template for the client
    const clientEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #1e40af; border-bottom: 2px solid #3b82f6; padding-bottom: 10px;">
          Thank You for Contacting Elite Legal Partners
        </h2>
        
        <p>Dear ${validatedData.name},</p>
        
        <p>Thank you for reaching out to Elite Legal Partners. We have received your inquiry regarding <strong>${validatedData.practiceArea}</strong> and will review your message promptly.</p>
        
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3 style="color: #374151; margin-top: 0;">What happens next?</h3>
          <ul style="color: #6b7280;">
            <li>One of our experienced attorneys will review your case</li>
            <li>We'll contact you within 24 hours to schedule a consultation</li>
            <li>During the consultation, we'll discuss your legal options</li>
            <li>We'll provide you with a clear path forward</li>
          </ul>
        </div>
        
        <div style="background-color: #ecfdf5; padding: 15px; border-radius: 8px; border-left: 4px solid #10b981;">
          <p style="margin: 0; color: #065f46;">
            <strong>Emergency Contact:</strong> If this is an urgent legal matter, please call our emergency line at (555) 123-4568.
          </p>
        </div>
        
        <p style="margin-top: 20px;">Best regards,<br>The Elite Legal Partners Team</p>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #e5e7eb; font-size: 14px; color: #6b7280;">
          <p>Elite Legal Partners<br>
          123 Legal Plaza, Suite 500<br>
          New York, NY 10001<br>
          Phone: (555) 123-4567<br>
          Email: contact@elitelegal.com</p>
        </div>
      </div>
    `;

    // Send email to the law firm
    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@elitelegal.com",
      to: process.env.CONTACT_EMAIL || "contact@elitelegal.com",
      subject: `New Contact Form Submission - ${validatedData.practiceArea} (${validatedData.urgency} priority)`,
      html: firmEmailHtml,
      replyTo: validatedData.email,
    });

    // Send confirmation email to the client
    await transporter.sendMail({
      from: process.env.SMTP_FROM || "noreply@elitelegal.com",
      to: validatedData.email,
      subject: "Thank you for contacting Elite Legal Partners",
      html: clientEmailHtml,
    });

    return NextResponse.json(
      { message: "Contact form submitted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid form data", details: error.errors },
        { status: 400 }
      );
    }
    
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
