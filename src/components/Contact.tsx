"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import { Send } from "lucide-react";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { ref: titleRef, visible: titleVisible } =
    useReveal<HTMLDivElement>(0.12);
  const { ref: formRef, visible: formVisible } =
    useReveal<HTMLDivElement>(0.12);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
    (e.target as HTMLFormElement).reset();
  }

  return (
    <section id="contact" className="bg-white py-24 px-5">
      <div className="max-w-[900px] mx-auto">
        <div
          ref={titleRef}
          className={`text-center transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Contact Us
          </h2>
          <p className="text-muted-foreground mb-9">
            Want to work with us? Send us a message!
          </p>
        </div>
        <div
          ref={formRef}
          className={`max-w-[520px] mx-auto transition-all duration-700 delay-100 ${
            formVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Card className="border shadow-sm">
            <CardContent className="p-6">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
                    <Send className="w-6 h-6 text-green-600" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    Message sent!
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    Thank you for reaching out.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                  <Input
                    type="text"
                    placeholder="Your Name"
                    required
                    className="bg-muted border-border focus-visible:ring-[#3b5bdb]"
                  />
                  <Input
                    type="email"
                    placeholder="Email"
                    required
                    className="bg-muted border-border focus-visible:ring-[#3b5bdb]"
                  />
                  <Textarea
                    placeholder="Message"
                    required
                    className="bg-muted border-border focus-visible:ring-[#3b5bdb] min-h-[120px] resize-y"
                  />
                  <Button
                    type="submit"
                    className="bg-[#3b5bdb] hover:bg-[#2f4ac0] text-white w-full rounded-lg"
                  >
                    <Send className="mr-2 w-4 h-4" /> Send Message
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
