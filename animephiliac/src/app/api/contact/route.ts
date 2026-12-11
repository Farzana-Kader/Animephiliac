import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  organization: z.string().max(100).optional(),
  email: z.string().email("Please enter a valid email address"),
  category: z.enum(["recruitment", "business", "research", "partnership", "general"]),
  subject: z.string().min(5, "Subject must be at least 5 characters").max(200),
  message: z.string().min(20, "Message must be at least 20 characters").max(5000),
});

const categoryLabels: Record<string, string> = {
  recruitment: "Recruitment / Hiring",
  business: "Business / Project Inquiry",
  research: "Research Collaboration",
  partnership: "Partnership",
  general: "General / Other",
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validation = contactSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json(
        { error: "Validation failed", details: validation.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    const { category, subject } = validation.data;

    // Do not log message bodies or personal data. Only log non-sensitive
    // routing metadata for operational visibility.
    console.log("Contact form submission:", {
      category: categoryLabels[category] || category,
      subjectLength: subject.length,
      timestamp: new Date().toISOString(),
    });

    // TODO: Implement actual email sending
    // For now, we log and return success
    // In production, integrate with:
    // - Resend, SendGrid, or similar email service
    // - Or forward to a ticketing system (Linear, GitHub Issues, etc.)

    // Example with Resend (uncomment and configure):
    /*
    const { Resend } = await import("resend");
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    await resend.emails.send({
      from: "Contact Form <contact@animephiliac.dev>",
      to: [process.env.CONTACT_EMAIL ?? "mkfarzanakader@gmail.com"],
      subject: `[${categoryLabels[category]}] ${subject}`,
      text: emailContent,
      replyTo: email,
    });
    */

    return NextResponse.json(
      { success: true, message: "Message sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}