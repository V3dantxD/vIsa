import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  pageTransition,
  slideInLeft,
} from "../lib/animations";

const cases = [
  {
    id: 1,
    client: "Tech Multinational Corp",
    type: "Corporate Immigration Package",
    country: "UAE → UK",
    duration: "6 weeks",
    outcome: "Approved",
    problem:
      "A 300-person technology company needed to relocate 47 senior employees from Dubai to their newly established London headquarters, each with complex cross-border tax and visa implications.",
    solution:
      "We designed a phased corporate immigration strategy, securing Skilled Worker Visas under the UK's Global Business Mobility route, handling each case in parallel with dedicated case managers.",
    results: [
      "47/47 visas approved in first round",
      "6-week average processing time",
      "Zero employee disruptions",
      "Full compliance maintained",
    ],
    category: "Corporate",
  },
  {
    id: 2,
    client: "Dr. Priya Sharma",
    type: "Permanent Residency — Australia",
    country: "India → Australia",
    duration: "8 months",
    outcome: "PR Granted",
    problem:
      "A specialist physician with complex employment gaps and international qualifications seeking Australian PR through the Medical Professional Subclass 858 pathway.",
    solution:
      "We conducted a full credentials assessment with AHPRA, optimized her skills profile, and filed a targeted nomination under the Global Talent Independent Program.",
    results: [
      "PR granted in 8 months",
      "Full family inclusion",
      "No appeals required",
      "4.9/5 client rating",
    ],
    category: "Permanent Residency",
  },
  {
    id: 3,
    client: "Nguyen Family",
    type: "Family Sponsorship — Canada",
    country: "Vietnam → Canada",
    duration: "14 months",
    outcome: "PR Approved",
    problem:
      "A Canadian citizen sponsoring their parents and two siblings, each with different immigration histories, one with a previous refused application.",
    solution:
      "We built a custom legal narrative addressing the prior refusal, provided a response to the GCMS notes, and submitted a comprehensive sponsorship package.",
    results: [
      "All 4 family members approved",
      "Previous refusal overcome",
      "Settled in Toronto, 2023",
      "Client referred 8 new cases",
    ],
    category: "Family",
  },
];

export default function CaseStudies() {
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
          animate={{ scale: [1, 1.15, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-0 top-0 w-1/3 h-full blur-3xl"
          style={{ background: "radial-gradient(ellipse at right top, var(--accent), transparent 60%)" }}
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
              Case Studies
            </span>
          </motion.div>

          <div className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter font-black leading-[1.05]">
            {["Real People.", "Real Results."].map((line, li) => (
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

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={3}
            className="font-body text-lg text-foreground-muted max-w-2xl leading-relaxed mt-6"
          >
            Every case is different. Every solution is custom. Explore how we've
            navigated complex immigration challenges for our clients around the
            globe.
          </motion.p>
        </div>
      </section>

      {/* ── CASES ── */}
      <section className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6 space-y-8">
          {cases.map((c, i) => (
            <motion.article
              key={c.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              custom={i}
              whileHover={{ scale: 1.005 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="cool-box overflow-hidden"
            >
              {/* Card header */}
              <div className="p-8 border-b border-border flex flex-col md:flex-row md:items-center justify-between gap-6 bg-surface-muted/50">
                <div>
                  <motion.span
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 + 0.2 }}
                    className="text-xs text-accent border border-accent/30 bg-accent/5 px-3 py-1 rounded-full uppercase tracking-widest font-body font-bold"
                  >
                    {c.category}
                  </motion.span>
                  <h2 className="font-display text-2xl font-black tracking-tight text-foreground mt-3">
                    {c.client}
                  </h2>
                  <p className="text-sm text-foreground-muted font-body mt-1">
                    {c.type}
                  </p>
                </div>
                <motion.div
                  variants={staggerContainer}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  className="flex flex-wrap gap-6"
                >
                  {[
                    { icon: MapPin, val: c.country },
                    { icon: Clock, val: c.duration },
                    { icon: TrendingUp, val: c.outcome, highlight: true },
                  ].map((item, j) => (
                    <motion.div
                      key={j}
                      variants={fadeUp}
                      custom={j}
                      className={`flex items-center gap-2 text-sm font-body ${item.highlight ? "text-accent font-bold" : "text-foreground-muted"}`}
                    >
                      <item.icon className="w-4 h-4 text-accent" />
                      {item.val}
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-8 grid md:grid-cols-2 gap-10">
                <motion.div
                  variants={slideInLeft}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <h3 className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-4">
                    The Challenge
                  </h3>
                  <p className="text-sm text-foreground-muted font-body leading-relaxed">
                    {c.problem}
                  </p>

                  <h3 className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-4 mt-8">
                    Our Solution
                  </h3>
                  <p className="text-sm text-foreground-muted font-body leading-relaxed">
                    {c.solution}
                  </p>
                </motion.div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-4">
                    Results Achieved
                  </h3>
                  <motion.ul
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="space-y-3"
                  >
                    {c.results.map((r, j) => (
                      <motion.li
                        key={j}
                        variants={fadeUp}
                        custom={j}
                        className="flex items-start gap-3 font-body text-sm text-foreground-muted"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          whileInView={{ scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: j * 0.1, type: "spring", stiffness: 400 }}
                        >
                          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                        </motion.div>
                        {r}
                      </motion.li>
                    ))}
                  </motion.ul>
                </div>
              </div>
            </motion.article>
          ))}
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
            Your Case Could Be
            <br />
            <span className="text-accent">Our Next Success Story.</span>
          </motion.h2>
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}>
            <Link
              to="/contact"
              className="cool-button inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-body"
            >
              Start Your Case{" "}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
