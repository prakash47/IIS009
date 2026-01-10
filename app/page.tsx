"use client";

import { Button, Card, CardBody, Avatar, Accordion, AccordionItem, Image, Chip } from "@heroui/react";
import { Link } from "@heroui/react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="flex flex-col gap-24 pb-20">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center gap-8 py-24 lg:py-36 relative overflow-hidden">
        {/* Background Decorative Elements for Light Theme */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[100px] -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl px-6"
        >
          <Chip variant="shadow" color="warning" className="mb-6 font-semibold">India's Premier Luxury Wedding Planners</Chip>
          <h1 className="text-5xl lg:text-8xl font-bold tracking-tight mb-8 text-foreground drop-shadow-sm">
            Crafting Unforgettable <br />
            <span className="text-primary">Royal Celebrations</span>
          </h1>
          <p className="text-xl lg:text-2xl text-default-600 mb-10 max-w-4xl mx-auto leading-relaxed font-light">
            Welcome to Utsav Event Planners, where tradition meets modern elegance. We specialize in curating breathtaking weddings and grand corporate galas that leave a lasting legacy. From the vibrant hues of a Sangeet to the solemn vows of the Pheras, we understand the soul of Indian celebrations.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Button
              as={Link}
              href="/contact"
              size="lg"
              color="primary"
              variant="shadow"
              className="font-bold text-lg px-12 py-8 shadow-xl hover:scale-105 transition-transform text-[#1e1b4b]"
            >
              Get a Free Quote
            </Button>
            <Button
              as={Link}
              href="/services"
              size="lg"
              color="secondary"
              variant="ghost"
              className="font-bold text-lg px-12 py-8 border-2 border-secondary"
            >
              Explore Services
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-foreground/5 py-16 bg-white shadow-sm">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-7xl mx-auto px-6 text-center divide-x divide-foreground/5">
          {[
            { num: "12+", label: "Years of Excellence" },
            { num: "800+", label: "Weddings Executed" },
            { num: "50+", label: "Luxury Venues" },
            { num: "100%", label: "Happy Families" }
          ].map((stat, idx) => (
            <div key={idx} className="px-4">
              <h3 className="text-5xl lg:text-6xl font-bold text-primary mb-2">{stat.num}</h3>
              <p className="text-lg text-default-600 font-medium uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction Text Bloack - NEW */}
      <section className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Our Philosophy</h2>
        <h3 className="text-3xl md:text-5xl font-bold mb-8 text-foreground">We Don't Just Plan Events, We Weave Stories.</h3>
        <p className="text-lg text-default-600 leading-8 mb-6">
          At Utsav, we believe that every event is a unique chapter in your life's story. Our team of dedicated artisans, designers, and logistical experts work tirelessly to ensure that your narrative is told with grace, grandeur, and perfection. Whether it is a destination wedding in Udaipur or a high-profile corporate summit in Mumbai, our commitment to excellence remains unwavering.
        </p>
        <p className="text-lg text-default-600 leading-8">
          We meticulously handle every detail—from the floral rangoli at the entrance to the gourmet catering—so you can immerse yourself fully in the joy of the moment. Your happiness is our greatest reward.
        </p>
      </section>

      {/* Highlights Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 px-4 max-w-7xl mx-auto">
        {[
          { title: "Royal Weddings", desc: "Experience the grandeur of India's heritage. We handle everything from the Mehendi layout to the Vidai ceremony with cultural sensitivity and logistical precision.", icon: "💍" },
          { title: "Corporate Galas", desc: "Professional execution for business events, conferences, and product launches. We ensure your brand shines through impeccable design and seamless flow.", icon: "🤝" },
          { title: "Social Soirees", desc: "Birthdays, anniversaries, and bespoke private parties. We create intimate environments that foster connection and celebration.", icon: "🎉" }
        ].map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.2 }}
            className="p-10 rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all border border-foreground/5"
          >
            <div className="text-6xl mb-6">{item.icon}</div>
            <h3 className="text-3xl font-bold mb-4 text-foreground">{item.title}</h3>
            <p className="text-default-500 leading-relaxed text-lg">{item.desc}</p>
          </motion.div>
        ))}
      </section>

      {/* Process Section */}
      <section className="flex flex-col lg:flex-row gap-20 items-center px-4 max-w-7xl mx-auto">
        <div className="w-full lg:w-1/2">
          <Image
            src="/planning.png"
            alt="Planning Process"
            className="rounded-[3rem] shadow-2xl skew-y-2 transform hover:skew-y-0 transition-transform duration-700 w-full"
          />
        </div>
        <div className="w-full lg:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold mb-10 text-foreground">Our Meticulous Process</h2>
          <div className="space-y-10">
            {[
              { title: "1. The Consultation", desc: "We begin with a cup of chai and a deep conversation about your dreams, preferences, and budget. We listen to understand, not just to reply." },
              { title: "2. The Blueprint", desc: "Our creative team sketches out the design, curates mood boards, and selects the perfect roster of vendors from our exclusive network." },
              { title: "3. The Magic", desc: "On the big day, our on-ground team ensures flawlessly execution. We manage the chaos so you can enjoy the applause." }
            ].map((step, idx) => (
              <div key={idx} className="flex gap-8 group">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center font-bold text-2xl text-primary shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3 text-foreground">{step.title}</h3>
                  <p className="text-default-500 text-lg leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl md:text-6xl font-bold mb-16 text-center text-foreground">Stories of Joy</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {[
              { name: "Priya & Rahul", role: "Wedding in Jaipur", text: "Utsav made our wedding absolutely magical. The decor was stunning, the logistics were flawless, and the team treated us like family. Highly recommended!", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026024d" },
              { name: "TechCorp India", role: "Annual Summit", text: "Professional, punctual, and creative. The best event management team we have worked with for our annual summit. They understood our brand guidelines perfectly.", avatar: "https://i.pravatar.cc/150?u=a042581f4e29026704d" },
              { name: "The Kapoor Family", role: "Golden Jubilee", text: "They took our rough ideas and turned them into a party that our friends are still talking about! The attention to detail on the food counters was exceptional.", avatar: "https://i.pravatar.cc/150?u=a04258114e29026302d" }
            ].map((client, idx) => (
              <Card key={idx} className="bg-white border-0 shadow-lg hover:-translate-y-2 transition-transform duration-300">
                <CardBody className="p-8">
                  <div className="flex gap-4 items-center mb-6">
                    <Avatar src={client.avatar} size="lg" isBordered color="primary" />
                    <div>
                      <p className="font-bold text-xl text-foreground">{client.name}</p>
                      <p className="text-sm text-primary font-semibold">{client.role}</p>
                    </div>
                  </div>
                  <p className="text-default-500 italic text-lg leading-loose">"{client.text}"</p>
                </CardBody>
              </Card>
            ))}
          </div>

          {/* Featured Image Block */}
          <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
            <Image
              src="/indian_couple.png"
              alt="Happy Indian Couple celebrating their wedding"
              className="w-full h-[600px] object-cover hover:scale-105 transition-transform duration-1000"
              removeWrapper
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end justify-center p-12">
              <p className="text-white text-3xl font-bold text-center">"The best decision we made was hiring Utsav."</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Themes Section - NEW & REQUESTED */}
      <section className="py-24 max-w-7xl mx-auto px-4 relative z-10 bg-background">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <span className="text-primary font-bold tracking-widest uppercase">Inspiration</span>
            <h2 className="text-4xl font-bold mt-2">Trending Decor Themes</h2>
          </div>
          <Button as={Link} href="/gallery" variant="light" color="primary" className="text-lg">View Full Gallery &rarr;</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="relative h-[400px] rounded-3xl overflow-hidden group">
            <Image src="/decor_gold.png" alt="Royal Wedding Decor" className="w-full h-full object-cover" removeWrapper />
            <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white mb-2">Royal Heritage</h3>
              <p className="text-gray-200">Traditional marigolds, antique brass, and velvet drapes.</p>
            </div>
          </div>
          <div className="relative h-[400px] rounded-3xl overflow-hidden group">
            <Image src="/indian_mandap.png" alt="Outdoor Mandap" className="w-full h-full object-cover" removeWrapper />
            <div className="absolute inset-0 bg-black/40 p-10 flex flex-col justify-end">
              <h3 className="text-3xl font-bold text-white mb-2">Modern Pastel</h3>
              <p className="text-gray-200">Soft pinks, whites, and minimalist structures.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-4xl mx-auto w-full px-4 mb-20">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-foreground">Frequently Asked Questions</h2>
        <Accordion variant="shadow" className="bg-white rounded-3xl px-4 py-2">
          <AccordionItem key="1" aria-label="Accordion 1" title="How far in advance should we book?" classNames={{ title: "text-lg font-bold" }}>
            We recommend booking at least 6-12 months in advance for weddings and 3-6 months for corporate events to ensure availability of your preferred dates and vendors. Popular auspicious dates get booked very quickly in India!
          </AccordionItem>
          <AccordionItem key="2" aria-label="Accordion 2" title="Do you offer custom packages?" classNames={{ title: "text-lg font-bold" }}>
            Absolutely! Every event is unique. We tailor our services to match your specific requirements, style, and budget perfectly. We can mix and match services from our Silver, Gold, and Platinum tiers.
          </AccordionItem>
          <AccordionItem key="3" aria-label="Accordion 3" title="Do you handle destination weddings?" classNames={{ title: "text-lg font-bold" }}>
            Yes, we specialize in destination weddings both domestically (Udaipur, Goa, Kerala) and internationally. We handle all travel logistics, hotel bookings, and local vendor coordination to ensure a seamless experience.
          </AccordionItem>
          <AccordionItem key="4" aria-label="Accordion 4" title="What is your payment structure?" classNames={{ title: "text-lg font-bold" }}>
            We typically take a 40% retainer to book the date, 40% one month prior to the event, and the final 20% on the day of the event. We are transparent with all vendor costs and bills.
          </AccordionItem>
        </Accordion>
      </section>
    </div>
  );
}
