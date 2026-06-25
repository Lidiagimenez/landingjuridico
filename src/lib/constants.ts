import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  FileCheck2,
  Landmark,
  Scale,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

export const navItems = [
  { label: "Areas", href: "#areas" },
  { label: "Metodo", href: "#metodo" },
  { label: "Clientes", href: "#clientes" },
  { label: "Contacto", href: "#contacto" },
];

export const stats = [
  { value: 18, suffix: "+", label: "anos de experiencia senior" },
  { value: 94, suffix: "%", label: "casos resueltos favorablemente" },
  { value: 240, suffix: "+", label: "empresas asesoradas" },
];

export const practiceAreas = [
  {
    title: "Derecho Corporativo",
    description:
      "Estructuracion societaria, gobierno corporativo, contratos estrategicos y soporte legal para crecimiento sostenido.",
    icon: Building2,
  },
  {
    title: "Litigios Complejos",
    description:
      "Representacion integral en disputas comerciales, medidas cautelares y negociaciones de alto valor.",
    icon: Scale,
  },
  {
    title: "Compliance y Riesgo",
    description:
      "Programas preventivos, auditorias internas y protocolos para decisiones empresariales sensibles.",
    icon: ShieldCheck,
  },
  {
    title: "Derecho Laboral Ejecutivo",
    description:
      "Contrataciones clave, desvinculaciones, conflictos colectivos y blindaje documental para direccion.",
    icon: UsersRound,
  },
  {
    title: "Patrimonio y Sucesiones",
    description:
      "Planificacion patrimonial, sucesiones empresarias y proteccion juridica de activos familiares.",
    icon: Landmark,
  },
  {
    title: "Contratos Premium",
    description:
      "Redaccion, revision y negociacion de acuerdos sofisticados con enfoque comercial y preventivo.",
    icon: FileCheck2,
  },
];

export const reasons = [
  {
    title: "Estrategia antes que reaccion",
    description:
      "Cada caso se aborda con mapa de riesgos, escenarios y una hoja de ruta legal clara.",
    icon: BriefcaseBusiness,
  },
  {
    title: "Trato directo con socios",
    description:
      "La atencion permanece en manos senior desde la primera reunion hasta el cierre.",
    icon: BadgeCheck,
  },
  {
    title: "Confidencialidad total",
    description:
      "Procesos discretos, comunicacion precisa y documentacion protegida para asuntos sensibles.",
    icon: ShieldCheck,
  },
];

export const testimonials = [
  {
    quote:
      "Aurum Legal entendio el negocio antes de redactar una sola clausula. Su criterio nos ahorro meses de conflicto.",
    author: "Valentina R.",
    role: "CEO, grupo inmobiliario",
  },
  {
    quote:
      "Necesitabamos firmeza y discrecion. El equipo resolvio una disputa critica sin exponer a la compania.",
    author: "Martin G.",
    role: "Director financiero",
  },
  {
    quote:
      "La planificacion patrimonial fue impecable: clara, humana y juridicamente muy solida.",
    author: "Clara M.",
    role: "Family office",
  },
];
