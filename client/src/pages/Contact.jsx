import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send, CheckCircle2 } from "lucide-react";
import axios from "axios";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: "easeOut" },
  }),
};

const visaTypes = [
  "Student",
  "Work",
  "Tourist",
  "Business",
  "PR",
  "Family",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    visaType: "Other",
    message: "",
  });
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    try {
      await axios.post("http://localhost:5000/api/contact", form);
      setStatus("success");
      setForm({
        name: "",
        email: "",
        phone: "",
        visaType: "Other",
        message: "",
      });
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err.response?.data?.message ||
          "Something went wrong. Please try again.",
      );
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero */}
      <section className="pt-40 pb-16 bg-white relative overflow-hidden">
        <div
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1/2 h-full opacity-5"
          style={{
            background:
              "radial-gradient(ellipse at left, var(--accent), transparent 70%)",
          }}
        />
        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex items-center justify-center gap-3 mb-6"
          >
            <span className="section-divider" />
            <span className="text-[var(--primary)] text-xs uppercase tracking-widest font-body">
              Get In Touch
            </span>
            <span className="section-divider" />
          </motion.div>
          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
            className="font-display text-6xl md:text-7xl font-bold leading-tight mb-6"
          >
            Let's Talk About
            <br />
            <span className="text-[var(--accent)]">Your Future.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={2}
            className="font-body text-lg text-gray-500 max-w-xl mx-auto"
          >
            Book a free consultation or send us your query. A senior advisor
            will respond within 72 hours.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="lg:col-span-3"
            >
              {status === "success" ? (
                <div className="border border-gray-200 bg-gray-50 p-12 text-center h-full flex flex-col items-center justify-center gap-6">
                  <CheckCircle2 className="w-16 h-16 text-[var(--primary)]" />
                  <h3 className="font-display text-3xl font-bold">
                    Inquiry Received!
                  </h3>
                  <p className="font-body text-gray-500 max-w-sm">
                    Thank you for reaching out. A senior advisor will contact
                    you within 72 hours.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-4 px-6 py-3 border border-gray-200 text-[var(--primary)] text-sm uppercase tracking-widest font-body hover:bg-[var(--primary)] hover:text-white transition-all duration-300"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs uppercase tracking-widest text-gray-400 font-body mb-2 block">
                        Full Name *
                      </label>
                      <input
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="John Doe"
                        className="form-input w-full px-4 py-3 text-sm font-body rounded-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-widest text-gray-400 font-body mb-2 block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="john@company.com"
                        className="form-input w-full px-4 py-3 text-sm font-body rounded-none"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs uppercase tracking-widest text-gray-400 font-body mb-2 block">
                        Phone Number
                      </label>
                      <input
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+1 234 567 8900"
                        className="form-input w-full px-4 py-3 text-sm font-body rounded-none"
                      />
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-widest text-gray-400 font-body mb-2 block">
                        Visa Type
                      </label>
                      <select
                        name="visaType"
                        value={form.visaType}
                        onChange={handleChange}
                        className="form-input w-full px-4 py-3 text-sm font-body rounded-none"
                        style={{ backgroundColor: "rgba(255,255,255,0.04)" }}
                      >
                        {visaTypes.map((v) => (
                          <option
                            key={v}
                            value={v}
                            style={{ background: "#ffffff", color: "#111827" }}
                          >
                            {v}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-gray-400 font-body mb-2 block">
                      Message *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      placeholder="Tell us about your situation, destination country, and timeline..."
                      className="form-input w-full px-4 py-3 text-sm font-body rounded-none resize-none"
                    />
                  </div>

                  {status === "error" && (
                    <p className="text-red-400 text-sm font-body">{errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-[var(--primary)] text-white font-body font-semibold uppercase tracking-widest text-sm hover:bg-opacity-90 transition-all duration-300 disabled:opacity-50 group"
                  >
                    {status === "loading" ? "Sending..." : "Submit Inquiry"}
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </form>
              )}
            </motion.div>

            {/* Info */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              className="lg:col-span-2 space-y-6"
            >
              <div>
                <h3 className="font-display text-2xl font-bold mb-6">
                  Contact Details
                </h3>
              </div>

              {[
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
              ].map((item, i) => (
                <div
                  key={i}
                  className="border border-gray-200 p-6 bg-gray-50"
                >
                  <div className="flex items-start gap-4">
                    <item.icon className="w-5 h-5 text-[var(--primary)] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm text-gray-500 font-body whitespace-pre-line">
                        {item.value}
                      </p>
                    </div>
                  </div>
                </div>
              ))}

              <div className="border border-gray-200 p-6 bg-gray-50">
                <div className="flex items-center gap-4 mb-4">
                  <Phone className="w-5 h-5 text-[var(--primary)]" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-1">
                      Phone
                    </p>
                    <p className="text-sm text-gray-500 font-body">
                      +971 4 000 0000
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-[var(--primary)]" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-1">
                      Email
                    </p>
                    <p className="text-sm text-gray-500 font-body">
                      hello@vizaelite.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 p-6 bg-gradient-to-br from-[var(--accent)]/5 to-transparent">
                <p className="text-xs uppercase tracking-widest text-[var(--primary)] font-body mb-2">
                  Response Time
                </p>
                <p className="font-display text-3xl font-bold">72 Hours</p>
                <p className="text-sm text-gray-400 font-body mt-1">
                  Guaranteed first response
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
