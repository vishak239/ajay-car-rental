"use client";

import { Download, Share, X } from "lucide-react";
import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

let deferredPrompt: BeforeInstallPromptEvent | null = null;
const subscribers = new Set<(available: boolean) => void>();

function publish() {
  subscribers.forEach((notify) => notify(deferredPrompt !== null));
}

function setPrompt(event: BeforeInstallPromptEvent | null) {
  deferredPrompt = event;
  publish();
}

// Capture the event at module scope: Chrome fires it once, and it can arrive
// before the button below mounts, so a useEffect listener would miss it.
if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    setPrompt(event as BeforeInstallPromptEvent);
  });
  window.addEventListener("appinstalled", () => setPrompt(null));
}

function subscribeInstallPrompt(notify: (available: boolean) => void) {
  subscribers.add(notify);
  notify(deferredPrompt !== null);
  return () => {
    subscribers.delete(notify);
  };
}

function isIosDevice() {
  const ua = navigator.userAgent;
  return (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
  );
}

export default function AdminPwa() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    const register = () => {
      navigator.serviceWorker.register("/sw.js", { scope: "/admin" }).catch(() => {});
    };
    if (document.readyState === "complete") register();
    else window.addEventListener("load", register, { once: true });
  }, []);

  return null;
}

export function InstallAdminAppButton() {
  const [installable, setInstallable] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tip, setTip] = useState<"ios" | "generic" | null>(null);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone === true;
    setVisible(!standalone);
    return subscribeInstallPrompt(setInstallable);
  }, []);

  useEffect(() => {
    if (!tip) return;
    const timer = setTimeout(() => setTip(null), 9000);
    return () => clearTimeout(timer);
  }, [tip]);

  const handleInstall = async () => {
    if (deferredPrompt) {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice.catch(() => null);
      if (choice?.outcome === "accepted") setPrompt(null);
      return;
    }
    setTip(isIosDevice() ? "ios" : "generic");
  };

  if (!visible) return null;

  return (
    <>
      <button
        type="button"
        onClick={handleInstall}
        className="btn-ghost !px-4 !py-2.5 !text-[10px]"
        aria-label="Install Admin App"
        title="Install Admin App"
      >
        <Download size={13} />
        <span className="hidden sm:inline">Install Admin App</span>
      </button>

      {tip && (
        <div
          role="status"
          className="fixed inset-x-4 bottom-5 z-50 mx-auto flex max-w-sm items-start gap-3 rounded-2xl border border-gold/30 bg-carbon/95 p-4 text-xs leading-relaxed text-white/80 shadow-card backdrop-blur"
        >
          <Share size={15} className="mt-0.5 shrink-0 text-gold" />
          <p className="flex-1">
            {tip === "ios" ? (
              <>
                Install on this device: tap <strong className="text-white">Share</strong> →{" "}
                <strong className="text-white">Add to Home Screen</strong>.
              </>
            ) : (
              <>
                Open your browser menu and choose{" "}
                <strong className="text-white">Install app</strong> or{" "}
                <strong className="text-white">Add to Home Screen</strong>.
              </>
            )}
          </p>
          <button
            type="button"
            onClick={() => setTip(null)}
            className="text-white/40 transition hover:text-white"
            aria-label="Dismiss install tip"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </>
  );
}
