"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, KeyRound, Lock } from "lucide-react";
import { ADMIN_PIN, ADMIN_SESSION_KEY } from "@/lib/cars";
import AdminDashboard from "@/components/admin/AdminDashboard";

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const pinRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") setUnlocked(true);
  }, []);

  useEffect(() => {
    if (!unlocked) pinRef.current?.focus();
  }, [unlocked]);

  const submitPin = (event: React.FormEvent) => {
    event.preventDefault();
    if (pin === ADMIN_PIN) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      setUnlocked(true);
      setPin("");
      setPinError("");
    } else {
      setPinError("Incorrect PIN. Try again.");
      setPin("");
    }
  };

  const lock = () => {
    sessionStorage.removeItem(ADMIN_SESSION_KEY);
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-obsidian px-5">
        <div className="pointer-events-none absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-gold/[0.07] blur-[120px]" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-sm rounded-3xl border border-white/10 bg-carbon p-8 shadow-card"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-white/40 transition hover:text-gold"
          >
            <ArrowLeft size={12} /> Back to site
          </Link>
          <div className="mt-8 grid h-14 w-14 place-items-center rounded-2xl border border-gold/30 bg-gold/10">
            <Lock size={22} className="text-gold" />
          </div>
          <h1 className="mt-5 font-display text-3xl uppercase text-white">Admin access</h1>
          <p className="mt-2 text-sm text-smoke">
            Enter the 4-digit PIN to manage the fleet and booking number.
          </p>

          <form onSubmit={submitPin} className="mt-7">
            <label className="label-xs" htmlFor="admin-pin">
              <KeyRound size={11} className="mr-1 inline text-gold" /> PIN
            </label>
            <input
              id="admin-pin"
              ref={pinRef}
              value={pin}
              onChange={(event) => {
                setPin(event.target.value.replace(/\D/g, "").slice(0, 4));
                setPinError("");
              }}
              inputMode="numeric"
              autoComplete="off"
              placeholder="••••"
              className="field text-center font-display text-2xl tracking-[0.6em]"
            />
            {pinError && <p className="mt-2 text-[11px] text-red-400">{pinError}</p>}
            <button type="submit" className="btn-gold mt-5 w-full">
              Unlock dashboard
            </button>
          </form>
          <p className="mt-5 text-center text-[10px] uppercase tracking-[0.18em] text-white/25">
            Default PIN · 1234
          </p>
        </motion.div>
      </main>
    );
  }

  return <AdminDashboard onLock={lock} />;
}
