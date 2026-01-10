"use server";

import { z } from "zod";
import { Resend } from "resend";
import { after } from "next/server";

const schema = z.object({
    firstName: z.string().min(2, "First name must be at least 2 characters"),
    lastName: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    phone: z.string().min(10, "Phone number must be at least 10 digits"),
    date: z.string().min(1, "Please select a date"),
    topic: z.string().min(1, "Please select a topic"),
});

type ActionState = {
    success: boolean;
    message: string;
    errors?: {
        [K in keyof z.infer<typeof schema>]?: string[];
    };
};

export async function submitBookingForm(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const validatedFields = schema.safeParse({
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        date: formData.get("date"),
        topic: formData.get("topic"),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Please fix the errors below.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { firstName, lastName, email, phone, date, topic } = validatedFields.data;

    after(async () => {
        try {
            const resend = new Resend(process.env.RESEND_API_KEY || "re_123456789");

            if (!process.env.RESEND_API_KEY) {
                console.log("Mocking booking email send to:", email);
                return;
            }

            await resend.emails.send({
                from: "Utsav Events <onboarding@resend.dev>",
                to: ["delivered@resend.dev"],
                subject: `New Consultation Request: ${topic}`,
                html: `
          <h1>New Consultation Booking</h1>
          <p><strong>Name:</strong> ${firstName} ${lastName}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Date:</strong> ${date}</p>
          <p><strong>Topic:</strong> ${topic}</p>
        `,
            });
        } catch (error) {
            console.error("Failed to send booking email:", error);
        }
    });

    return {
        success: true,
        message: "Booking request received! check your email for confirmation.",
    };
}
