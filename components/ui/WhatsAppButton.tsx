"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

// Jisan supplied this number specifically to publish for client contact
// (footer-credit lead generation, 2026-12-12).
const WHATSAPP_NUMBER = "8801714233535";

const MESSAGES: Record<string, string> = {
  "take-n-bake":
    "আসসালামু আলাইকুম, Take N' Bake-এর ওয়েবসাইটটা দেখে যোগাযোগ করছি। আমার ব্যবসার জন্যও এরকম ওয়েবসাইট বানাতে চাই।",
  "london-moto":
    "আসসালামু আলাইকুম, London Moto-এর ওয়েবসাইটটা দেখে যোগাযোগ করছি। আমার ব্যবসার জন্যও এরকম ওয়েবসাইট বানাতে চাই।",
};

const GENERIC_MESSAGE =
  "আসসালামু আলাইকুম, আপনার portfolio দেখে যোগাযোগ করছি। আমার ব্যবসার জন্য ওয়েবসাইট বানাতে চাই।";

function whatsappHref(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function WhatsAppButton() {
  // Server-rendered with the generic message so the link works even
  // before hydration; on mount, a ?ref= from a client-site footer
  // credit swaps in a message naming that site.
  const [href, setHref] = useState(() => whatsappHref(GENERIC_MESSAGE));

  useEffect(() => {
    const ref = new URLSearchParams(window.location.search).get("ref");
    if (ref && Object.hasOwn(MESSAGES, ref)) {
      setHref(whatsappHref(MESSAGES[ref]));
    }
  }, []);

  return (
    <Button
      href={href}
      external
      className="bg-[#0e7a3d] text-white hover:bg-[#0a6130]"
    >
      <MessageCircle size={16} aria-hidden />
      WhatsApp-এ মেসেজ করুন
    </Button>
  );
}
