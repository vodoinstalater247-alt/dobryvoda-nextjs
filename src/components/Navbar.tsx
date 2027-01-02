"use client";

import Link from "next/link";
import ServiceMenu from "./ServiceMenu";
import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, language } = useLanguage();

  const navLinks = [
    { name: t("nav.home"), href: "/#domov" },
    { name: t("nav.services"), href: "/#sluzby" },
    { name: t("nav.pricing"), href: "/cennik" },
    { name: t("nav.work"), href: "/#prace" },
    { name: t("nav.references"), href: "/#referencie" },
    { name: t("nav.blog"), href: "/blog" },
    { name: t("nav.contact"), href: "/#kontakt" },
  ];

  return (
    <nav className="relative xl:fixed xl:top-0 xl:left-0 xl:right-0 z-50 bg-card/95 xl:backdrop-blur-md border-b border-border">
      <div className="container mx-auto">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link prefetch={false} href="/" className="flex items-center gap-2">
            <Image src="/images/logo.png" alt="Dobrý vodár" width={120} height={56} className="h-14 w-auto" priority />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex items-center gap-5">
            {navLinks.map((link) => link.href === "/#sluzby" ? (
              <ServiceMenu key={link.href} en={language === "en"} />
            ) : (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground/80 hover:text-primary font-medium transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </div>

          {/* CTA Button & Language Toggle */}
          <div className="hidden xl:flex items-center gap-4">
            <LanguageToggle />
            <a href="tel:+421944562059" className="flex items-center gap-2 text-primary font-semibold">
              <Phone className="h-4 w-4" />
              0944 562 059
            </a>
            <Button variant="hero" size="default" asChild>
              <Link prefetch={false} href="/#kontakt">{t("nav.book")}</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="xl:hidden flex items-center gap-3">
            <LanguageToggle />
            <button
              className="p-2 text-foreground"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen} aria-label="Menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="xl:hidden py-4 border-t border-border animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => link.href === "/#sluzby" ? (
                <ServiceMenu key={link.href} en={language === "en"} mobile />
              ) : (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-foreground/80 hover:text-primary font-medium py-2 transition-colors"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a href="tel:+421944562059" className="flex items-center gap-2 text-primary font-semibold py-2">
                <Phone className="h-4 w-4" />
                0944 562 059
              </a>
              <Button variant="hero" className="mt-2" asChild>
                <Link prefetch={false} href="/#kontakt">{t("nav.book")}</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
