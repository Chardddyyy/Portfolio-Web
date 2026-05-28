"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import { Send, Check, Loader2 } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { ref: titleRef, visible: titleVisible } = useReveal<HTMLDivElement>(0.12);
  const { ref: formRef, visible: formVisible } = useReveal<HTMLDivElement>(0.12);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const form = e.currentTarget;
    const data = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "81f20be0-6ed3-49c0-8a85-6fe77f276359",
          ...data,
        }),
      });

      const json = await res.json();
      if (json.success === true) {
        setSubmitted(true);
        form.reset();
        setTimeout(() => setSubmitted(false), 4000);
      } else {
        setError(json.message || "Something went wrong. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="contact" className="bg-white py-32 px-5">
      <div className="max-w-[900px] mx-auto">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-1000 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/5 text-xs font-medium text-black/40 mb-6 tracking-wide uppercase">
            Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4 tracking-tight">
            Let&apos;s work together
          </h2>
          <p className="text-muted-foreground max-w-[400px] mx-auto mb-16">
            Have a project in mind? We would love to hear about it.
          </p>
        </div>
        <div
          ref={formRef}
          className={`max-w-[480px] mx-auto transition-all duration-1000 delay-200 ${
            formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="rounded-2xl border border-border/50 p-8 sm:p-10">
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-5 h-5 text-emerald-600" />
                </div>
                <h3 className="text-base font-semibold mb-1">Message sent!</h3>
                <p className="text-muted-foreground text-sm">
                  We will get back to you soon.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Name</label>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    className="bg-transparent border-border/60 focus-visible:ring-black/10 rounded-xl h-11"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Email</label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    required
                    className="bg-transparent border-border/60 focus-visible:ring-black/10 rounded-xl h-11"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted-foreground mb-1.5 block">Message</label>
                  <Textarea
                    name="message"
                    placeholder="Tell us about your project..."
                    required
                    className="bg-transparent border-border/60 focus-visible:ring-black/10 rounded-xl min-h-[120px] resize-y"
                  />
                </div>
                {error && (
                  <p className="text-sm text-red-500 text-center">{error}</p>
                )}
                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-black hover:bg-black/80 text-white w-full rounded-xl h-11 mt-2 transition-all hover:scale-[1.02] disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="mr-2 w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="mr-2 w-4 h-4" />
                  )}
                  {loading ? "Sending..." : "Send Message"}
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
