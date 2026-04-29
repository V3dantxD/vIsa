import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  TrendingUp,
  Clock,
  MapPin,
  CheckCircle2,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="pt-40 pb-24 bg-white relative overflow-hidden">
        <div
          className="absolute right-0 top-0 w-1/3 h-full opacity-10"
          style={{
            background:
              "radial-gradient(ellipse at right top, var(--accent), transparent 60%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center gap-3 mb-6"
          >
            <span className="section-divider" />
            <span className="text-[var(--primary)] text-xs uppercase tracking-widest font-body">
              Case Studies
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-6xl md:text-7xl font-bold leading-tight mb-8"
          >
            Real People.
            <br />
            <span className="text-[var(--accent)]">Real Results.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="font-body text-lg text-gray-500 max-w-2xl leading-relaxed"
          >
            Every case is different. Every solution is custom. Explore how we've
            navigated complex immigration challenges for our clients around the
            globe.
          </motion.p>
        </div>
      </section>

      {/* Cases */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6 space-y-20">
          {cases.map((c, i) => (
            <motion.article
              key={c.id}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              className="border border-gray-200"
            >
              {/* Card header */}
              <div className="bg-gray-50 p-8 border-b border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <span className="text-xs text-[var(--primary)] border border-gray-200 px-2 py-1 uppercase tracking-widest font-body">
                    {c.category}
                  </span>
                  <h2 className="font-display text-3xl font-bold mt-3">
                    {c.client}
                  </h2>
                  <p className="text-sm text-gray-500 font-body mt-1">
                    {c.type}
                  </p>
                </div>
                <div className="flex flex-wrap gap-6">
                  <div className="flex items-center gap-2 text-sm text-gray-500 font-body">
                    <MapPin className="w-4 h-4 text-[var(--primary)]" />
                    {c.country}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500 font-body">
                    <Clock className="w-4 h-4 text-[var(--primary)]" />
                    {c.duration}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-body">
                    <TrendingUp className="w-4 h-4 text-[var(--primary)]" />
                    <span className="text-[var(--primary)] font-semibold">
                      {c.outcome}
                    </span>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 grid md:grid-cols-2 gap-10">
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-4">
                    The Challenge
                  </h3>
                  <p className="text-sm text-gray-500 font-body leading-relaxed">
                    {c.problem}
                  </p>

                  <h3 className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-4 mt-8">
                    Our Solution
                  </h3>
                  <p className="text-sm text-gray-500 font-body leading-relaxed">
                    {c.solution}
                  </p>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-4">
                    Results Achieved
                  </h3>
                  <ul className="space-y-3">
                    {c.results.map((r, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 font-body text-sm text-gray-600"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[var(--primary)] mt-0.5 flex-shrink-0" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-gray-200 text-center">
        <div className="max-w-2xl mx-auto px-6">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-4xl font-bold mb-6"
          >
            Your Case Could Be
            <br />
            <span className="text-[var(--accent)]">Our Next Success Story.</span>
          </motion.h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--primary)] text-white font-body font-semibold uppercase tracking-widest text-sm hover:bg-opacity-90 transition-all duration-300 group"
          >
            Start Your Case{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
