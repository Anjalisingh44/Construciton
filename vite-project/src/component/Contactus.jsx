import React, { useState } from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaTiktok,
} from "react-icons/fa";
import { LoaderCircle, Send } from "lucide-react";
import api from "../utils/api";

const Contactus = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: ""
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ type: "", msg: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", msg: "" });

    try {
      const payload = {
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        email: formData.email,
        phone: formData.phone,
        message: formData.message
      };

      await api.post("/messages", payload);
      setStatus({ type: "success", msg: "Message sent successfully! We will contact you soon." });
      setFormData({ firstName: "", lastName: "", email: "", phone: "", message: "" });
    } catch (err) {
      console.error(err);
      setStatus({ type: "error", msg: "Failed to send message. Please try again later." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="overflow-hidden bg-[#f4f6f5]">
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <div className="mb-8">
              <p className="mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-700">
                <span className="h-px w-8 bg-cyan-700" />
                Start a conversation
              </p>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
                Let&apos;s plan your
                <span className="block text-cyan-700">next project.</span>
              </h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-slate-600">
                Tell us what you are looking to build. Our team can help you take the next step, from early design questions to project delivery.
              </p>
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              <div className="flex gap-4 py-4">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-cyan-700" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Visit our office</h3>
                  <p className="mt-1 text-sm font-medium text-slate-900">Balkumari, Kathmandu, Nepal</p>
                </div>
              </div>
              <div className="flex gap-4 py-4">
                <FaPhoneAlt className="mt-1 shrink-0 text-cyan-700" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Call our team</h3>
                  <p className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium text-slate-900">
                    <a href="tel:+9779709848068" className="hover:text-cyan-700">+977 9709848068</a>
                    <a href="tel:+9779861281739" className="hover:text-cyan-700">+977 9861281739</a>
                  </p>
                </div>
              </div>
              <div className="flex gap-4 py-4">
                <FaEnvelope className="mt-1 shrink-0 text-cyan-700" aria-hidden="true" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Email</h3>
                  <a href="mailto:homebizzeng@gmail.com" className="mt-1 inline-block text-sm font-medium text-slate-900 hover:text-cyan-700">
                    homebizzeng@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7">
              <div className="mb-3 flex items-center justify-between gap-4">
                <h3 className="text-sm font-semibold text-slate-900">Find our office</h3>
                <a
                  href="https://maps.google.com/?q=27.672000,85.344944"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-cyan-700 hover:underline"
                >
                  Open in Maps →
                </a>
              </div>
              <div className="h-52 overflow-hidden border border-slate-200 bg-slate-200 md:h-60">
                <iframe
                  title="Homebizz Engineering office map"
                  src="https://www.google.com/maps?q=27.672000,85.344944&hl=en&z=15&output=embed"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-4 flex items-center gap-5 text-slate-500">
                {[
                  { label: "Instagram", icon: <FaInstagram />, href: "https://www.instagram.com/homebizzengineering?igsh=ZTlhNnlzcnkyeDV2" },
                  { label: "Facebook", icon: <FaFacebookF />, href: "https://www.facebook.com/share/19i8F9CGmT/" },
                  { label: "WhatsApp", icon: <FaWhatsapp />, href: "https://wa.me/9709848068" },
                  { label: "TikTok", icon: <FaTiktok />, href: "https://www.tiktok.com/@homebizz_engineering?_t=ZS-8yhN4oCS9ie&_r=1" }
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-cyan-700"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            aria-busy={loading}
            className="h-fit border border-slate-200 bg-white p-5 shadow-[0_18px_55px_-32px_rgba(15,23,42,0.35)] md:p-8 lg:p-10"
          >
            <div className="mb-7 flex flex-col gap-3 border-b border-slate-100 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="mb-3 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-cyan-700">
                  <span className="h-2 w-2 bg-cyan-600" />
                  Project inquiry
                </p>
                <h3 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">Let&apos;s talk about your project</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">Tell us a little about what you need. Our team will help with the next step.</p>
              </div>
              <span className="shrink-0 text-xs font-medium text-slate-400">All fields required</span>
            </div>

            <div className="grid grid-cols-1 gap-x-5 gap-y-5 md:grid-cols-2">
              <div>
                <label htmlFor="contact-first-name" className="mb-2 block text-sm font-medium text-slate-800">First name</label>
                <input
                  id="contact-first-name"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  autoComplete="given-name"
                  required
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-700 focus:bg-white focus:ring-4 focus:ring-cyan-700/10"
                />
              </div>
              <div>
                <label htmlFor="contact-last-name" className="mb-2 block text-sm font-medium text-slate-800">Last name</label>
                <input
                  id="contact-last-name"
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  autoComplete="family-name"
                  required
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-700 focus:bg-white focus:ring-4 focus:ring-cyan-700/10"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-slate-800">Email address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  required
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-700 focus:bg-white focus:ring-4 focus:ring-cyan-700/10"
                />
              </div>
              <div>
                <label htmlFor="contact-phone" className="mb-2 block text-sm font-medium text-slate-800">Phone number</label>
                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  required
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-700 focus:bg-white focus:ring-4 focus:ring-cyan-700/10"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-slate-800">How can we help?</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="What are you planning to build, renovate, or improve? Include the location and any details that may help."
                  required
                  rows="5"
                  className="min-h-36 w-full resize-y rounded-sm border border-slate-200 bg-slate-50/70 px-4 py-3.5 text-sm leading-6 text-slate-900 outline-none transition-colors placeholder:text-slate-400 hover:border-slate-300 focus:border-cyan-700 focus:bg-white focus:ring-4 focus:ring-cyan-700/10"
                />
              </div>
            </div>

            {status.msg && (
              <div role="status" aria-live="polite" className={`mt-5 border-l-2 px-4 py-3 text-sm ${status.type === 'success' ? 'border-green-600 bg-green-50 text-green-800' : 'border-red-600 bg-red-50 text-red-800'}`}>
                {status.msg}
              </div>
            )}
            <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs leading-5 text-slate-500">Your information will only be used to respond to this inquiry.</p>
              <button
                type="submit"
                disabled={loading}
                className="btn-cyan-elegant min-h-12 w-full !rounded-sm !px-7 !py-3 text-sm font-semibold shadow-sm disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {loading ? "Sending..." : "Send inquiry"}
                {loading ? (
                  <LoaderCircle className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contactus;
