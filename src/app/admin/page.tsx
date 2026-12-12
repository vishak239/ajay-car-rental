"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, KeyRound, Lock } from "lucide-react";
import { ADMIN_PIN, ADMIN_SESSION_KEY } from "@/lib/cars";
import AdminDashboard from "@/components/admin/AdminDashboard";

const LOCKOUT_KEY = "ajay.admin.lockout";
const MAX_ATTEMPTS = 5;
const LOCK_MS = 2 * 60 * 1000;

interface LockoutState {
  attempts: number;
  until: number;
}

function readLockout(): LockoutState {
  try {
    const raw = window.localStorage.getItem(LOCKOUT_KEY);
    if (!raw) return { attempts: 0, until: 0 };
    const parsed = JSON.parse(raw) as Partial<LockoutState>;
    const attempts = Number(parsed.attempts);
    const until = Number(parsed.until);
    return {
      attempts:
        Number.isFinite(attempts) && attempts > 0 && attempts < MAX_ATTEMPTS
          ? Math.floor(attempts)
          : 0,
      until: Number.isFinite(until) && until > Date.now() ? until : 0,
    };
  } catch {
    return { attempts: 0, until: 0 };
  }
}

function writeLockout(state: LockoutState) {
  try {
    window.localStorage.setItem(LOCKOUT_KEY, JSON.stringify(state));
  } catch {
    /* storage blocked */
  }
}

function clearLockout() {
  try {
    window.localStorage.removeItem(LOCKOUT_KEY);
  } catch {
    /* storage blocked */
  }
}

export default function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [pin, setPin] = useState("");
  const [pinError, setPinError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [lockUntil, setLockUntil] = useState(0);
  const [now, setNow] = useState(0);
  const pinRef = useRef<HTMLInputElement>(null);

  const locked = lockUntil > now;
  const secondsLeft = locked ? Math.ceil((lockUntil - now) / 1000) : 0;

  useEffect(() => {
    if (sessionStorage.getItem(ADMIN_SESSION_KEY) === "1") setUnlocked(true);
    const stored = readLockout();
    setAttempts(stored.attempts);
    setLockUntil(stored.until);
    setNow(Date.now());
  }, []);

  useEffect(() => {
    if (!locked) return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [locked]);

  useEffect(() => {
    if (lockUntil && lockUntil <= now) {
      clearLockout();
      setLockUntil(0);
      setAttempts(0);
      setPinError("");
    }
  }, [lockUntil, now]);

  useEffect(() => {
    if (!unlocked && !locked) pinRef.current?.focus();
  }, [unlocked, locked]);

  const submitPin = (event: React.FormEvent) => {
    event.preventDefault();
    if (locked) return;

    if (pin === ADMIN_PIN) {
      sessionStorage.setItem(ADMIN_SESSION_KEY, "1");
      clearLockout();
      setUnlocked(true);
      setAttempts(0);
      setLockUntil(0);
      setPin("");
      setPinError("");
      return;
    }

    const nextAttempts = attempts + 1;
    setPin("");
    if (nextAttempts >= MAX_ATTEMPTS) {
      const until = Date.now() + LOCK_MS;
      setAttempts(0);
      setLockUntil(until);
      setNow(Date.now());
      writeLockout({ attempts: 0, until });
      setPinError("Too many incorrect attempts. Access is temporarily locked.");
      return;
    }

    setAttempts(nextAttempts);
    writeLockout({ attempts: nextAttempts, until: 0 });
    setPinError(
      `Incorrect PIN. ${MAX_ATTEMPTS - nextAttempts} attempt${
        MAX_ATTEMPTS - nextAttempts === 1 ? "" : "s"
      } left before lockout.`
    );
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
              disabled={locked}
              aria-invalid={Boolean(pinError)}
              className="field text-center font-display text-2xl tracking-[0.6em] disabled:opacity-40"
            />
            {pinError && (
              <p className="mt-2 text-[11px] text-red-400" role="alert">
                {pinError}
              </p>
            )}
            {locked && (
              <p className="mt-2 text-[11px] text-amber-400" role="status">
                Locked · retry in {Math.floor(secondsLeft / 60)}:
                {String(secondsLeft % 60).padStart(2, "0")}
              </p>
            )}
            <button
              type="submit"
              disabled={locked}
              className="btn-gold mt-5 w-full disabled:opacity-40"
            >
              Unlock dashboard
            </button>
          </form>
        </motion.div>
      </main>
    );
  }

  return <AdminDashboard onLock={lock} />;
}
