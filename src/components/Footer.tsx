import { navItems } from "@/lib/constants";
import { Scale } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1b1d22] py-10 text-[#fffbf4]">
      <div className="section-shell flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <Link href="#" className="flex items-center gap-3" aria-label="Aurum Legal">
          <span className="flex h-10 w-10 items-center justify-center rounded-md bg-[#c59b52] text-[#1b1d22]">
            <Scale size={21} strokeWidth={1.8} />
          </span>
          <span>
            <span className="block text-base font-semibold">Aurum Legal</span>
            <span className="block text-xs uppercase tracking-[0.18em] text-[#c59b52]">
              Estudio juridico
            </span>
          </span>
        </Link>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#e7ded1] transition hover:text-[#c59b52]"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <p className="text-sm text-[#c9bda9]">© 2025 Aurum Legal.</p>
      </div>
    </footer>
  );
}
