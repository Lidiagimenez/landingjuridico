"use client";

import { reasons } from "@/lib/constants";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "./ui/SectionTitle";

export default function WhyChooseUs() {
  return (
    <section id="metodo" className="bg-[#1b1d22] py-20 text-[#fffbf4] sm:py-24 lg:py-28">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div className="flex flex-col gap-10">
          <SectionTitle
            eyebrow="Metodo"
            title="Direccion legal con mirada de negocio"
            description="No vendemos volumen: tomamos pocos asuntos, los estudiamos a fondo y actuamos con una estrategia medible desde el primer dia."
            align="left"
          />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-md border border-[#fffbf4]/12 shadow-[0_28px_70px_rgba(0,0,0,0.35)]"
          >
            <Image
              src="/images/img2.jpg"
              alt="Consulta juridica en oficina de estudio premium"
              fill
              sizes="(max-width: 1024px) 90vw, 400px"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1b1d22]/50 via-transparent to-transparent" />
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.11 }}
          className="grid gap-5"
        >
          {reasons.map((reason) => (
            <motion.article
              key={reason.title}
              variants={{
                hidden: { opacity: 0, y: 28 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ x: 6 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="rounded-md border border-[#fffbf4]/12 bg-[#fffbf4]/7 p-6"
            >
              <div className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#c59b52] text-[#1b1d22]">
                  <reason.icon size={22} />
                </span>
                <div>
                  <h3 className="text-xl font-semibold">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#e7ded1]">
                    {reason.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-2"
        >
          <div className="grid gap-4 border-y border-[#fffbf4]/12 py-8 sm:grid-cols-3">
            {["Diagnostico juridico", "Plan de accion", "Ejecucion y control"].map(
              (item) => (
                <div key={item} className="flex items-center gap-3 text-sm font-semibold">
                  <CheckCircle2 className="h-5 w-5 text-[#c59b52]" />
                  {item}
                </div>
              ),
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
