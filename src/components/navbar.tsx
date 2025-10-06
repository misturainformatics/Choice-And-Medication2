"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import Image from "next/image";
export function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Search", href: "/search" },
    { name: "Admin", href: "/mistura-admin" },
    { name: "Pricing", href: "/pricing" },
    { name: "News", href: "/news" },
    { name: "Signin", href: "/signin" },
  ];

  return (
    <nav className="border-b h-28">
      <div className="container mx-auto flex items-center justify-between py-4 h-full">
        <Link href="/" className="text-xl font-bold">
          <Image src='/candm-logos.jpg' width={350} height={280} alt="Choice and Medication Logo" className="h-8" />
        </Link>

        <div className="flex items-center space-x-4">
          {navItems.map((item) => (
            <Button
              key={item.name}
              variant={pathname === item.href ? "default" : "ghost"}
              asChild
            >
              <Link href={item.href}>{item.name}</Link>
            </Button>
          ))}
        </div>
      </div>
    </nav>
  );
}