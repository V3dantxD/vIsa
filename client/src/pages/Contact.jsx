import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import axios from "axios";
import {
  fadeUp,
  slideInLeft,
  slideInRight,
  staggerContainer,
  scaleIn,
  pageTransition,
} from "../lib/animations";

const visaTypes = [
  "Student",
  "Work",
  "Tourist",
  "Business",
  "PR",
  "Family",
  "Other",
];

const offices = [
  {
    icon: MapPin,
    label: "Dubai Office (HQ)",
    value: "Level 12, Empire Tower\nBusiness Bay, Dubai, UAE",
  },
  {
    icon: MapPin,
    label: "London Office",
    value: "22 Bishopsgate\nCity of London, EC2N 4AJ",
  },
  {
    icon: MapPin,
    label: "Singapore Office",
    value: "1 Raffles Place, #20-61\nSingapore 048616",
  },
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    visaType: "Other",
    message: "",
  });
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", visaType: "Other", message: "" });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err.response?.data?.message || "Something went wrong. Please try again."
      );
    }
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* ── HERO ── */}
      <section className="pt-40 pb-16 bg-surface relative overflow-hidden">
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-full blur-3xl pointer-events-none"
          style={{ background: "radial-gradient(ellipse at left, var(--accent), transparent 70%)" }}
        />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="w-10 h-px bg-accent inline-block" />
            <span className="text-accent text-xs uppercase tracking-widest font-body font-bold">
              Get In Touch
            </span>
            <span className="w-10 h-px bg-accent inline-block" />
          </motion.div>

          <div className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tighter font-black leading-[1.05] mb-6">
            {["Let's Talk About", "Your Future."].map((line, li) => (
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
            className="font-body text-lg text-foreground-muted max-w-xl mx-auto"
          >
            Book a free consultation or send us your query. A senior advisor
            will respond within 72 hours.
          </motion.p>
        </div>
      </section>

      {/* ── FORM + INFO ── */}
      <section className="py-24 bg-background">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              variants={slideInLeft}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ type: "spring", stiffness: 200 }}
                    className="cool-box p-12 text-center h-full flex flex-col items-center justify-center gap-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 300, delay: 0.1 }}
                    >
                      <CheckCircle2 className="w-16 h-16 text-accent" />
                    </motion.div>
                    <h3 className="font-display text-3xl font-black tracking-tight text-foreground">
                      Inquiry Received!
                    </h3>
                    <p className="font-body text-foreground-muted max-w-sm">
                      Thank you for reaching out. A senior advisor will contact
                      you within 72 hours.
                    </p>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setStatus("idle")}
                      className="cool-button mt-4 px-6 py-3 text-sm uppercase tracking-widest font-body"
                    >
                      Send Another
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <motion.div
                      variants={staggerContainer}
                      initial="hidden"
                      animate="visible"
                      className="grid md:grid-cols-2 gap-5"
                    >
                      {[
                        { name: "name", label: "Full Name *", placeholder: "John Doe", type: "text", required: true },
                        { name: "email", label: "Email Address *", placeholder: "john@company.com", type: "email", required: true },
                      ].map((field, i) => (
                        <motion.div key={field.name} variants={fadeUp} custom={i}>
                          <label className="text-xs uppercase tracking-widest text-foreground-muted font-body mb-2 block">
                            {field.label}
                          </label>
                          <input
                            type={field.type}
                            name={field.name}
                            value={form[field.name]}
                            onChange={handleChange}
                            required={field.required}
                            placeholder={field.placeholder}
                            className="form-input border-0 bg-surface-muted/50 shadow-inner focus:bg-surface focus:ring-2 focus:ring-[var(--accent)] w-full px-4 py-3 text-sm font-body rounded-2xl"
                          />
                        </motion.div>
                      ))}
                    </motion.div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div>
                        <label className="text-xs uppercase tracking-widest text-foreground-muted font-body mb-2 block">
                          Phone Number
                        </label>
                        <input
                          name="phone"
                          value={form.phone}
                          onChange={handleChange}
                          placeholder="+1 234 567 8900"
                          className="form-input border-0 bg-surface-muted/50 shadow-inner focus:bg-surface focus:ring-2 focus:ring-[var(--accent)] w-full px-4 py-3 text-sm font-body rounded-2xl"
                        />
                      </div>
                      <div>
                        <label className="text-xs uppercase tracking-widest text-foreground-muted font-body mb-2 block">
                          Visa Type
                        </label>
                        <select
                          name="visaType"
                          value={form.visaType}
                          onChange={handleChange}
                          className="form-input border-0 bg-surface-muted/50 shadow-inner focus:bg-surface focus:ring-2 focus:ring-[var(--accent)] w-full px-4 py-3 text-sm font-body rounded-2xl"
                        >
                          {visaTypes.map((v) => (
                            <option
                              key={v}
                              value={v}
                              className="bg-surface text-foreground"
                            >
                              {v}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs uppercase tracking-widest text-foreground-muted font-body mb-2 block">
                        Message *
                      </label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        rows={6}
                        placeholder="Tell us about your situation, destination country, and timeline..."
                        className="form-input border-0 bg-surface-muted/50 shadow-inner focus:bg-surface focus:ring-2 focus:ring-[var(--accent)] w-full px-4 py-3 text-sm font-body rounded-2xl resize-none"
                      />
                    </div>

                    {status === "error" && (
                      <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-red-500 text-sm font-body"
                      >
                        {errorMsg}
                      </motion.p>
                    )}

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="cool-button inline-flex items-center gap-3 px-8 py-4 text-sm uppercase tracking-widest font-body disabled:opacity-50"
                      >
                        {status === "loading" ? (
                          <motion.span
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                          >
                            Sending...
                          </motion.span>
                        ) : (
                          <>
                            Submit Inquiry
                            <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                          </>
                        )}
                      </button>
                    </motion.div>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Info */}
            <motion.div
              variants={slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-2 space-y-6"
            >
              <h3 className="font-display text-2xl font-black tracking-tight text-foreground mb-6">
                Contact Details
              </h3>

              <motion.div
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="cool-box overflow-hidden"
              >
                {offices.map((item, i) => (
                  <motion.div
                    key={i}
                    variants={fadeUp}
                    custom={i}
                    whileHover={{ x: 4, backgroundColor: "rgba(234,179,8,0.04)" }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="p-5 border-b border-border last:border-0"
                  >
                    <div className="flex items-start gap-4">
                      <item.icon className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-1">
                          {item.label}
                        </p>
                        <p className="text-sm text-foreground-muted font-body whitespace-pre-line">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div
                variants={scaleIn}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="cool-box p-6 space-y-4"
              >
                <div className="flex items-center gap-4">
                  <Phone className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-0.5">Phone</p>
                    <p className="text-sm text-foreground-muted font-body">+971 4 000 0000</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-accent" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-0.5">Email</p>
                    <p className="text-sm text-foreground-muted font-body">hello@vizaelite.com</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={scaleIn}
                custom={1}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="cool-box p-6 relative overflow-hidden"
              >
                <motion.div
                  animate={{ opacity: [0.05, 0.1, 0.05] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute inset-0 rounded-2xl"
                  style={{ background: "var(--accent)" }}
                />
                <div className="relative">
                  <p className="text-xs uppercase tracking-widest text-accent font-body font-bold mb-2">
                    Response Time
                  </p>
                  <p className="font-display text-3xl font-black tracking-tight text-foreground">72 Hours</p>
                  <p className="text-sm text-foreground-muted font-body mt-1">
                    Guaranteed first response
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
