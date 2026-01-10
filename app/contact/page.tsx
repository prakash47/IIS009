"use client";

import { ContactForm } from "@/components/contact-form";
import { Accordion, AccordionItem, Card, CardBody } from "@heroui/react";

export default function Contact() {
    return (
        <div className="py-16 px-4 flex flex-col gap-16">
            {/* Header */}
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-6">Get in Touch</h1>
                <p className="text-xl text-default-400">
                    Ready to plan your dream celebration? Fill out the form below or visit our office.
                </p>
            </div>

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form Section */}
                <div className="bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-3xl shadow-xl h-fit">
                    <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>
                    <ContactForm />
                </div>

                {/* Info & Map Section */}
                <div className="flex flex-col gap-8">
                    {/* Contact Info Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Card className="bg-default-50/50 border border-white/10">
                            <CardBody className="p-6">
                                <h3 className="font-bold text-lg mb-2 text-primary">Call Us</h3>
                                <p className="text-xl font-semibold">+91 98765 43210</p>
                                <p className="text-default-400">Mon-Sat, 9am - 7pm</p>
                            </CardBody>
                        </Card>
                        <Card className="bg-default-50/50 border border-white/10">
                            <CardBody className="p-6">
                                <h3 className="font-bold text-lg mb-2 text-primary">Email Us</h3>
                                <p className="text-xl font-semibold">hello@utsav.com</p>
                                <p className="text-default-400">24/7 Online Support</p>
                            </CardBody>
                        </Card>
                    </div>

                    {/* Map Placeholder */}
                    <div className="w-full h-[300px] bg-default-100 rounded-3xl relative overflow-hidden group">

                        {/* In a real app, embed Google Maps iframe here */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30164.736932560868!2d72.8258!3d19.1136!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c9e0a0a0a0a0%3A0x0!2sAndheri%20West%2C%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0, filter: 'grayscale(1) contrast(1.2) opacity(0.7)' }}
                            allowFullScreen={true}
                            loading="lazy"
                        />
                    </div>

                    {/* FAQ Section */}
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
                        <Accordion variant="splitted">
                            <AccordionItem key="1" aria-label="Process" title="What is your booking process?">
                                We start with a free consultation. Once you are happy with our proposal, we require a 40% advance to block your dates and begin the design process.
                            </AccordionItem>
                            <AccordionItem key="2" aria-label="Travel" title="Do you charge for travel?">
                                For events within Mumbai, travel is included. For destination weddings, travel and accommodation for the core team are charged at actuals.
                            </AccordionItem>
                            <AccordionItem key="3" aria-label="Vendors" title="Can we bring our own vendors?">
                                Yes! We are happy to work with your preferred vendors, or we can recommend our trusted partners for catering, decor, and photography.
                            </AccordionItem>
                        </Accordion>
                    </div>
                </div>
            </div>
        </div>
    );
}
