"use client";

import { navItems } from "@/lib/constants";
import { Menu, Scale, X } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { motion } from "framer-motion";
import Button from "./ui/Button";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d8cbb9]/70 bg-[#f7f3ec]/88 backdrop-blur-xl">
      <nav className="section-shell flex min-h-20 items-center justify-between gap-4">
        <Link href="#" className="flex items-center gap-3" aria-label="Aurum Legal">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#1b1d22] text-[#c59b52]">
            <Scale size={21} strokeWidth={1.8} />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-semibold">Aurum Legal</span>
            <span className="block text-xs uppercase tracking-[0.18em] text-[#7a3f2c]">
              Estudio juridico
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#50545c] transition hover:text-[#1b1d22]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button href="#contacto" variant="secondary">
            Agendar consulta
          </Button>
        </div>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-md border border-[#d8cbb9] bg-[#fffbf4] text-[#1b1d22] lg:hidden"
          aria-label={isOpen ? "Cerrar menu" : "Abrir menu"}
          onClick={() => setIsOpen((value) => !value)}
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-[#d8cbb9] bg-[#f7f3ec] px-4 pb-5 lg:hidden"
        >
          <div className="mx-auto flex max-w-[1180px] flex-col py-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className="border-b border-[#e2d7c8] py-4 text-sm font-semibold text-[#30343b]"
              >
                {item.label}
              </Link>
            ))}
            <Button href="#contacto" className="mt-5 w-full" onClick={() => setIsOpen(false)}>
              Agendar consulta
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  );
}
