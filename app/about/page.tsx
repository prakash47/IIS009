"use client";

import { Image, Card, CardBody, Avatar } from "@heroui/react";

export default function About() {
    return (
        <div className="py-16 md:py-24 flex flex-col gap-24 font-sans text-foreground">
            {/* Intro Section */}
            <section className="max-w-5xl mx-auto text-center px-4">
                <h1 className="text-5xl md:text-7xl font-bold mb-10 text-primary">About Utsav Events</h1>
                <p className="text-xl md:text-2xl text-default-600 mb-12 leading-relaxed max-w-4xl mx-auto">
                    We are more than just event planners; we are architects of joy. Founded with a passion for celebration, Utsav Event Planners has been orchestrating memorable events for over a decade. We believe that every occasion deserves to be spectacular, unique, and stress-free.
                </p>
                <Image
                    src="/planning.png"
                    alt="Our Team at Work"
                    className="w-full rounded-[3rem] shadow-2xl"
                />
            </section>

            {/* Our Philosophy - REPLACED Founder's Note */}
            <section className="bg-white py-20 border-y border-foreground/5">
                <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-16 items-center">
                    <div className="w-full lg:w-1/3">
                        <Image src="/luxury_decor_detail.png" alt="Luxury Details" className="rounded-3xl shadow-xl w-full" />
                    </div>
                    <div className="w-full lg:w-2/3">
                        <h2 className="text-4xl font-bold mb-6">Artistry in Every Detail</h2>
                        <div className="text-lg text-default-600 space-y-6 leading-8">
                            <p>
                                "At Utsav Events, we believe that true luxury lies in the details that others might miss. It is the perfect fold of a napkin, the precise angle of a floral arrangement, and the seamless transition of lighting as the evening progresses."
                            </p>
                            <p>
                                "Our philosophy is built on the foundation of 'Atithi Devo Bhava' - Guest is God. We don't just organize events; we curate immersive experiences where every sense is engaged, and every moment is crafted to evoke joy and wonder. Our dedicated team of designers and planners work tirelessly behind the scenes to ensure your celebration flows effortlessly."
                            </p>
                            <p>
                                "We are committed to turning your vision into a breathtaking reality, ensuring that your special day is etched in memory forever."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Story / Timeline Section */}
            <section className="py-24 bg-background">
                <div className="container mx-auto max-w-5xl px-4">
                    <h2 className="text-4xl font-bold mb-20 text-center">Our Decade of Excellence</h2>
                    <div className="space-y-16 relative border-l-4 border-primary/20 ml-8 md:ml-auto pl-16 md:pl-24">
                        {[
                            { year: "2015", title: "The Beginning", text: "Utsav Events started as a small passion project in Mumbai with a team of two, working out of a small garage office." },
                            { year: "2018", title: "First Grand Wedding", text: "Successfully managed our first 500-guest wedding at the Taj Mahal Palace, marking our entry into the luxury market." },
                            { year: "2021", title: "Corporate Expansion", text: "Expanded our portfolio to include large-scale corporate conferences and tech summits for multinational clients." },
                            { year: "2024", title: "Global Reach", text: "Now managing destination events across India (Goa, Jaipur, Udaipur) and select international locations like Dubai and Thailand." }
                        ].map((item, idx) => (
                            <div key={idx} className="relative group">
                                <div className="absolute -left-[62px] top-1 w-8 h-8 rounded-full bg-primary border-4 border-white shadow-xl group-hover:scale-125 transition-transform" />
                                <h3 className="text-3xl font-bold text-foreground mb-4">{item.year} - {item.title}</h3>
                                <p className="text-default-600 max-w-2xl text-xl leading-relaxed">{item.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="px-4 py-20 bg-secondary/5">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Our Core Values</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
                    {[
                        { title: "Creativity", desc: "We push boundaries to create unique concepts. No two weddings we plan look the same." },
                        { title: "Precision", desc: "Attention to detail is our obsession. We track every minute of the timeline." },
                        { title: "Integrity", desc: "Transparent pricing and honest communication. No hidden costs, ever." },
                        { title: "Passion", desc: "We love what we do, and it shows in the energy we bring to your event." }
                    ].map((val, idx) => (
                        <div key={idx} className="p-10 rounded-3xl bg-white shadow-lg hover:shadow-xl transition-all border-2 border-foreground/5">
                            <h3 className="text-2xl font-bold mb-4 text-primary">{val.title}</h3>
                            <p className="text-default-600 leading-relaxed font-medium">{val.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Trusted Venues Section - REPLACED TEAM */}
            <section className="container mx-auto px-4 mb-24">
                <h2 className="text-4xl md:text-5xl font-bold mb-16 text-center">Our Trusted Venues</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {[
                        { name: "The Taj Mahal Palace", location: "Mumbai", desc: "Iconic luxury overlooking the Gateway of India.", img: "/indian_mandap.png" },
                        { name: "Umaid Bhawan Palace", location: "Jodhpur", desc: "Royalty personified. The ultimate destination for grand weddings.", img: "/decor_gold.png" },
                        { name: "Rambagh Palace", location: "Jaipur", desc: "Jewel of Jaipur. Experience the lifestyle of the Maharajas.", img: "/wedding.png" }
                    ].map((venue, idx) => (
                        <Card key={idx} className="border-2 border-foreground/5 shadow-lg hover:shadow-2xl transition-all">
                            <Image
                                src={venue.img}
                                alt={venue.name}
                                className="w-full h-[300px] object-cover"
                            />
                            <CardBody className="p-8">
                                <h3 className="text-2xl font-bold mb-2 text-foreground">{venue.name}</h3>
                                <p className="text-primary font-bold mb-4">{venue.location}</p>
                                <p className="text-default-600 leading-relaxed">{venue.desc}</p>
                            </CardBody>
                        </Card>
                    ))}
                </div>
            </section>
        </div>
    );
}
