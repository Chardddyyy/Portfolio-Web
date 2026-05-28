"use client";

import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="text-center py-10 text-sm text-white/30" style={{ background: "#0a0a0f" }}>
      <Separator className="mb-6" />
      <p>&copy; 2026 | Cavite State University - Naic</p>
    </footer>
  );
}
