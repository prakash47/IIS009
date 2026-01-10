import Link from "next/link";

export const Footer = () => {
    return (
        <footer className="w-full py-8 text-center text-sm text-gray-500 border-t border-gray-100 mt-auto">
            <div className="container mx-auto flex flex-col items-center gap-4">
                <p>&copy; {new Date().getFullYear()} Utsav Event Planners. All rights reserved.</p>
                <div className="flex gap-6">
                    <Link href="/services" className="hover:text-black transition-colors">Services</Link>
                    <Link href="/gallery" className="hover:text-black transition-colors">Gallery</Link>
                    <Link href="/contact" className="hover:text-black transition-colors">Contact</Link>
                </div>
            </div>
        </footer>
    );
};
