"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader, SectionTitle, SectionSubtitle } from "@/components/ui/Section";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

type FormData = {
  name: string;
  organization: string;
  email: string;
  category: string;
  subject: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const categories = [
  { value: "recruitment", label: "Recruitment / Hiring" },
  { value: "business", label: "Business / Project Inquiry" },
  { value: "research", label: "Research Collaboration" },
  { value: "partnership", label: "Partnership" },
  { value: "general", label: "General / Other" },
];

export default function ContactPage() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    organization: "",
    email: "",
    category: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitStatus, setSubmitStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const validateField = (name: keyof FormData, value: string): string | null => {
    switch (name) {
      case "name":
        if (!value.trim()) return "Name is required";
        if (value.trim().length < 2) return "Name must be at least 2 characters";
        break;
      case "email":
        if (!value.trim()) return "Email is required";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Please enter a valid email address";
        break;
      case "category":
        if (!value) return "Please select an enquiry category";
        break;
      case "subject":
        if (!value.trim()) return "Subject is required";
        if (value.trim().length < 5) return "Subject must be at least 5 characters";
        break;
      case "message":
        if (!value.trim()) return "Message is required";
        if (value.trim().length < 20) return "Message must be at least 20 characters";
        break;
    }
    return null;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    const error = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: error || undefined }));
  };

  const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const error = validateField(name as keyof FormData, value);
    setErrors((prev) => ({ ...prev, [name]: error || undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newErrors: FormErrors = {};
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setSubmitStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to submit form");
      }

      setSubmitStatus("success");
      setFormData({ name: "", organization: "", email: "", category: "", subject: "", message: "" });
    } catch {
      setSubmitStatus("error");
      setErrorMessage(`Failed to send message. Please try again or email directly at ${profile.email}`);
    }
  };

  return (
    <>
      <Header />
      <main id="main-content" className="flex-1">
        <Section variant="dark" size="lg" aria-labelledby="contact-heading">
          <Container>
            <SectionHeader align="center" maxWidth="xl">
              <SectionTitle id="contact-heading" size="md" className="text-white">
                Contact Us
              </SectionTitle>
              <SectionSubtitle size="md" tone="onDark">
                Whether you're hiring, have a project in mind, or want to explore research partnerships — we'd love to hear from you.
              </SectionSubtitle>
            </SectionHeader>
          </Container>
        </Section>

        <Section variant="light" size="lg">
          <Container>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 space-y-6">
                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Direct Contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <a
                      href={profile.links.email.href}
                      className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-electric-blue/10 flex items-center justify-center text-electric-blue" aria-hidden="true">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-main-text dark:text-white break-all">{profile.email}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">Email</p>
                      </div>
                    </a>
                    <a
                      href={profile.links.github.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-slate-500/10 flex items-center justify-center text-main-text dark:text-white" aria-hidden="true">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-main-text dark:text-white">{profile.links.github.label}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">GitHub</p>
                      </div>
                    </a>
                    <a
                      href={profile.links.linkedin.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center text-electric-blue" aria-hidden="true">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                        </svg>
                      </div>
                      <div>
                        <p className="font-medium text-main-text dark:text-white break-all">{profile.links.linkedin.label}</p>
                        <p className="text-sm text-slate-600 dark:text-slate-300">LinkedIn</p>
                      </div>
                    </a>
                  </CardContent>
                </Card>

                <Card padding="lg">
                  <CardHeader>
                    <CardTitle className="text-lg">Before You Write</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3 text-sm text-muted-text dark:text-slate-400">
                    <p>To help us respond usefully, include:</p>
                    <ul className="space-y-2">
                      <li>• What you are trying to build or learn</li>
                      <li>• Any relevant timeline or constraints</li>
                      <li>• Whether the work is academic, personal, or commercial</li>
                      <li>• For security testing, written authorisation status</li>
                    </ul>
                    <p className="pt-2 border-t border-slate-border">
                      Please do not send passwords, private keys, or sensitive personal data through this form.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="lg:col-span-2">
                <Card padding="lg">
                  <CardHeader>
                    <CardTitle>Send Us a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    {submitStatus === "success" && (
                      <div className="mb-6 p-4 rounded-lg bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800" role="alert">
                        <div className="flex items-center gap-3">
                          <svg className="w-6 h-6 text-green-600 dark:text-green-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <div>
                            <p className="font-medium text-green-800 dark:text-green-300">Message validated</p>
                            <p className="text-sm text-green-700 dark:text-green-400">
                              The form works, but email delivery is not connected yet. Please email{" "}
                              <a href={profile.links.email.href} className="underline font-medium">{profile.email}</a>{" "}
                              directly for a reply.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {submitStatus === "error" && (
                      <div className="mb-6 p-4 rounded-lg bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800" role="alert">
                        <div className="flex items-center gap-3">
                          <svg className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                          </svg>
                          <div>
                            <p className="font-medium text-red-800 dark:text-red-300">Failed to Send Message</p>
                            <p className="text-sm text-red-700 dark:text-red-400">{errorMessage}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mb-6 p-4 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-900/40 text-sm text-amber-900 dark:text-amber-200">
                      Email delivery for this form is not connected yet. Messages are validated but not sent. For a
                      guaranteed reply, email{" "}
                      <a href={profile.links.email.href} className="underline font-medium">{profile.email}</a>.
                    </div>

                    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-label="Contact form">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div>
                          <label htmlFor="name" className="label">
                            Full Name <span className="text-red-600" aria-hidden="true">*</span>
                          </label>
                          <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`input ${errors.name ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                            aria-invalid={errors.name ? "true" : "false"}
                            aria-describedby={errors.name ? "name-error" : undefined}
                            placeholder="Your full name"
                            required
                            autoComplete="name"
                            disabled={submitStatus === "submitting"}
                          />
                          {errors.name && (
                            <p id="name-error" className="error-message" role="alert">{errors.name}</p>
                          )}
                        </div>

                        <div>
                          <label htmlFor="email" className="label">
                            Email Address <span className="text-red-600" aria-hidden="true">*</span>
                          </label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            className={`input ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                            aria-invalid={errors.email ? "true" : "false"}
                            aria-describedby={errors.email ? "email-error" : undefined}
                            placeholder="you@example.com"
                            required
                            autoComplete="email"
                            disabled={submitStatus === "submitting"}
                          />
                          {errors.email && (
                            <p id="email-error" className="error-message" role="alert">{errors.email}</p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label htmlFor="organization" className="label">
                          Organization (Optional)
                        </label>
                        <input
                          type="text"
                          id="organization"
                          name="organization"
                          value={formData.organization}
                          onChange={handleChange}
                          className="input"
                          placeholder="Company, school, or project (optional)"
                          autoComplete="organization"
                          disabled={submitStatus === "submitting"}
                        />
                      </div>

                      <div>
                        <label htmlFor="category" className="label">
                          Enquiry Category <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <select
                          id="category"
                          name="category"
                          value={formData.category}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`input ${errors.category ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                          aria-invalid={errors.category ? "true" : "false"}
                          aria-describedby={errors.category ? "category-error" : undefined}
                          disabled={submitStatus === "submitting"}
                          required
                        >
                          <option value="">Select an enquiry category</option>
                          {categories.map((cat) => (
                            <option key={cat.value} value={cat.value}>
                              {cat.label}
                            </option>
                          ))}
                        </select>
                        {errors.category && (
                          <p id="category-error" className="error-message" role="alert">{errors.category}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="subject" className="label">
                          Subject <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <input
                          type="text"
                          id="subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`input ${errors.subject ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                          aria-invalid={errors.subject ? "true" : "false"}
                          aria-describedby={errors.subject ? "subject-error" : undefined}
                          placeholder="Brief summary of your inquiry"
                          required
                          disabled={submitStatus === "submitting"}
                        />
                        {errors.subject && (
                          <p id="subject-error" className="error-message" role="alert">{errors.subject}</p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="message" className="label">
                          Message <span className="text-red-600" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          rows={6}
                          className={`input resize-y min-h-[120px] ${errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-500/20" : ""}`}
                          aria-invalid={errors.message ? "true" : "false"}
                          aria-describedby={errors.message ? "message-error" : "message-hint"}
                          placeholder="Describe what you are building, learning, or need help with (at least 20 characters)"
                          required
                          disabled={submitStatus === "submitting"}
                        />
                        {errors.message && (
                          <p id="message-error" className="error-message" role="alert">{errors.message}</p>
                        )}
                        <p id="message-hint" className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                          Minimum 20 characters. Please be specific about your inquiry.
                        </p>
                      </div>

                      <div className="pt-4 border-t border-slate-border">
                        <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
                          By submitting this form, you agree to our <a href="/privacy" className="text-electric-blue hover:underline">Privacy Policy</a>.
                          We collect only the data necessary to respond to your inquiry and never sell your information.
                        </p>
                        <Button type="submit" size="lg" loading={submitStatus === "submitting"} className="w-full sm:w-auto">
                          {submitStatus === "submitting" ? "Sending..." : "Send Message"}
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Container>
        </Section>
      </main>
      <Footer />
    </>
  );
}