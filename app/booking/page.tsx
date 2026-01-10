"use client";

import { useActionState } from "react";
import { submitBookingForm } from "@/actions/booking";
import { Button, Input, Textarea, Select, SelectItem, DatePicker } from "@heroui/react";

const initialState = {
    success: false,
    message: "",
    errors: {} as Record<string, string[]>,
};

export default function Booking() {
    const [state, formAction] = useActionState(submitBookingForm, initialState);
    return (
        <div className="py-24 px-4 max-w-3xl mx-auto font-sans text-foreground">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 text-primary">Book a Consultation</h1>
                <p className="text-xl text-default-600">
                    Schedule a 30-minute discovery call with our lead planners. Let's start planning your dream event.
                </p>
            </div>

            {state.success ? (
                <div className="bg-green-50 border border-green-200 rounded-2xl p-10 text-center shadow-lg">
                    <h2 className="text-3xl font-bold text-green-800 mb-4">You're Booked!</h2>
                    <p className="text-xl text-green-700 mb-8">{state.message}</p>
                    <Button
                        color="success"
                        variant="flat"
                        size="lg"
                        className="font-bold"
                        onPress={() => window.location.reload()}
                    >
                        Book Another
                    </Button>
                </div>
            ) : (
                <form action={formAction} className="flex flex-col gap-8 bg-white p-10 rounded-[2rem] shadow-xl border border-foreground/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col gap-2">
                            <label className="text-base font-bold text-foreground">First Name <span className="text-red-500">*</span></label>
                            <Input
                                name="firstName"
                                isRequired
                                aria-label="First Name"
                                placeholder="Type here..."
                                variant="bordered"
                                isInvalid={!!state.errors?.firstName}
                                errorMessage={state.errors?.firstName?.[0]}
                                classNames={{
                                    inputWrapper: "border-2 group-data-[focus=true]:border-primary h-14 bg-white px-4"
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-base font-bold text-foreground">Last Name <span className="text-red-500">*</span></label>
                            <Input
                                name="lastName"
                                isRequired
                                aria-label="Last Name"
                                placeholder="Type here..."
                                variant="bordered"
                                isInvalid={!!state.errors?.lastName}
                                errorMessage={state.errors?.lastName?.[0]}
                                classNames={{
                                    inputWrapper: "border-2 group-data-[focus=true]:border-primary h-14 bg-white px-4"
                                }}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-base font-bold text-foreground">Email Address <span className="text-red-500">*</span></label>
                        <Input
                            name="email"
                            isRequired
                            type="email"
                            aria-label="Email Address"
                            placeholder="john@example.com"
                            variant="bordered"
                            isInvalid={!!state.errors?.email}
                            errorMessage={state.errors?.email?.[0]}
                            classNames={{
                                inputWrapper: "border-2 group-data-[focus=true]:border-primary h-14 bg-white px-4"
                            }}
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex flex-col gap-2">
                            <label className="text-base font-bold text-foreground">Phone Number <span className="text-red-500">*</span></label>
                            <Input
                                name="phone"
                                isRequired
                                type="tel"
                                aria-label="Phone Number"
                                placeholder="+91..."
                                variant="bordered"
                                isInvalid={!!state.errors?.phone}
                                errorMessage={state.errors?.phone?.[0]}
                                classNames={{
                                    inputWrapper: "border-2 group-data-[focus=true]:border-primary h-14 bg-white px-4"
                                }}
                            />
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-base font-bold text-foreground">Preferred Date <span className="text-red-500">*</span></label>
                            <Input
                                name="date"
                                isRequired
                                type="date"
                                aria-label="Preferred Date"
                                variant="bordered"
                                isInvalid={!!state.errors?.date}
                                errorMessage={state.errors?.date?.[0]}
                                classNames={{
                                    inputWrapper: "border-2 group-data-[focus=true]:border-primary h-14 bg-white px-4"
                                }}
                            />
                        </div>
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-base font-bold text-foreground">Consultation Topic <span className="text-red-500">*</span></label>
                        <Select
                            name="topic"
                            isRequired
                            aria-label="Consultation Topic"
                            placeholder="Select a topic"
                            variant="bordered"
                            isInvalid={!!state.errors?.topic}
                            errorMessage={state.errors?.topic?.[0]}
                            classNames={{
                                trigger: "border-2 group-data-[focus=true]:border-primary h-14 bg-white px-4",
                                popoverContent: "bg-white z-50 border border-default-200 shadow-xl rounded-xl"
                            }}
                        >
                            <SelectItem key="wedding">Wedding Planning</SelectItem>
                            <SelectItem key="corporate">Corporate Event</SelectItem>
                            <SelectItem key="pricing">Pricing & Packages</SelectItem>
                            <SelectItem key="other">Other</SelectItem>
                        </Select>
                    </div>

                    {state.message && !state.success && (
                        <p className="text-red-500 text-center font-bold">{state.message}</p>
                    )}

                    <Button type="submit" color="primary" size="lg" className="w-full font-bold text-[#1e1b4b] text-lg py-8 shadow-lg mt-4">
                        Confirm Booking
                    </Button>
                    <p className="text-center text-sm text-default-500">We will send a calendar invite to your email shortly.</p>
                </form>
            )}
        </div>
    );
}
