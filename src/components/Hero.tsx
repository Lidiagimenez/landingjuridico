"use client";

import { stats } from "@/lib/constants";
import { ArrowRight, CalendarCheck, Shield } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import Button from "./ui/Button";
import StatCard from "./ui/StatCard";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-28">
      <div className="absolute inset-0 -z-10 bg-[#f7f3ec]" />
      <div className="section-shell grid min-h-[calc(100vh-7rem)] items-center gap-10 pb-16 lg:grid-cols-[1.02fr_0.98fr] lg:pb-20">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
          className="max-w-3xl"
        >
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="inline-flex items-center gap-2 rounded-md border border-[#d8cbb9] bg-[#fffbf4]/74 px-3 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7a3f2c]"
          >
            <Shield size={15} />
            Defensa estrategica y confidencial
          </motion.div>

          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.72, ease: "easeOut" }}
            className="mt-7 text-balance text-4xl font-semibold leading-[1.04] text-[#15171c] sm:text-5xl md:text-6xl xl:text-7xl"
          >
            Aurum Legal
          </motion.h1>

          <motion.p
            variants={fadeUp}
            transition={{ duration: 0.72, ease: "easeOut" }}
            className="mt-6 max-w-2xl text-lg leading-8 text-[#50545c] sm:text-xl"
          >
            Estudio juridico boutique para empresas, patrimonios y conflictos
            sensibles que exigen criterio senior, precision tecnica y absoluta
            reserva.
          </motion.p>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.72, ease: "easeOut" }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="#contacto">
              Agendar consulta <ArrowRight size={18} />
            </Button>
            <Button href="#areas" variant="secondary">
              Ver especialidades
            </Button>
          </motion.div>

          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.72, ease: "easeOut" }}
            className="mt-10 grid gap-3 sm:grid-cols-3"
          >
            {stats.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 34 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.85, ease: "easeOut", delay: 0.12 }}
          className="relative min-h-[430px] lg:min-h-[620px]"
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 overflow-hidden rounded-md border border-[#d8cbb9] shadow-[0_34px_90px_rgba(21,23,28,0.22)]"
          >
            <Image
              src="/images/img1.jpg"
              alt="Equipo de abogados en estudio juridico premium"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#fffbf4]/20 via-transparent to-[#15171c]/10" />
          </motion.div>
          <div className="absolute bottom-5 left-5 right-5 rounded-md border border-[#d8cbb9] bg-[#fffbf4]/92 p-5 shadow-[0_22px_56px_rgba(21,23,28,0.16)] backdrop-blur">
            <div className="flex items-start gap-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#7a3f2c] text-[#fffbf4]">
                <CalendarCheck size={21} />
              </span>
              <div>
                <p className="font-semibold text-[#1b1d22]">Respuesta en 24 hs</p>
                <p className="mt-1 text-sm leading-6 text-[#5b5e66]">
                  Primera evaluacion de riesgo, prioridades y estrategia de accion.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
