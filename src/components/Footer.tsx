"use client";

import { Separator } from "@/components/ui/separator";

export default function Footer() {
  return (
    <footer className="text-center py-6 text-sm text-muted-foreground" style={{ background: "#f4f6fb" }}>
      <Separator className="mb-6" />
      <p>&copy; 2025 Team Portfolio — NR Group | Cebu State University</p>
    </footer>
  );
}
