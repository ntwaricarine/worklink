import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Worklin — Work anytime. Earn every hour.", description: "Find flexible work, hire reliable people and get paid for every hour you work." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
