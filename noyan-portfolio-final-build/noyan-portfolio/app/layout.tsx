import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 title: "Mohammad Noyan Chowdhury | AI Automation Specialist",
 description: "AI automation, AI agents, n8n workflows, CRM automation and API integrations."
};
export default function RootLayout({children}:{children:React.ReactNode}) {
 return <html lang="en"><body>{children}</body></html>;
}
