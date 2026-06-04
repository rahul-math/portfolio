"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, Send, Sparkles, CheckCircle2 } from "lucide-react";
import Card from "@/components/UI/Card";
import Button from "@/components/UI/Button";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const contactInfo = [
    {
      Icon: Mail,
      label: "Email",
      value: "rahulmath098@gmail.com",
      href: "mailto:rahulmath098@gmail.com",
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    },
    {
      Icon: MapPin,
      label: "Location",
      value: "Vijayapura, Karnataka, India",
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
  ];

  const socialLinks = [
    { Icon: Github, label: "GitHub", href: "https://github.com/rahul-math", color: "hover:text-blue-400" },
    { Icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/rahul-s-math", color: "hover:text-purple-400" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "";
      console.log("Web3Forms Form Submission - Key Loaded:", accessKey ? "YES" : "NO");
      
      if (!accessKey || accessKey === "YOUR_FREE_KEY_HERE" || accessKey === "") {
        alert("Please configure your Web3Forms access key in your local environment variables.");
        setIsSubmitting(false);
        return;
      }

      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          subject: formData.subject || "Contact Form Submission - Portfolio",
          message: formData.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSuccess(true);
        setFormData({ name: "", email: "", subject: "", message: "" });
        // Reset success notice after 5 seconds
        setTimeout(() => setIsSuccess(false), 5000);
      } else {
        console.error("Web3Forms Submission Error:", result);
        alert(result.message || "Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Network Error:", error);
      alert("An error occurred. Please check your internet connection.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 px-6 md:px-12 relative overflow-hidden z-10 bg-black/10">
      {/* Background spotlights */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-t from-accent-purple/10 to-transparent rounded-full blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-center mb-16 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/5 bg-white/5 text-xs text-accent-blue mb-4"
          >
            <Sparkles size={12} />
            <span>Connect</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold font-display tracking-tight text-white mb-4"
          >
            Let&apos;s Build Together
          </motion.h2>
          <p className="text-text-secondary max-w-xl text-center text-sm md:text-base mb-6">
            Have a project in mind, want to explore collaboration opportunities, or just say hello? Drop a message!
          </p>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "60px" }}
            viewport={{ once: true }}
            className="h-[3px] bg-gradient-to-r from-accent-blue to-accent-purple rounded-full"
          />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Side (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              {contactInfo.map((info, idx) => {
                const IconComp = info.Icon;

                return (
                  <Card key={idx} className="p-5 flex items-center gap-4 bg-surface-dark/10" glowColor="blue">
                    <div className={`p-3 rounded-xl border ${info.color}`}>
                      <IconComp size={20} className="animate-float-slow" />
                    </div>
                    <div>
                      <span className="text-xs text-text-secondary font-medium block mb-0.5">
                        {info.label}
                      </span>
                      {info.href ? (
                        <a
                          href={info.href}
                          className="text-sm font-semibold text-white hover:text-accent-blue transition-colors break-all"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <span className="text-sm font-semibold text-white break-all">
                          {info.value}
                        </span>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>

            {/* Social Accounts Card */}
            <Card className="p-6 bg-surface-dark/10" glowColor="purple">
              <h3 className="text-sm font-bold font-display text-white mb-4">
                Profiles &amp; Networks
              </h3>
              <div className="flex items-center gap-4">
                {socialLinks.map((link, idx) => {
                  const SocialIcon = link.Icon;
                  return (
                    <a
                      key={idx}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className={`flex items-center justify-center w-12 h-12 rounded-xl bg-white/5 border border-white/5 text-text-secondary transition-all ${link.color} hover:bg-white/10 hover:border-white/10 active:scale-95`}
                      title={link.label}
                    >
                      <SocialIcon size={22} />
                    </a>
                  );
                })}
              </div>
            </Card>
          </div>

          {/* Form Side (7 Cols) */}
          <div className="lg:col-span-7">
            <Card className="p-8 h-full bg-surface-dark/10" glowColor="purple">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                      Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-text-secondary/40 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-text-secondary/40 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                    />
                  </div>
                </div>

                {/* Subject */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Collaboration Opportunity"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-text-secondary/40 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all"
                  />
                </div>

                {/* Message */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Hi Rahul, I would love to talk about..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-white placeholder-text-secondary/40 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue transition-all resize-none"
                  />
                </div>

                {/* Feedback Indicator */}
                {isSuccess && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    <span>Thank you! Your message has been sent successfully. I will get back to you shortly.</span>
                  </motion.div>
                )}

                {/* Submit button */}
                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  glow
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send size={16} />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>

        </div>

      </div>
    </section>
  );
}
