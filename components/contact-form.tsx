"use client";

import { useActionState } from "react";
import { submitContactForm } from "@/actions/contact";
import { Button, Input, Select, SelectItem, Textarea, DatePicker } from "@heroui/react";
import { SubmitButton } from "./submit-button"; // Separate component for status

const eventTypes = [
    { key: "wedding", label: "Wedding" },
    { key: "corporate", label: "Corporate Event" },
    { key: "social", label: "Social Gathering" },
    { key: "other", label: "Other" },
];

const initialState = {
    success: false,
    message: "",
    errors: {} as Record<string, string[]>,
};

export function ContactForm() {
    const [state, formAction] = useActionState(submitContactForm, initialState);

    if (state.success) {
        return (
            <div className="p-8 bg-green-50 border border-green-200 rounded-2xl text-center">
                <h2 className="text-2xl font-bold text-green-700 mb-2">Request Received!</h2>
                <p className="text-green-600">{state.message}</p>
                <Button
                    className="mt-6"
                    variant="flat"
                    color="success"
                    onPress={() => window.location.reload()}
                >
                    Send Another
                </Button>
            </div>
        )
    }

    return (
        <form action={formAction} className="flex flex-col gap-8 text-left">
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1 flex flex-col gap-2">
                    <label htmlFor="name" className="font-bold text-foreground text-lg">Full Name <span className="text-red-500">*</span></label>
                    <Input
                        isRequired
                        id="name"
                        name="name"
                        aria-label="Full Name"
                        placeholder="e.g. Rahul Sharma"
                        isInvalid={!!state.errors?.name}
                        errorMessage={state.errors?.name?.[0]}
                        variant="bordered"
                        classNames={{
                            inputWrapper: "border-2 border-default-200 hover:border-primary focus-within:border-primary shadow-sm h-14 bg-white px-4"
                        }}
                    />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                    <label htmlFor="email" className="font-bold text-foreground text-lg">Email Address <span className="text-red-500">*</span></label>
                    <Input
                        isRequired
                        id="email"
                        name="email"
                        type="email"
                        aria-label="Email Address"
                        placeholder="e.g. rahul@example.com"
                        isInvalid={!!state.errors?.email}
                        errorMessage={state.errors?.email?.[0]}
                        variant="bordered"
                        classNames={{
                            inputWrapper: "border-2 border-default-200 hover:border-primary focus-within:border-primary shadow-sm h-14 bg-white px-4"
                        }}
                    />
                </div>
            </div>

            <div className="flex flex-col md:flex-row gap-8 relative z-20">
                <div className="flex-1 flex flex-col gap-2">
                    <label htmlFor="eventType" className="font-bold text-foreground text-lg">Event Type <span className="text-red-500">*</span></label>
                    <Select
                        isRequired
                        id="eventType"
                        name="eventType"
                        aria-label="Event Type"
                        placeholder="Select an event type"
                        isInvalid={!!state.errors?.eventType}
                        errorMessage={state.errors?.eventType?.[0]}
                        variant="bordered"
                        classNames={{
                            trigger: "border-2 border-default-200 hover:border-primary focus-within:border-primary shadow-sm h-14 bg-white items-center px-4",
                            popoverContent: "bg-white z-50 border border-default-200 shadow-xl rounded-xl"
                        }}
                        disableAnimation={false}
                    >
                        {eventTypes.map((type) => (
                            <SelectItem key={type.key} className="text-lg py-2">{type.label}</SelectItem>
                        ))}
                    </Select>
                </div>

                <div className="flex-1 flex flex-col gap-2">
                    <label htmlFor="eventDate" className="font-bold text-foreground text-lg">Event Date <span className="text-red-500">*</span></label>
                    <Input
                        isRequired
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        aria-label="Event Date"
                        isInvalid={!!state.errors?.eventDate}
                        errorMessage={state.errors?.eventDate?.[0]}
                        variant="bordered"
                        classNames={{
                            inputWrapper: "border-2 border-default-200 hover:border-primary focus-within:border-primary shadow-sm h-14 bg-white px-4"
                        }}
                    />
                </div>
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="guests" className="font-bold text-foreground text-lg">Estimated Guests <span className="text-red-500">*</span></label>
                <Input
                    isRequired
                    id="guests"
                    name="guests"
                    type="number"
                    aria-label="Estimated Guests"
                    placeholder="e.g. 500"
                    variant="bordered"
                    classNames={{
                        inputWrapper: "border-2 border-default-200 hover:border-primary focus-within:border-primary shadow-sm h-14 bg-white px-4"
                    }}
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="message" className="font-bold text-foreground text-lg">Additional Details</label>
                <Textarea
                    id="message"
                    name="message"
                    aria-label="Additional Details"
                    placeholder="Tell us about your vision, themes, or special requests..."
                    variant="bordered"
                    minRows={6}
                    classNames={{
                        inputWrapper: "border-2 border-default-200 hover:border-primary focus-within:border-primary shadow-sm bg-white px-4 py-3"
                    }}
                />
            </div>

            {state.message && !state.success && (
                <p className="text-red-500 text-sm text-center font-bold bg-red-50 p-3 rounded-lg border border-red-100">{state.message}</p>
            )}

            <SubmitButton />
        </form>
    );
}
