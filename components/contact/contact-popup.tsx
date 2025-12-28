"use client";

import { useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactPopup({ isOpen, onClose }: Props) {
  const [form, setForm] = useState({ firstName: "", lastName: "", phoneNumber: "", description: "" });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    console.log("Submitted:", form);
    setForm({ firstName: "", lastName: "", phoneNumber: "", description: "" });
    setLoading(false);
    onClose();
  };

  const inputStyle = "w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 focus:outline-none focus:border-white/50";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-[90%] max-w-[500px] rounded-2xl p-6 sm:p-8" style={{ background: "linear-gradient(180deg, #110B3B 0%, #39208F 100%)" }}>
        <button onClick={onClose} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" /></svg>
        </button>

        <h2 className="text-white text-[24px] sm:text-[32px] mb-2" style={{ fontFamily: "Poppins" }}>Contact Us</h2>
        <p className="text-white/70 text-sm mb-6" style={{ fontFamily: "Inter" }}>Fill out the form below and we'll get back to you soon.</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-white/80 text-sm mb-1.5">First Name</label>
              <input type="text" required placeholder="John" className={inputStyle} value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
            </div>
            <div>
              <label className="block text-white/80 text-sm mb-1.5">Last Name</label>
              <input type="text" required placeholder="Doe" className={inputStyle} value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
            </div>
          </div>

          <div>
            <label className="block text-white/80 text-sm mb-1.5">Phone Number</label>
            <input type="tel" required placeholder="+1 (555) 000-0000" className={inputStyle} value={form.phoneNumber} onChange={(e) => setForm({ ...form, phoneNumber: e.target.value })} />
          </div>

          <div>
            <label className="block text-white/80 text-sm mb-1.5">Description</label>
            <textarea required rows={4} placeholder="Tell us about your project..." className={`${inputStyle} resize-none`} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>

          <button type="submit" disabled={loading} className="w-full py-3.5 rounded-lg bg-white text-[#6450F0] font-medium hover:bg-white/90 disabled:opacity-70">
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
}
