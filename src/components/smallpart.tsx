
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, MapPin, HelpCircle, Users, LogIn } from "lucide-react";


export default function Footer() {
  const footerLinks = [
    { name: "Home", href: "/", icon: MapPin },
    { name: "Contact", href: "/contact", icon: HelpCircle },
    { name: "About", href: "/about", icon: Users },
    { name: "Sign In", href: "/login", icon: LogIn },
  ];

  return (
    <div className="relative bg-white text-white overflow-hidden">
      {/* Ambient Background Glow */}
      <div className="absolute inset-0  bg-white pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />
      
      <div className="relative max-w-9xl mx-auto px-4 py-16 md:py-20">
        
        {/* Logo Section */}
        <div className="flex justify-center">
          <div className="relative group">
            <div className="absolute inset-0 bg-white/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <img
              src="/LOGO1.png"
              alt="Card AI"
              width={80}
              height={80}
              className="relative w-30 h-30 md:w-35 md:h-35 object-contain transition-transform duration-500 group-hover:scale-110 "
            />
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex flex-col md:flex-row items-center justify-center  mb-16 text-black">
          {footerLinks.map((link, index) => (
            <Link
              key={link.name}
              href={link.href}
              className="group relative flex items-center gap-3 px-6 py-3 text-sm font-medium text-black hover:text-gray-700 transition-all duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <link.icon className="w-4 h-4 opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
              
              {/* Text */}
              <span className="tracking-wide">
                {link.name}
              </span>

              {/* Arrow Icon */}
              <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />

              {/* Hover Underline */}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-px bg-black group-hover:w-full transition-all duration-500" />

              {/* Glow Effect */}
              <span className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}