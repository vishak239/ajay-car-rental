import type { Metadata, Viewport } from "next";
import AdminPwa from "@/components/admin/AdminPwa";

export const metadata: Metadata = {
  title: "Admin · Ajay Car Rental",
  description: "Manage the Ajay Car Rental fleet and WhatsApp booking number.",
  robots: { index: false, follow: false },
  manifest: "/admin-manifest.json",
  icons: {
    icon: [
      { url: "/icons/admin-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/admin-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/admin-180.png", sizes: "180x180", type: "image/png" }],
  },
  appleWebApp: {
    capable: true,
    title: "Ajay Admin",
    statusBarStyle: "black-translucent",
  },
  // Next emits the modern mobile-web-app-capable meta; iOS still requires the
  // legacy apple-prefixed variant to launch from the home screen without chrome.
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  themeColor: "#070709",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <AdminPwa />
    </>
  );
}
