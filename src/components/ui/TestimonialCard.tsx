"use client";

import { Quote } from "lucide-react";
import { motion } from "framer-motion";

type TestimonialCardProps = {
  quote: string;
  author: string;
  role: string;
};

export default function TestimonialCard({
  quote,
  author,
  role,
}: TestimonialCardProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 24 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="rounded-md border border-[#d8cbb9] bg-[#fffbf4] p-6 shadow-[0_16px_42px_rgba(21,23,28,0.07)]"
    >
      <Quote className="h-8 w-8 text-[#c59b52]" strokeWidth={1.6} />
      <p className="mt-5 text-base leading-8 text-[#30343b]">{quote}</p>
      <div className="mt-6 border-t border-[#e2d7c8] pt-5">
        <p className="font-semibold text-[#1b1d22]">{author}</p>
        <p className="mt-1 text-sm text-[#6b6e75]">{role}</p>
      </div>
    </motion.article>
  );
}
