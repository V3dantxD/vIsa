import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { useRef } from "react";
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
import {
  fadeUp,
  fadeIn,
  slideInLeft,
  slideInRight,
  scaleIn,
  staggerContainer,
  pageTransition,
} from "../lib/animations";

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

function StatCard({ stat, i }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  return (
    <motion.div
      ref={ref}
      variants={scaleIn}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={i}
      className="text-center"
    >
      <div className="font-display text-4xl font-black text-accent">{stat.value}</div>
      <div className="text-xs text-foreground-muted uppercase tracking-widest font-body mt-1">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function Home() {
  const servicesRef = useRef(null);
  const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });

  return (
    <motion.div
      variants={pageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="bg-background text-foreground"
    >
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated ambient blobs */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.15, 0.25, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "var(--accent)" }}
        />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl"
          style={{ background: "var(--primary)" }}
        />

        {/* Animated grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.04 }}
          transition={{ duration: 2 }}
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-6 pt-36 pb-20">
          <div className="max-w-4xl">
            {/* Badge */}
            <motion.div
              variants={fadeIn}
              initial="hidden"
              animate="visible"
              className="flex items-center gap-3 mb-8"
            >
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="origin-left w-10 h-px bg-accent inline-block"
              />
              <motion.span
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-accent text-sm font-bold uppercase tracking-widest font-body"
              >
                Premium Immigration Consultancy
              </motion.span>
            </motion.div>

            {/* Headline — word-by-word reveal */}
            <div className="font-display text-6xl md:text-7xl lg:text-[5.5rem] tracking-tighter font-black leading-[1.05] mb-8">
              {["Your Path to", "Global Freedom", "Starts Here."].map((line, li) => (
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
              custom={4}
              className="font-body text-lg text-foreground-muted max-w-xl leading-relaxed mb-12"
            >
              We craft precision-engineered immigration strategies for ambitious
              individuals and forward-thinking businesses — with a 98% visa
              approval record spanning 60+ nations.
            </motion.p>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={5}
              className="flex flex-wrap gap-4"
            >
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className="cool-button inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-body"
                >
                  Book Consultation
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-3 px-8 py-4 border border-border text-foreground-muted font-body uppercase tracking-widest text-sm rounded-full hover:border-accent hover:text-accent bg-surface transition-all duration-300"
                >
                  Our Services
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats floating card */}
          <motion.div
            variants={slideInRight}
            initial="hidden"
            animate="visible"
            className="absolute right-6 top-1/2 -translate-y-1/2 hidden lg:block"
          >
            <div className="cool-box p-8 w-56">
              <div className="space-y-6">
                {stats.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1 + i * 0.15, duration: 0.5 }}
                  >
                    <div className="font-display text-3xl font-black text-accent">
                      {s.value}
                    </div>
                    <div className="text-xs text-foreground-muted uppercase tracking-wider font-body mt-1">
                      {s.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] text-foreground-muted uppercase tracking-wider font-body">
            Scroll
          </span>
          <motion.div
            animate={{ scaleY: [0.5, 1, 0.5], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-accent to-transparent origin-top"
          />
        </motion.div>
      </section>

      {/* ── STATS MOBILE ── */}
      <section className="lg:hidden py-12 bg-surface-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 gap-6">
          {stats.map((s, i) => (
            <StatCard key={i} stat={s} i={i} />
          ))}
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="py-32 bg-background" ref={servicesRef}>
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            className="mb-16"
          >
            <motion.div variants={fadeIn} className="flex items-center gap-3 mb-4">
              <motion.span
                variants={{ hidden: { scaleX: 0 }, visible: { scaleX: 1, transition: { duration: 0.5 } } }}
                className="origin-left w-10 h-px bg-accent inline-block"
              />
              <motion.span variants={fadeIn} className="text-accent text-sm font-bold uppercase tracking-widest font-body">
                What We Do
              </motion.span>
            </motion.div>
            <motion.h2 variants={fadeUp} className="font-display text-5xl font-black tracking-tight text-foreground">
              Visa Services
              <br />
              <span className="text-accent">Built for Outcomes.</span>
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={servicesInView ? "visible" : "hidden"}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((s, i) => (
              <motion.div
                key={i}
                variants={scaleIn}
                custom={i}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="cool-box p-8 group cursor-pointer"
              >
                <motion.div
                  whileHover={{ rotate: 15, scale: 1.1 }}
                  transition={{ type: "spring", stiffness: 400 }}
                  className="w-14 h-14 rounded-2xl bg-surface flex items-center justify-center mb-6 border border-border"
                >
                  <s.icon className="w-6 h-6 text-accent" />
                </motion.div>
                <h3 className="font-display text-xl font-bold tracking-tight text-foreground mb-3">
                  {s.title}
                </h3>
                <p className="text-sm text-foreground-muted font-body leading-relaxed">
                  {s.desc}
                </p>
                <motion.div
                  initial={{ x: -10, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  className="mt-6 flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest font-body opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Learn More <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── VALUE PROPOSITION ── */}
      <section className="py-32 bg-surface-muted border-y border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-px bg-accent inline-block" />
                <span className="text-accent text-sm font-bold uppercase tracking-widest font-body">
                  Why VizaElite
                </span>
              </div>
              <h2 className="font-display text-5xl font-black tracking-tight text-foreground leading-tight mb-8">
                Precision. Strategy.
                <br />
                <span className="text-accent">Certainty.</span>
              </h2>
              <p className="text-foreground-muted font-body leading-relaxed mb-10">
                We don't just file paperwork — we architect your immigration
                journey from day one. Our team of certified immigration lawyers
                and policy experts build robust, court-ready applications that
                leave nothing to chance.
              </p>
              <motion.ul
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {[
                  "Dedicated case manager from start to approval",
                  "Real-time application tracking dashboard",
                  "Legal review before every submission",
                  "Multi-country strategy for complex cases",
                ].map((item, i) => (
                  <motion.li
                    key={i}
                    variants={fadeUp}
                    custom={i}
                    className="flex items-start gap-3 font-body text-sm text-foreground-muted"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, type: "spring", stiffness: 400 }}
                    >
                      <Award className="w-5 h-5 text-accent mt-0 flex-shrink-0" />
                    </motion.div>
                    {item}
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>

            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              className="relative"
            >
              <div className="cool-box p-10 relative z-10">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="inline-block mb-6"
                >
                  <Clock className="w-10 h-10 text-accent" />
                </motion.div>
                <div className="font-display text-5xl text-foreground font-black tracking-tight mb-2">
                  72 hrs
                </div>
                <p className="text-foreground-muted font-body text-sm mb-8">
                  Average first consultation response time
                </p>
                <div className="w-full h-px bg-border mb-8" />
                <div className="grid grid-cols-2 gap-6">
                  {[{ v: "98%", l: "Approval Rate" }, { v: "4.9★", l: "Client Rating" }].map((s, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.15 }}
                    >
                      <div className="font-display text-3xl font-black text-foreground">{s.v}</div>
                      <div className="text-xs text-foreground-muted font-bold font-body uppercase tracking-wider mt-1">
                        {s.l}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
              <motion.div
                animate={{ opacity: [0.05, 0.15, 0.05] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -bottom-6 -right-6 w-full h-full rounded-2xl z-0"
                style={{ background: "var(--accent)" }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="w-10 h-px bg-accent inline-block" />
              <span className="text-accent text-sm font-bold uppercase tracking-widest font-body">
                Testimonials
              </span>
              <span className="w-10 h-px bg-accent inline-block" />
            </div>
            <h2 className="font-display text-5xl font-black tracking-tight text-foreground">
              Stories of <span className="text-accent">Success.</span>
            </h2>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-80px" }}
            className="grid md:grid-cols-3 gap-8"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -6, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 250 }}
                className="cool-box p-8"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(t.rating)].map((_, j) => (
                    <motion.div
                      key={j}
                      initial={{ scale: 0, rotate: -30 }}
                      whileInView={{ scale: 1, rotate: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 + j * 0.06, type: "spring", stiffness: 400 }}
                    >
                      <Star className="w-4 h-4 text-accent fill-current" />
                    </motion.div>
                  ))}
                </div>
                <p className="font-body text-foreground-muted leading-relaxed mb-6 text-sm italic">
                  "{t.text}"
                </p>
                <div>
                  <div className="font-display text-foreground font-bold mb-1">
                    {t.name}
                  </div>
                  <div className="text-xs text-accent font-bold uppercase tracking-widest font-body">
                    {t.country}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-32 relative overflow-hidden bg-primary text-primary-foreground">
        {/* Animated dots */}
        <motion.div
          animate={{ backgroundPosition: ["0% 0%", "100% 100%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear", repeatType: "reverse" }}
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: "radial-gradient(var(--accent) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />

        {/* Glowing orb */}
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
          style={{ background: "var(--accent)" }}
        />

        <div className="relative max-w-4xl mx-auto px-6 text-center">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2
              variants={fadeUp}
              className="font-display text-5xl md:text-6xl font-black tracking-tight mb-6"
            >
              Ready to Begin
              <br />
              Your <span className="text-accent">Journey?</span>
            </motion.h2>
            <motion.p
              variants={fadeUp}
              custom={1}
              className="text-primary-foreground/80 font-body mb-10 text-lg"
            >
              Book a confidential consultation with one of our senior immigration
              advisors.
            </motion.p>
            <motion.div variants={fadeUp} custom={2}>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }}>
                <Link
                  to="/contact"
                  className="cool-button inline-flex items-center justify-center gap-3 px-10 py-5 text-sm uppercase tracking-widest font-body"
                >
                  Schedule Free Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
