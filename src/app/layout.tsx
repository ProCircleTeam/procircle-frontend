import "./globals.css";
import { ToastProvider } from '@/components/toast-provider';


export const metadata = {
  title: "ProCircle Dashboard",
  description: "The main interface for managing your business goals and events.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen bg-gray-50 text-gray-800">
        <ToastProvider />
        <main className="flex-1 p-8 overflow-y-auto">{children}</main>
      </body>
    </html>
  );
}
