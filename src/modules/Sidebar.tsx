/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import React, { useState } from "react";
import {
  Home,
  Target,
  Key,
  Bell,
  Calendar,
  Users,
  Settings,
  LogOut,
} from "lucide-react";
import { useRouter } from "next/navigation";
import axiosInstance from "@/lib/http";
import { toast } from "sonner";
import Image from "next/image";

const Sidebar = ({
  activeItem,
  setActiveItem,
}: {
  activeItem: string;
  setActiveItem: React.Dispatch<string>;
}) => {
  const router = useRouter();
  const [pairing, setPairing] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard Home", icon: Home },
    { id: "goals", label: "Goals Management", icon: Target },
    { id: "roles", label: "Roles and Permission", icon: Key },
    { id: "notifications", label: "Push Notifications", icon: Bell },
    { id: "events", label: "Events", icon: Calendar },
    { id: "pairing", label: "Pairing", icon: Users },
    { id: "logout", label: "Log Out", icon: LogOut },
  ];

  return (
    <div className="w-80 fixed top-0 bottom-0 left-0 bg-[#2B5F7F] h-screen flex flex-col text-white">
      {/* Logo Header */}
      <div className="p-6 border-b border-[#3a7093]">
        <div className="flex items-center gap-3">
          <Image src="/logo.png" width={89} height={67} alt="logo" />
          <h1 className="text-2xl font-bold">ProCircle</h1>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 py-4">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeItem === item.id;
          return (
            <button
              key={item.id}
              onClick={async () => {
                if (item.id === "logout") {
                  localStorage.clear();
                  const response = await fetch("/api/auth/logout", {
                    method: "POST",
                  });
                  if (response.ok) {
                    router.replace("/login");
                  }
                  return;
                } else if (item.id === "pairing") {
                  if (pairing) {
                    toast.info("Pairing already in Progress");
                    return;
                  }
                  const id = crypto.randomUUID();
                  const loadingToast = toast.loading("Pairing Goals...", {
                    id,
                  });
                  try {
                    setPairing(true);
                    await axiosInstance.get("/goal/pair/user");
                    toast.success(
                      "Goals for the week were successfully paired 🎉🎉🎉",
                      {
                        id: loadingToast,
                      }
                    );
                    setPairing(false);
                  } catch (err: any) {
                    const errorMessage =
                      err?.response?.data?.message ||
                      "An error occurred during pairing!";
                    toast.error(errorMessage, {
                      id: loadingToast,
                    });
                    setPairing(false);
                  }
                }
                setActiveItem(item.id);
              }}
              className={`w-full cursor-pointer flex items-center gap-4 px-6 py-4 transition-colors ${
                isActive
                  ? "bg-[#1e4a63] border-l-4 border-[#FDB71A]"
                  : "hover:bg-[#3a7093]"
              }`}
            >
              <Icon
                className={`w-6 h-6 ${
                  isActive ? "text-[#7cb4d8]" : "text-[#7cb4d8]"
                }`}
              />
              <span className="text-base font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Settings at Bottom */}
      <button
        onClick={() => setActiveItem("settings")}
        className={`flex items-center gap-4 px-6 py-4 transition-colors ${
          activeItem === "settings"
            ? "bg-[#1e4a63] border-l-4 border-[#FDB71A]"
            : "hover:bg-[#3a7093]"
        }`}
      >
        <Settings className="w-6 h-6 text-[#7cb4d8]" />
        <span className="text-base font-medium">Settings</span>
      </button>
    </div>
  );
};

export default Sidebar;
