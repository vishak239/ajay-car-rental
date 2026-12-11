import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin · Ajay Car Rental",
  description: "Manage the Ajay Car Rental fleet and WhatsApp booking number.",
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return children;
}
