"use client";

import CountUp from "react-countup";
import { motion } from "framer-motion";

type StatCardProps = {
  value: number;
  suffix: string;
  label: string;
};

export default function StatCard({ value, suffix, label }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -6 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="rounded-md border border-[#d8cbb9] bg-[#fffbf4]/86 p-5 shadow-[0_20px_50px_rgba(21,23,28,0.08)]"
    >
      <div className="font-serif text-4xl font-semibold text-[#7a3f2c] sm:text-5xl">
        <CountUp end={value} duration={2.4} enableScrollSpy scrollSpyOnce />
        {suffix}
      </div>
      <p className="mt-3 text-sm font-medium leading-6 text-[#50545c]">{label}</p>
    </motion.div>
  );
}
