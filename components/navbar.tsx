"use client";

import {
    Navbar as HeroNavbar,
    NavbarBrand,
    NavbarContent,
    NavbarItem,
    NavbarMenuToggle,
    NavbarMenu,
    NavbarMenuItem,
    Link,
    Button,
} from "@heroui/react";
import { useState } from "react";
import { usePathname } from "next/navigation";

export const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        { name: "Home", href: "/" },
        { name: "Services", href: "/services" },
        { name: "Gallery", href: "/gallery" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    return (
        <HeroNavbar onMenuOpenChange={setIsMenuOpen} maxWidth="xl" className="font-sans bg-white/90 backdrop-blur-md border-b border-default-200/50">
            <NavbarContent>
                <NavbarMenuToggle
                    aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                    className="sm:hidden"
                />
                <NavbarBrand>
                    <p className="font-bold text-inherit text-2xl tracking-tighter">UTSAV</p>
                </NavbarBrand>
            </NavbarContent>

            <NavbarContent className="hidden sm:flex gap-6" justify="center">
                {menuItems.slice(0, 4).map((item) => (
                    <NavbarItem key={item.name} isActive={pathname === item.href}>
                        <Link
                            color={pathname === item.href ? "primary" : "foreground"}
                            href={item.href}
                            className="text-sm font-medium"
                        >
                            <div className="hover:scale-110 hover:text-primary transition-all duration-300">
                                {item.name}
                            </div>
                        </Link>
                    </NavbarItem>
                ))}
            </NavbarContent>

            <NavbarContent justify="end">
                <NavbarItem>
                    <Button as={Link} color="primary" href="/contact" variant="flat" className="font-semibold hover:scale-105 transition-transform">
                        Get a Free Quote
                    </Button>
                </NavbarItem>
            </NavbarContent>

            <NavbarMenu>
                {menuItems.map((item, index) => (
                    <NavbarMenuItem key={`${item}-${index}`}>
                        <Link
                            color={pathname === item.href ? "primary" : "foreground"}
                            className="w-full"
                            href={item.href}
                            size="lg"
                        >
                            {item.name}
                        </Link>
                    </NavbarMenuItem>
                ))}
            </NavbarMenu>
        </HeroNavbar>
    );
};
