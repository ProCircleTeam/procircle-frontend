"use client";

import { useState } from "react";
import Sidebar from "@/modules/Sidebar";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [activeItem, setActiveItem] = useState("");
  return (
    <div className="flex min-h-screen">
      <Sidebar activeItem={activeItem} setActiveItem={setActiveItem} />
      <main className="flex-1 p-8 overflow-y-auto ml-70">{children}</main>
    </div>
  );
}
