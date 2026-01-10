"use client";

import { Card, CardHeader, CardBody, CardFooter, Button, Image, Chip } from "@heroui/react";
import Link from "next/link";
import { motion } from "framer-motion";

const services = [
    {
        title: "Wedding Planning",
        description: "From venue selection to the final send-off, we ensure your big day is nothing short of magical. We handle decor, catering, guests management, and rituals with specialized attention.",
        image: "/wedding.png",
        features: ["Venue Scouting", "Decor Design", "Guest Management", "Catering Coordination"]
    },
    {
        title: "Corporate Events",
        description: "Launch parties, conferences, and team-building retreats executed with professionalism. We create environments that impress your stakeholders and engage your employees.",
        image: "/corporate.png",
        features: ["AV Production", "Branding", "Logistics", "Stage Management"]
    },
    {
        title: "Social Gatherings",
        description: "Celebrate milestones like birthdays, anniversaries, and reunions. We bring the fun, food, and festive atmosphere while you make memories with loved ones.",
        image: "/decor_gold.png",
        features: ["Theme Parties", "Entertainment", "Photography", "Custom Menus"]
    },
];

const packages = [
    {
        name: "Silver",
        price: "From ₹2 Lakhs",
        desc: "Essential coordination for intimate gatherings.",
        features: ["Day-of Coordination", "Vendor Recommendations", "Timeline Creation"]
    },
    {
        name: "Gold",
        price: "From ₹5 Lakhs",
        desc: "Full planning service for standard events.",
        features: ["Full Event Design", "Budget Management", "Vendor Negotiations", "Unlimited Meetings"],
        popular: true
    },
    {
        name: "Platinum",
        price: "Custom",
        desc: "Luxury end-to-end experience for grand celebrations.",
        features: ["White Glove Service", "Celebrity Artist Management", "Destination Logistics", "24/7 Concierge"]
    }
];

export default function Services() {
    return (
        <div className="py-16 flex flex-col gap-24 font-sans text-foreground">
            {/* Header */}
            <div className="text-center px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary">Our Services</h1>
                <p className="text-xl text-default-600 max-w-2xl mx-auto">
                    Comprehensive event management solutions tailored to your unique needs. We handle the stress so you can handle the applause.
                </p>
            </div>

            {/* Main Services Grid */}
            <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-8">
                {services.map((service, index) => (
                    <Card key={index} className="py-4 h-full border border-foreground/5 shadow-md hover:shadow-xl transition-all items-center text-center">
                        <CardHeader className="pb-0 pt-2 px-4 flex-col items-center">
                            <h4 className="font-bold text-2xl mb-2 text-primary">{service.title}</h4>
                        </CardHeader>
                        <CardBody className="overflow-visible py-2">
                            <Image
                                alt={service.title}
                                className="object-cover rounded-xl w-full h-[250px]"
                                src={service.image}
                            />
                            <p className="text-default-500 mt-6 mb-4 leading-relaxed font-medium">
                                {service.description}
                            </p>
                            <ul className="space-y-3 mt-6 mb-8 flex-grow">
                                {service.features.map((feat, i) => (
                                    <li key={i} className="flex items-start gap-3">
                                        <span className="text-secondary font-bold mt-1">•</span>
                                        <span className="text-default-600 font-medium leading-snug">{feat}</span>
                                    </li>
                                ))}
                            </ul>
                        </CardBody>
                        <CardFooter>
                            <Button as={Link} href="/contact" color="primary" variant="solid" fullWidth size="lg" className="text-[#1e1b4b] font-bold shadow-lg">
                                Get a Quote
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>

            {/* Packages Section */}
            <section className="bg-white py-24 border-y border-foreground/5">
                <div className="container mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 text-foreground">Service Packages</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {packages.map((pkg, idx) => (
                            <div key={idx} className={`relative p-8 rounded-3xl border ${pkg.popular ? 'border-primary bg-primary/5 scale-105 shadow-xl' : 'border-foreground/10 bg-white shadow-md'} flex flex-col transition-transform`}>
                                {pkg.popular && (
                                    <div className="absolute top-0 right-0 -mt-4 mr-4 bg-white text-primary px-4 py-1 rounded-full text-sm font-bold shadow-lg border border-foreground/10 z-30">
                                        Most Popular
                                    </div>
                                )}
                                <h3 className="text-2xl font-bold mb-2 text-foreground">{pkg.name}</h3>
                                <p className="text-3xl font-bold text-secondary mb-4">{pkg.price}</p>
                                <p className="text-default-500 mb-8">{pkg.desc}</p>
                                <ul className="space-y-4 mb-8 flex-grow">
                                    {pkg.features.map((feat, i) => (
                                        <li key={i} className="flex items-center gap-3">
                                            <span className="text-green-600 font-bold">✓</span>
                                            <span className="text-default-600">{feat}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Button as={Link} href="/contact" color={pkg.popular ? "primary" : "default"} variant={pkg.popular ? "shadow" : "bordered"} fullWidth className={`font-bold ${pkg.popular ? 'text-[#1e1b4b]' : 'border-gray-300 shadow-md'}`}>
                                    Choose {pkg.name}
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="container mx-auto px-4 mb-16">
                <div className="flex flex-col md:flex-row gap-16 items-center">
                    <div className="w-full md:w-1/2">
                        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground">Why We Are Different</h2>
                        <p className="text-lg text-default-600 mb-8 leading-relaxed">
                            We don't just plan events; we curate experiences. Our approach is rooted in a deep understanding of human connection and celebration.
                        </p>
                        <ul className="space-y-6">
                            {[
                                "Dedicated Event Manager for every client",
                                "Transparent vendor pricing - no hidden markups",
                                "Access to exclusive venues not available to public",
                                "Custom mobile app for guest management"
                            ].map((item, i) => (
                                <li key={i} className="flex items-center gap-4 text-xl text-foreground">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">★</div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="w-full md:w-1/2">
                        <Image
                            src="/indian_couple.png"
                            alt="Luxury Setup"
                            className="rounded-[3rem] shadow-2xl skew-x-2 hover:skew-x-0 transition-transform duration-500 w-full"
                        />
                    </div>
                </div>
            </section>
        </div >
    );
}
