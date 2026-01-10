"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@heroui/react";

export function SubmitButton() {
    const { pending } = useFormStatus();

    return (
        <Button
            type="submit"
            color="primary"
            size="lg"
            isLoading={pending}
            className="w-full font-semibold shadow-lg shadow-indigo-500/20"
        >
            {pending ? "Sending..." : "Get Free Quote"}
        </Button>
    );
}
