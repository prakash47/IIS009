"use server";

import { z } from "zod";
import { Resend } from "resend";
import { after } from "next/server";

const schema = z.object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    eventType: z.string().min(1, "Please select an event type"),
    eventDate: z.string().min(1, "Please select a date"),
    guests: z.string().min(1, "Please enter number of guests"),
    message: z.string().min(1, "Please provide some details"),
});

type ActionState = {
    success: boolean;
    message: string;
    errors?: {
        [K in keyof z.infer<typeof schema>]?: string[];
    };
};

export async function submitContactForm(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const validatedFields = schema.safeParse({
        name: formData.get("name"),
        email: formData.get("email"),
        eventType: formData.get("eventType"),
        eventDate: formData.get("eventDate"),
        guests: formData.get("guests"),
        message: formData.get("message"),
    });

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Please fix the errors below.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { name, email, eventType, eventDate, guests, message } = validatedFields.data;

    // Use after() to handle side-effects without blocking the response
    after(async () => {
        try {
            const resend = new Resend(process.env.RESEND_API_KEY || "re_123456789"); // Fallback for dev without key

            // Simulate email sending if no key provided in env, otherwise send real
            if (!process.env.RESEND_API_KEY) {
                console.log("Mocking email send via Resend to:", email);
                return;
            }

            await resend.emails.send({
                from: "Utsav Events <onboarding@resend.dev>",
                to: ["delivered@resend.dev"], // In prod, this would be the admin email
                subject: `New Quote Request: ${eventType}`,
                html: `
          <h1>New Lead</h1>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Type:</strong> ${eventType}</p>
          <p><strong>Date:</strong> ${eventDate}</p>
          <p><strong>Guests:</strong> ${guests}</p>
        `,
            });
        } catch (error) {
            console.error("Failed to send email in background:", error);
        }
    });

    return {
        success: true,
        message: "Thank you! We have received your request and will contact you shortly.",
    };
}
