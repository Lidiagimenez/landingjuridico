"use client";

import { practiceAreas } from "@/lib/constants";
import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import ServiceCard from "./ui/ServiceCard";

export default function PracticeAreas() {
  return (
    <section id="areas" className="bg-[#fffbf4] py-20 sm:py-24 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Areas de practica"
          title="Cobertura juridica para decisiones que no admiten improvisacion"
          description="Un equipo compacto y senior para ordenar riesgos, prevenir conflictos y defender intereses en operaciones criticas."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.08 }}
          className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {practiceAreas.map((area) => (
            <ServiceCard key={area.title} {...area} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
