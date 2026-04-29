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

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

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
    update:
      "Skilled Worker visa salary threshold raised to £38,700 effective April",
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

export default function Services() {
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
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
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
              Our Services
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-6xl md:text-7xl font-bold leading-tight"
          >
            Everything You Need
            <br />
            <span className="text-[var(--accent)]">In One Place.</span>
          </motion.h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-gray-50 border border-gray-200 p-8 shadow-sm hover:shadow-lg transition-shadow border border-gray-100 group"
              >
                <div className="flex justify-between items-start mb-6">
                  <s.icon className="w-8 h-8 text-[var(--primary)] group-hover:scale-110 transition-transform duration-300" />
                  <span className="text-xs text-[var(--primary)] border border-gray-200 px-2 py-1 uppercase tracking-widest font-body">
                    {s.tag}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-semibold mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 font-body leading-relaxed mb-6">
                  {s.desc}
                </p>
                <ul className="space-y-2">
                  {s.features.map((f, j) => (
                    <li
                      key={j}
                      className="flex items-center gap-2 text-xs text-gray-500 font-body"
                    >
                      <CheckCircle2 className="w-3 h-3 text-[var(--primary)] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Success Rate Feature */}
      <section className="py-24 bg-gray-50">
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
              <BarChart3 className="w-4 h-4 text-[var(--primary)]" />
              <span className="text-[var(--primary)] text-xs uppercase tracking-widest font-body">
                Success Rate & Case Studies
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold">
              Numbers That <span className="text-[var(--accent)]">Speak.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-gray-50">
            {[
              {
                metric: "98%",
                label: "Overall Approval Rate",
                sub: "across all visa categories",
              },
              {
                metric: "94%",
                label: "First-Attempt Approvals",
                sub: "no resubmission required",
              },
              {
                metric: "12,400+",
                label: "Successful Visas",
                sub: "since inception in 2009",
              },
              {
                metric: "4.9/5",
                label: "Client Satisfaction",
                sub: "based on 3,200+ reviews",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-white p-8 text-center"
              >
                <div className="font-display text-4xl font-bold text-[var(--accent)] mb-2">
                  {item.metric}
                </div>
                <div className="font-body text-sm font-medium mb-1">
                  {item.label}
                </div>
                <div className="text-xs text-gray-400 font-body">
                  {item.sub}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Real-Time Policy Feed */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex items-center gap-3 mb-4">
              <span className="section-divider" />
              <Rss className="w-4 h-4 text-[var(--primary)]" />
              <span className="text-[var(--primary)] text-xs uppercase tracking-widest font-body">
                Real-Time Policy Feed
              </span>
            </div>
            <h2 className="font-display text-4xl font-bold">
              Stay Ahead of
              <br />
              <span className="text-[var(--accent)]">Policy Changes.</span>
            </h2>
          </motion.div>

          <div className="space-y-px bg-gray-50">
            {policyFeed.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-white p-6 flex flex-col md:flex-row md:items-center gap-4 hover:bg-gray-50 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-[100px]">
                  <div className="w-2 h-2 rounded-full bg-[var(--primary)] animate-pulse" />
                  <span className="font-body font-semibold text-sm">
                    {item.country}
                  </span>
                </div>
                <p className="font-body text-sm text-gray-600 flex-1">
                  {item.update}
                </p>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-[var(--primary)] border border-gray-200 px-2 py-0.5 font-body uppercase tracking-widest">
                    {item.tag}
                  </span>
                  <span className="text-xs text-gray-400 font-body whitespace-nowrap">
                    {item.date}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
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
            Which Visa Is{" "}
            <span className="text-[var(--accent)]">Right for You?</span>
          </motion.h2>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--primary)] text-white font-body font-semibold uppercase tracking-widest text-sm hover:bg-opacity-90 transition-all duration-300 group"
          >
            Talk to an Expert{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </section>
    </motion.div>
  );
}
