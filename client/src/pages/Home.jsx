import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ShieldCheck,
  Clock,
  Globe2,
  TrendingUp,
  Users,
  Award,
  ChevronRight,
  Star,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

const stats = [
  { value: "98%", label: "Success Rate" },
  { value: "12K+", label: "Visas Granted" },
  { value: "60+", label: "Countries Covered" },
  { value: "15+", label: "Years of Expertise" },
];

const services = [
  {
    icon: Globe2,
    title: "Student Visas",
    desc: "University-bound guidance for 30+ top study destinations.",
  },
  {
    icon: TrendingUp,
    title: "Work Permits",
    desc: "Skilled worker and employer-sponsored permits, done right.",
  },
  {
    icon: ShieldCheck,
    title: "PR Applications",
    desc: "Strategic pathways to permanent residency worldwide.",
  },
  {
    icon: Users,
    title: "Business Visas",
    desc: "Investor and entrepreneur immigration made seamless.",
  },
];

const testimonials = [
  {
    name: "Priya Mehta",
    country: "Canada PR",
    text: "VizaElite made our entire PR journey stress-free. Their attention to detail is unmatched.",
    rating: 5,
  },
  {
    name: "James Okoye",
    country: "UK Work Visa",
    text: "Approved in record time. The team knew exactly what was needed at every stage.",
    rating: 5,
  },
  {
    name: "Li Wei",
    country: "Australia Student",
    text: "From university selection to visa approval — they handled everything perfectly.",
    rating: 5,
  },
];

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#060d16] via-[#0d1b2a] to-[#060d16]" />
          <div
            className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full opacity-10"
            style={{
              background: "radial-gradient(circle, #d4a017, transparent 70%)",
            }}
          />
          <div
            className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full opacity-5"
            style={{
              background: "radial-gradient(circle, #d4a017, transparent 70%)",
            }}
          />
          {/* Grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(#d4a017 1px, transparent 1px), linear-gradient(90deg, #d4a017 1px, transparent 1px)",
              backgroundSize: "80px 80px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-20">
          <div className="max-w-4xl">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={0}
              className="flex items-center gap-3 mb-8"
            >
              <span className="section-divider" />
              <span className="text-[#d4a017] text-xs uppercase tracking-widest font-body">
                Premium Immigration Consultancy
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={1}
              className="font-display text-6xl md:text-8xl font-bold leading-[1.0] mb-8"
            >
              Your Path to
              <br />
              <span className="text-gold-gradient">Global Freedom</span>
              <br />
              Starts Here.
            </motion.h1>

            <motion.p
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
              className="font-body text-lg text-[#e8e4dc]/60 max-w-xl leading-relaxed mb-12"
            >
              We craft precision-engineered immigration strategies for ambitious
              individuals and forward-thinking businesses — with a 98% visa
              approval record spanning 60+ nations.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={3}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/contact"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#d4a017] text-[#060d16] font-body font-semibold uppercase tracking-widest text-sm hover:bg-[#f0c96b] transition-all duration-300 group"
              >
                Book Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-3 px-8 py-4 border border-[#e8e4dc]/20 text-[#e8e4dc]/70 font-body uppercase tracking-widest text-sm hover:border-[#d4a017] hover:text-[#d4a017] transition-all duration-300"
              >
                Our Services
              </Link>
            </motion.div>
          </div>

          {/* Stats floating card */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3, duration: 0.8 }}
            className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <div className="bg-[#0d1b2a]/80 backdrop-blur-xl border border-[#d4a017]/15 p-8 w-56">
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <div key={i}>
                    <div className="font-display text-3xl font-bold text-gold-gradient">
                      {s.value}
                    </div>
                    <div className="text-xs text-[#e8e4dc]/40 uppercase tracking-wider font-body mt-1">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-[#e8e4dc]/30 uppercase tracking-widest font-body">
            Scroll
          </span>
          <div className="w-px h-12 bg-gradient-to-b from-[#d4a017]/50 to-transparent" />
        </motion.div>
      </section>

      {/* ── STATS MOBILE ── */}
      <section className="lg:hidden py-12 bg-[#0d1b2a]/50 border-y border-[#d4a017]/10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
            >
              <div className="font-display text-4xl font-bold text-gold-gradient">
                {s.value}
              </div>
              <div className="text-xs text-[#e8e4dc]/40 uppercase tracking-wider font-body mt-1">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="py-32 bg-[#060d16]">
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
                What We Do
              </span>
            </div>
            <h2 className="font-display text-5xl font-bold">
              Visa Services
              <br />
              <span className="text-gold-gradient">Built for Outcomes.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-[#d4a017]/10">
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-[#060d16] p-8 card-glow group cursor-pointer"
              >
                <s.icon className="w-8 h-8 text-[#d4a017] mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="font-display text-xl font-semibold mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-[#e8e4dc]/50 font-body leading-relaxed">
                  {s.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-[#d4a017] text-xs uppercase tracking-widest font-body opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn More <ChevronRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUE PROPOSITION ── */}
      <section className="py-32 bg-[#0d1b2a]/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="section-divider" />
                <span className="text-[#d4a017] text-xs uppercase tracking-widest font-body">
                  Why VizaElite
                </span>
              </div>
              <h2 className="font-display text-5xl font-bold leading-tight mb-8">
                Precision. Strategy.
                <br />
                <span className="text-gold-gradient">Certainty.</span>
              </h2>
              <p className="text-[#e8e4dc]/60 font-body leading-relaxed mb-10">
                We don't just file paperwork — we architect your immigration
                journey from day one. Our team of certified immigration lawyers
                and policy experts build robust, court-ready applications that
                leave nothing to chance.
              </p>
              <ul className="space-y-4">
                {[
                  "Dedicated case manager from start to approval",
                  "Real-time application tracking dashboard",
                  "Legal review before every submission",
                  "Multi-country strategy for complex cases",
                ].map((item, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 font-body text-sm text-[#e8e4dc]/70"
                  >
                    <Award className="w-4 h-4 text-[#d4a017] mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="bg-[#0d1b2a] border border-[#d4a017]/10 p-10">
                <Clock className="w-10 h-10 text-[#d4a017] mb-6" />
                <div className="font-display text-5xl font-bold mb-2">
                  72 hrs
                </div>
                <p className="text-[#e8e4dc]/50 font-body text-sm mb-8">
                  Average first consultation response time
                </p>
                <div className="w-full h-px bg-[#d4a017]/10 mb-8" />
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <div className="font-display text-3xl font-bold text-gold-gradient">
                      98%
                    </div>
                    <div className="text-xs text-[#e8e4dc]/40 font-body uppercase tracking-wider mt-1">
                      Approval Rate
                    </div>
                  </div>
                  <div>
                    <div className="font-display text-3xl font-bold text-gold-gradient">
                      4.9★
                    </div>
                    <div className="text-xs text-[#e8e4dc]/40 font-body uppercase tracking-wider mt-1">
                      Client Rating
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-[#d4a017]/10 -z-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-32 bg-[#060d16]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="section-divider" />
              <span className="text-[#d4a017] text-xs uppercase tracking-widest font-body">
                Testimonials
              </span>
              <span className="section-divider" />
            </div>
            <h2 className="font-display text-5xl font-bold">
              Stories of <span className="text-gold-gradient">Success.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                custom={i}
                className="bg-[#0d1b2a]/50 border border-[#d4a017]/10 p-8 card-glow"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 text-[#d4a017] fill-[#d4a017]"
                    />
                  ))}
                </div>
                <p className="font-body text-[#e8e4dc]/70 leading-relaxed mb-6 text-sm italic">
                  "{t.text}"
                </p>
                <div>
                  <div className="font-body font-semibold text-sm">
                    {t.name}
                  </div>
                  <div className="text-xs text-[#d4a017] uppercase tracking-widest font-body mt-1">
                    {t.country}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0d1b2a 0%, #1a2f45 50%, #0d1b2a 100%)",
          }}
        />
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px"
          style={{
            background:
              "linear-gradient(90deg, transparent, #d4a017, transparent)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-display text-5xl md:text-6xl font-bold mb-6"
          >
            Ready to Begin
            <br />
            Your <span className="text-gold-gradient">Journey?</span>
          </motion.h2>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            className="text-[#e8e4dc]/60 font-body mb-10 text-lg"
          >
            Book a confidential consultation with one of our senior immigration
            advisors.
          </motion.p>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
          >
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-10 py-5 bg-[#d4a017] text-[#060d16] font-body font-semibold uppercase tracking-widest text-sm hover:bg-[#f0c96b] transition-all duration-300 group"
            >
              Schedule Free Consultation
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
