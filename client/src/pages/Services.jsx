import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  Briefcase,
  Building2,
  Users,
  Globe2,
  Home,
  BarChart3,
  Rss,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  slideInLeft,
  pageTransition,
} from "../lib/animations";

const services = [
  {
    icon: GraduationCap,
    title: "Student Visas",
    tag: "Education",
    desc: "From university shortlisting to visa approval, we guide students to their dream institutions in the UK, Canada, Australia, US, and Europe.",
    features: [
      "Institution matching",
      "SOP & documentation",
      "Interview coaching",
      "Pre-departure support",
    ],
  },
  {
    icon: Briefcase,
    title: "Work Permits",
    tag: "Employment",
    desc: "Skilled worker, intra-company transfer, and employer-sponsored visa applications — precision-handled for maximum success.",
    features: [
      "Employer sponsorship",
      "LMIA / Labour tests",
      "Skills assessment",
      "Renewal management",
    ],
  },
  {
    icon: Home,
    title: "Permanent Residency",
    tag: "Long-term",
    desc: "Strategic PR pathways across Express Entry, Points-Based Systems, and residency-by-investment programs.",
    features: [
      "Points optimization",
      "EOI strategy",
      "State/Province nominations",
      "Citizenship planning",
    ],
  },
  {
    icon: Building2,
    title: "Business & Investor Visas",
    tag: "Corporate",
    desc: "Global expansion made easy. Investor visa programs, global talent visas, and corporate immigration packages.",
    features: [
      "Investment structuring",
      "Company registration",
      "Director visas",
      "Family inclusion",
    ],
  },
  {
    icon: Users,
    title: "Family Reunification",
    tag: "Family",
    desc: "Reunite with your loved ones through spousal, dependent, and parent sponsorship programs.",
    features: [
      "Spousal visas",
      "Dependent permits",
      "Parent sponsorship",
      "Adoption pathways",
    ],
  },
  {
    icon: Globe2,
    title: "Tourist & Visit Visas",
    tag: "Travel",
    desc: "Smooth, stress-free visit visa processing for individuals, families, and groups across 50+ destinations.",
    features: [
      "Fast-track processing",
      "Group applications",
      "Medical visit visas",
      "Multiple-entry options",
    ],
  },
];

const policyFeed = [
  {
    country: "Canada",
    update: "Express Entry draw — 3,900 invitations issued at CRS score 491",
    date: "2 hours ago",
    tag: "Express Entry",
  },
  {
    country: "UK",
    update: "Skilled Worker visa salary threshold raised to £38,700 effective April",
    date: "1 day ago",
    tag: "Work Visa",
  },
  {
    country: "Australia",
    update: "New Permanent Residence pathways announced for Pacific workers",
    date: "3 days ago",
    tag: "PR",
  },
  {
    country: "UAE",
    update: "Golden Visa expanded to include more professional categories",
    date: "5 days ago",
    tag: "Investor",
  },
];

const metrics = [
  { metric: "98%", label: "Overall Approval Rate", sub: "across all visa categories" },
  { metric: "94%", label: "First-Attempt Approvals", sub: "no resubmission required" },
  { metric: "12,400+", label: "Successful Visas", sub: "since inception in 2009" },
  { metric: "4.9/5", label: "Client Satisfaction", sub: "based on 3,200+ reviews" },
];

export default function Services() {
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
          animate={{ opacity: [0.02, 0.05, 0.02], backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
          className="absolute inset-0"
          style={{
            backgroundImage: "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6">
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
              Our Services
            </span>
          </motion.div>

          <div className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter font-black leading-[1.05]">
            {["Everything You Need", "In One Place."].map((line, li) => (
              <div key={li} className="overflow-hidden">
                <motion.div
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    duration: 0.7,
                    delay: 0.1 + li * 0.15,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  }}
                  className={li === 1 ? "text-accent" : "text-foreground"}
                >
                  {line}
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="cool-box p-8 group"
              >
                <div className="flex justify-between items-start mb-6">
                  <motion.div
                    whileHover={{ rotate: 15, scale: 1.2 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center"
                  >
                    <s.icon className="w-6 h-6 text-accent" />
                  </motion.div>
                  <span className="text-xs text-accent border border-accent/30 bg-accent/5 px-2 py-1 rounded-full uppercase tracking-widest font-body font-bold">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-foreground-muted font-body leading-relaxed mb-6">
                  {s.desc}
                </p>
                <motion.ul
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="space-y-2"
                >
                  {s.features.map((f, j) => (
                    <motion.li
                      key={j}
                      variants={fadeUp}
                      custom={j}
                      className="flex items-center gap-2 text-xs text-foreground-muted font-body"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                      {f}
                    </motion.li>
                  ))}
                </motion.ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── METRICS ── */}
      <section className="py-24 bg-surface-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={slideInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-accent inline-block" />
              <BarChart3 className="w-4 h-4 text-accent" />
              <span className="text-accent text-xs uppercase tracking-widest font-body font-bold">
                Success Rate & Case Studies
              </span>
            </div>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground">
              Numbers That <span className="text-accent">Speak.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {metrics.map((item, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="cool-box p-8 text-center"
              >
                <motion.div
                  initial={{ scale: 0.5, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2, type: "spring", stiffness: 200 }}
                  className="font-display text-4xl font-black text-accent mb-2"
                >
                  {item.metric}
                </motion.div>
                <div className="font-body text-sm font-semibold text-foreground mb-1">
                  {item.label}
                </div>
                <div className="text-xs text-foreground-muted font-body">
                  {item.sub}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── POLICY FEED ── */}
      <section className="py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-px bg-accent inline-block" />
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <Rss className="w-4 h-4 text-accent" />
              </motion.div>
              <span className="text-accent text-xs uppercase tracking-widest font-body font-bold">
                Real-Time Policy Feed
              </span>
            </div>
            <h2 className="font-display text-4xl font-black tracking-tight text-foreground">
              Stay Ahead of
              <br />
              <span className="text-accent">Policy Changes.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="cool-box overflow-hidden"
          >
            {policyFeed.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ x: 6, backgroundColor: "rgba(234,179,8,0.04)" }}
                transition={{ type: "spring", stiffness: 300 }}
                className="p-6 flex flex-col md:flex-row md:items-center gap-4 border-b border-border last:border-0 group"
              >
                <div className="flex items-center gap-3 min-w-[120px]">
                  <motion.div
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.4 }}
                    className="w-2 h-2 rounded-full bg-accent"
                  />
                  <span className="font-display font-bold text-sm text-foreground">
                    {item.country}
                  </span>
                </div>
                <p className="font-body text-sm text-foreground-muted flex-1">
                  {item.update}
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-accent border border-accent/30 bg-accent/5 px-2 py-0.5 rounded-full font-body uppercase tracking-widest font-bold">
                    {item.tag}
                  </span>
                  <span className="text-xs text-foreground-muted font-body whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 border-t border-border text-center bg-background">
        <div className="max-w-2xl mx-auto px-6">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-4xl font-black tracking-tight mb-6 text-foreground"
          >
            Which Visa Is{" "}
            <span className="text-accent">Right for You?</span>
          </motion.h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="cool-button inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-body"
            >
              Talk to an Expert{" "}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
