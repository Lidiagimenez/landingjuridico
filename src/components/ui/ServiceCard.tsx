"use client";

import type { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

type ServiceCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export default function ServiceCard({
  title,
  description,
  icon: Icon,
}: ServiceCardProps) {
  return (
    <motion.article
      variants={{
        hidden: { opacity: 0, y: 28 },
        visible: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -8, scale: 1.01 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group rounded-md border border-[#d8cbb9] bg-[#fffbf4] p-6 shadow-[0_18px_46px_rgba(21,23,28,0.07)]"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-md bg-[#1b1d22] text-[#c59b52] transition duration-300 group-hover:bg-[#7a3f2c] group-hover:text-[#fffbf4]">
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-[#1b1d22]">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[#5b5e66]">{description}</p>
    </motion.article>
  );
}
