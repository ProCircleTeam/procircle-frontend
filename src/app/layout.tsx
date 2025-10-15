import "./globals.css";
import Sidebar from "@/modules/Sidebar";

import { CssBaseline } from '@mui/material';

export const metadata = {
  title: "ProCircle Dashboard",
  description: "The main interface for managing your business goals and events.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-50 text-gray-800">
        <CssBaseline />
        <Sidebar />
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </body>
    </html>
  );
}
