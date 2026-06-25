"use client";

import { testimonials } from "@/lib/constants";
import { motion } from "framer-motion";
import SectionTitle from "./ui/SectionTitle";
import TestimonialCard from "./ui/TestimonialCard";

export default function Testimonials() {
  return (
    <section id="clientes" className="bg-[#f7f3ec] py-20 sm:py-24 lg:py-28">
      <div className="section-shell">
        <SectionTitle
          eyebrow="Clientes"
          title="Confianza construida en decisiones de alto impacto"
          description="Empresas, directores y familias empresarias nos eligen cuando el asunto requiere sensibilidad, rigor y velocidad."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ staggerChildren: 0.11 }}
          className="mt-12 grid gap-5 md:grid-cols-3"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.author} {...testimonial} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
