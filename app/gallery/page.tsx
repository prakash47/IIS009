"use client";

import { Image, Button } from "@heroui/react";
import Link from "next/link";

const photos = [
    { src: "/wedding.png", alt: "Grand Wedding Reception", category: "Wedding", size: "large" },
    { src: "/corporate.png", alt: "Corporate Conference Hall", category: "Corporate", size: "large" },
    { src: "/indian_mandap.png", alt: "Table Setting", category: "Details", size: "medium" },
    { src: "/indian_couple.png", alt: "Bridal Entry", category: "Wedding", size: "medium" },
    { src: "/founder.png", alt: "Keynote Speaker", category: "Corporate", size: "medium" },
    { src: "/decor_gold.png", alt: "Concert Lighting", category: "Social", size: "large" },
    { src: "/happy_clients.png", alt: "Outdoor Setup", category: "Social", size: "medium" },
    { src: "/planning.png", alt: "Wedding Ring", category: "Details", size: "medium" },
];

export default function Gallery() {
    return (
        <div className="py-16 flex flex-col gap-24 font-sans text-foreground">
            <div className="text-center mb-4 px-4">
                <h1 className="text-4xl md:text-6xl font-bold mb-6 text-primary">Our Portfolio</h1>
                <p className="text-xl text-default-600 max-w-2xl mx-auto">
                    A glimpse into the magical worlds we create. Browse our curated collection of past events.
                </p>
            </div>

            {/* Featured Event Spotlight */}
            <section className="container mx-auto px-4">
                <div className="relative rounded-[3rem] overflow-hidden h-[600px] shadow-2xl group">
                    <Image
                        src="/indian_mandap.png"
                        alt="Featured Royal Wedding"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        removeWrapper
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-16">
                        <span className="text-primary font-extrabold tracking-widest mb-2 uppercase">Featured Event</span>
                        <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">The Royal Udaipur Wedding</h2>
                        <p className="text-gray-200 max-w-3xl mb-10 text-xl leading-relaxed">A 3-day extravaganza at the City Palace featuring 800 guests, vintage car processions, and a floating mandap under the stars.</p>
                        <Button as={Link} href="/contact" color="primary" size="lg" className="w-fit font-bold shadow-lg">Start Your Project</Button>
                    </div>
                </div>
            </section>

            {/* Masonry Grid */}
            <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8 px-4 py-8 max-w-7xl mx-auto">
                {photos.map((photo, idx) => (
                    <div key={idx} className="break-inside-avoid relative group rounded-3xl overflow-hidden cursor-pointer shadow-lg hover:shadow-2xl transition-all">
                        <Image
                            src={photo.src}
                            alt={photo.alt}
                            className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-primary/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-6 backdrop-blur-sm">
                            <div className="text-center">
                                <p className="text-white font-bold text-2xl mb-2">{photo.category}</p>
                                <p className="text-white/90 text-lg">{photo.alt}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* CTA Section - NEW */}
            <section className="text-center py-20 bg-primary/10 border-y border-primary/20">
                <div className="max-w-4xl mx-auto px-4">
                    <h3 className="text-4xl font-bold mb-6 text-foreground">Ready to Create Your Masterpiece?</h3>
                    <p className="text-xl text-default-600 mb-10 leading-relaxed">
                        Every great event starts with a conversation. Let's discuss how we can bring your vision to life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-6 justify-center">
                        <Button as={Link} href="/booking" className="font-bold text-[#1e1b4b] px-10 py-6" color="primary" size="lg" variant="shadow">
                            Book a Consultation
                        </Button>
                        <Button as={Link} href="/services" className="font-bold px-10 py-6 border-2" color="secondary" size="lg" variant="bordered">
                            View Packages
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
