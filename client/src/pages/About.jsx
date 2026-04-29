import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  Shield,
  Zap,
  Users,
} from "lucide-react";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  scaleIn,
  staggerContainer,
  pageTransition,
} from "../lib/animations";

const values = [
  {
    icon: Shield,
    title: "Integrity",
    desc: "We operate with complete transparency. No hidden fees, no false promises — only honest counsel at every stage.",
  },
  {
    icon: Target,
    title: "Precision",
    desc: "Every application is meticulously prepared. We review, verify, and perfect before a single document is submitted.",
  },
  {
    icon: Zap,
    title: "Agility",
    desc: "Immigration policy changes fast. Our team monitors shifts in real-time to keep your case always on the right path.",
  },
  {
    icon: Heart,
    title: "Empathy",
    desc: "We understand how much is at stake. Your goals become ours — and we don't rest until they're achieved.",
  },
  {
    icon: Users,
    title: "Partnership",
    desc: "We are not vendors — we are long-term strategic partners invested in your global future.",
  },
  {
    icon: Eye,
    title: "Clarity",
    desc: "We explain complex immigration laws in plain language, keeping you fully informed every step of the way.",
  },
];

const team = [
  { name: "Sophia Hartwell", role: "Founder & Lead Counsel", exp: "18 years" },
  { name: "Arjun Kapoor", role: "Senior Immigration Advisor", exp: "12 years" },
  { name: "Elena Morozova", role: "EU & UK Visa Specialist", exp: "9 years" },
  { name: "David Chen", role: "Asia-Pacific Consultant", exp: "11 years" },
];

const facts = [
  { label: "Founded", value: "2009" },
  { label: "Offices", value: "Dubai · London · Singapore" },
  { label: "Team Members", value: "80+ Professionals" },
  { label: "Accreditations", value: "OISC · IAMRA · AIRC" },
];

export default function About() {
  return (
    <motion.div
      variants={pageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* ── HERO ── */}
      <section className="pt-40 pb-24 bg-surface relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 right-0 w-1/2 h-full blur-3xl"
          style={{ background: "radial-gradient(ellipse at right, var(--accent), transparent 70%)" }}
        />
        <div className="max-w-5xl mx-auto px-6 relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <motion.span
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.5 }}
              className="origin-left w-10 h-px bg-accent inline-block"
            />
            <span className="text-accent text-xs uppercase tracking-widest font-body font-bold">
              About VizaElite
            </span>
          </motion.div>

          <div className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter font-black leading-[1.05] mb-8">
            {["Experts Who've", "Been There."].map((line, li) => (
              <div key={li} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.15 + li * 0.15,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className={li === 1 ? "text-accent" : "text-foreground"}
                >
                  {line}
                </motion.div>
              </div>
            ))}
          </div>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="font-body text-lg text-foreground-muted max-w-2xl leading-relaxed"
          >
            Founded in 2009, VizaElite was built on a singular belief: that
            access to the world should not be determined by bureaucratic
            complexity. We set out to change that — one successful visa at a
            time.
          </motion.p>
        </div>
      </section>

      {/* ── STORY ── */}
      <section className="py-24 bg-surface-muted">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <h2 className="font-display text-4xl font-black tracking-tight mb-6 text-foreground">
                Our <span className="text-accent border-b-4 border-accent pb-1">Story</span>
              </h2>
              <div className="space-y-4 text-foreground-muted font-body leading-relaxed text-sm">
                <p>
                  VizaElite was born out of a personal experience. Our founder,
                  Sophia Hartwell, navigated a grueling 18-month immigration
                  process with minimal professional support — and vowed to spare
                  others that ordeal.
                </p>
                <p>
                  Today, we're a globally respected consultancy with offices in
                  Dubai, London, and Singapore, having guided over 12,000
                  individuals and 300+ corporations through successful
                  immigration journeys.
                </p>
                <p>
                  Our team includes former immigration officers, practicing
                  lawyers, and policy analysts — giving us an insider edge that
                  generic consultancies simply cannot match.
                </p>
              </div>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
            >
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-0 cool-box overflow-hidden"
              >
                {facts.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    custom={i}
                    whileHover={{ x: 6, backgroundColor: "rgba(234,179,8,0.05)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="flex justify-between items-center border-b border-border p-5 last:border-0"
                  >
                    <span className="text-xs uppercase tracking-widest text-foreground-muted font-body">
                      {item.label}
                    </span>
                    <span className="font-body font-semibold text-sm text-foreground">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ── */}
      <section className="py-24 bg-surface">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-6"
          >
            {[
              {
                icon: Target,
                label: "Mission",
                text: "To democratize global mobility by making premium immigration expertise accessible, transparent, and results-oriented — for every client, in every country.",
              },
              {
                icon: Eye,
                label: "Vision",
                text: "A world where borders don't define potential. We envision a future where every ambitious individual can build their life wherever opportunity calls.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="cool-box p-10"
              >
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                  className="flex items-center gap-3 mb-6"
                >
                  <div className="w-10 h-10 rounded-2xl bg-accent/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-accent" />
                  </div>
                  <span className="text-xs uppercase tracking-widest text-accent font-body font-bold">
                    {item.label}
                  </span>
                </motion.div>
                <p className="font-body text-foreground-muted leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 bg-surface-muted">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-accent inline-block" />
              <span className="text-accent text-xs uppercase tracking-widest font-body font-bold">
                Our Values
              </span>
            </div>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground">What Drives Us</h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="cool-box p-8 group"
              >
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 15 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center mb-5"
                >
                  <v.icon className="w-6 h-6 text-accent" />
                </motion.div>
                <h3 className="font-display text-xl font-bold tracking-tight mb-3 text-foreground">
                  {v.title}
                </h3>
                <p className="text-sm text-foreground-muted font-body leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── TEAM ── */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-accent inline-block" />
              <span className="text-accent text-xs uppercase tracking-widest font-body font-bold">
                Leadership
              </span>
            </div>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground">
              The Team Behind{" "}
              <span className="text-accent">Every Win.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="cool-box group overflow-hidden"
              >
                <div className="w-full aspect-square flex items-center justify-center text-4xl font-display font-black tracking-tight text-accent bg-accent/10 group-hover:bg-accent/20 transition-colors duration-500">
                  {member.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="p-6">
                  <h3 className="font-display font-bold text-foreground mb-1">{member.name}</h3>
                  <p className="text-xs text-accent uppercase tracking-widest font-body font-bold">
                    {member.role}
                  </p>
                  <p className="text-xs text-foreground-muted font-body mt-2">
                    {member.exp} experience
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t border-border bg-background">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-4xl font-black tracking-tight mb-6 text-foreground"
          >
            Let's Build Your Future{" "}
            <span className="text-accent">Together.</span>
          </motion.h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="cool-button inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-body"
            >
              Start Your Journey{" "}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
