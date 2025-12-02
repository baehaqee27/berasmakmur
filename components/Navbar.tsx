"use client";

import { LogIn, Menu, Package2, UserPlus } from "lucide-react";
import React from "react";
import { Button } from "./ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import ModeToggle from "./ModeToggle";

const routes = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

const Navbar = () => {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 flex h-16 items-center gap-4 border-b bg-background px-4 md:px-6 z-50">
      <nav className="hidden flex-col gap-6 text-lg font-medium md:flex md:flex-row md:items-center md:gap-5 md:text-sm lg:gap-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold md:text-base"
        >
          <Package2 className="h-6 w-6" />
          <span className="sr-only">Acme Inc</span>
        </Link>
        {/* Link menu desktop */}
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "transition-colors hover:text-foreground",
              pathname === route.href
                ? "text-foreground font-bold underline decoration-2 underline-offset-4"
                : "text-muted-foreground"
            )}
          >
            {route.label}
          </Link>
        ))}
      </nav>

      {/* mobile menu */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant={"outline"}
            size={"icon"}
            className="shrink-0 md:hidden"
          >
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent
          side="left"
          className="flex flex-col h-full w-[300px] sm:w-[400px]"
        >
          <SheetHeader className="border-b pb-4 mb-4">
            <SheetTitle className="flex items-center gap-2 font-bold text-xl font-sans">
              <Package2 className="h-6 w-6 text-primary" />
              <span>Toko Beras Makmur</span>
            </SheetTitle>
            <SheetDescription className="sr-only">
              Navigasi mobile untuk mengakses halaman utama, tentang kami,
              layanan, dan kontak.
            </SheetDescription>
          </SheetHeader>
          <nav className="flex-1 flex flex-col gap-4 text-lg font-medium">
            {/* link menu mobile */}
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "flex items-center gap-2 px-2 py-2 rounded-md transition-colors font-sans",
                  pathname === route.href
                    ? "bg-primary/10 text-primary font-bold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {pathname === route.href && (
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                )}
                {route.label}
              </Link>
            ))}
          </nav>
          <SheetFooter className="border-t pt-4 flex flex-col gap-2 sm:flex-col sm:space-x-0 mt-auto">
            <p className="text-xs text-muted-foreground text-center mb-2 font-mono">
              Mau belanja beras? Masuk dulu yuk.
            </p>
            <Button
              variant="outline"
              className="w-full justify-start gap-2"
              asChild
            >
              <Link href="/login">
                <LogIn className="w-4 h-4" />
                Masuk (Login)
              </Link>
            </Button>
            <Button className="w-full justify-start gap-2" asChild>
              <Link href="/register">
                <UserPlus className="w-4 h-4" />
                Daftar Member
              </Link>
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
      <div className="flex items-center gap-4 ml-auto">
        <ModeToggle />
        <div className="hidden md:flex items-center gap-2">
          <Button variant={"secondary"}>Login</Button>
          <Button>Sign Up</Button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
