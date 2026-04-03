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

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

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

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="pt-40 pb-24 bg-[#060d16] relative overflow-hidden">
        <div
          className="absolute top-0 right-0 w-1/2 h-full opacity-5"
          style={{
            background:
              "radial-gradient(ellipse at right, #d4a017, transparent 70%)",
          }}
        />
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0}
            className="flex items-center gap-3 mb-6"
          >
            <span className="section-divider" />
            <span className="text-[#d4a017] text-xs uppercase tracking-widest font-body">
              About VizaElite
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-6xl md:text-7xl font-bold leading-tight mb-8"
          >
            Experts Who've
            <br />
            <span className="text-gold-gradient">Been There.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="font-body text-lg text-[#e8e4dc]/60 max-w-2xl leading-relaxed"
          >
            Founded in 2009, VizaElite was built on a singular belief: that
            access to the world should not be determined by bureaucratic
            complexity. We set out to change that — one successful visa at a
            time.
          </motion.p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-[#0d1b2a]/30">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <h2 className="font-display text-4xl font-bold mb-6 gold-underline pb-4">
                Our Story
              </h2>
              <div className="space-y-4 text-[#e8e4dc]/60 font-body leading-relaxed text-sm">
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
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="space-y-4">
                {[
                  { label: "Founded", value: "2009" },
                  { label: "Offices", value: "Dubai · London · Singapore" },
                  { label: "Team Members", value: "80+ Professionals" },
                  { label: "Accreditations", value: "OISC · IAMRA · AIRC" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex justify-between items-center border-b border-[#d4a017]/10 pb-4"
                  >
                    <span className="text-xs uppercase tracking-widest text-[#e8e4dc]/40 font-body">
                      {item.label}
                    </span>
                    <span className="font-body font-medium text-sm text-[#e8e4dc]/80">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-[#060d16]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-6">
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
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="border border-[#d4a017]/15 p-10 bg-[#0d1b2a]/50"
              >
                <div className="flex items-center gap-3 mb-6">
                  <item.icon className="w-6 h-6 text-[#d4a017]" />
                  <span className="text-xs uppercase tracking-widest text-[#d4a017] font-body">
                    {item.label}
                  </span>
                </div>
                <p className="font-body text-[#e8e4dc]/70 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#0d1b2a]/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="section-divider" />
              <span className="text-[#d4a017] text-xs uppercase tracking-widest font-body">
                Our Values
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold">What Drives Us</h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-[#060d16] border border-[#d4a017]/10 p-8 card-glow group"
              >
                <v.icon className="w-8 h-8 text-[#d4a017] mb-5 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display text-xl font-semibold mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-[#e8e4dc]/50 font-body leading-relaxed">
                  {v.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-[#060d16]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="section-divider" />
              <span className="text-[#d4a017] text-xs uppercase tracking-widest font-body">
                Leadership
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold">
              The Team Behind{" "}
              <span className="text-gold-gradient">Every Win.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="border border-[#d4a017]/10 p-6 card-glow group"
              >
                <div
                  className="w-full aspect-square mb-5 flex items-center justify-center text-4xl font-display font-bold text-[#d4a017]"
                  style={{
                    background: "linear-gradient(135deg, #0d1b2a, #1a2f45)",
                  }}
                >
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 className="font-body font-semibold mb-1">{member.name}</h3>
                <p className="text-xs text-[#d4a017] uppercase tracking-widest font-body">
                  {member.role}
                </p>
                <p className="text-xs text-[#e8e4dc]/40 font-body mt-2">
                  {member.exp} experience
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-[#d4a017]/10">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-4xl font-bold mb-6"
          >
            Let's Build Your Future{" "}
            <span className="text-gold-gradient">Together.</span>
          </motion.h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#d4a017] text-[#060d16] font-body font-semibold uppercase tracking-widest text-sm hover:bg-[#f0c96b] transition-all duration-300 group"
          >
            Start Your Journey{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
