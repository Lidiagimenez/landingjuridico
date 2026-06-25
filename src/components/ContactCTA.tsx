"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { motion } from "framer-motion";
import Button from "./ui/Button";

export default function ContactCTA() {
  return (
    <section id="contacto" className="bg-[#fffbf4] py-20 sm:py-24 lg:py-28">
      <div className="section-shell grid gap-10 rounded-md border border-[#d8cbb9] bg-[#f7f3ec] p-6 shadow-[0_24px_70px_rgba(21,23,28,0.08)] sm:p-8 lg:grid-cols-[1fr_0.78fr] lg:p-10">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#7a3f2c]">
            Consulta privada
          </p>
          <h2 className="mt-4 text-balance text-3xl font-semibold leading-tight text-[#1b1d22] sm:text-4xl lg:text-5xl">
            Hablemos antes de que el riesgo se convierta en conflicto
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#50545c] sm:text-lg">
            Evaluamos tu situacion con reserva profesional y proponemos un primer
            curso de accion claro para proteger tus intereses.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="mailto:contacto@aurumlegal.com">contacto@aurumlegal.com</Button>
            <Button href="tel:+5491100000000" variant="secondary">
              Llamar ahora
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut", delay: 0.1 }}
          className="grid content-center gap-4"
        >
          {[
            { icon: Phone, label: "+54 9 11 0000 0000" },
            { icon: Mail, label: "contacto@aurumlegal.com" },
            { icon: MapPin, label: "Puerto Madero, Buenos Aires" },
          ].map((item) => (
            <div
              key={item.label}
              className="flex items-center gap-4 rounded-md border border-[#d8cbb9] bg-[#fffbf4] p-4"
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#1b1d22] text-[#c59b52]">
                <item.icon size={20} />
              </span>
              <span className="min-w-0 break-words text-sm font-semibold text-[#30343b]">
                {item.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
