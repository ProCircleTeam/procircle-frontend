"use client";
import React, { useState } from 'react';
import { Home, Target, Key, Bell, Calendar, Users, Settings } from 'lucide-react';

const Sidebar = ({ activeItem, setActiveItem }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard Home', icon: Home },
    { id: 'goals', label: 'Goals Management', icon: Target },
    { id: 'roles', label: 'Roles and Permission', icon: Key },
    { id: 'notifications', label: 'Push Notifications', icon: Bell },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'pairing', label: 'Pairing', icon: Users },
  ];

  return (
    <div className="w-80 bg-[#2B5F7F] h-screen flex flex-col text-white">
      {/* Logo Header */}
      <div className="p-6 border-b border-[#3a7093]">
        <div className="flex items-center gap-3">
          <svg className="w-10 h-10" viewBox="0 0 40 40" fill="none">
            <path d="M10 30L15 10L20 20L25 15L30 25" stroke="#FDB71A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="30" cy="25" r="2" fill="#FDB71A"/>
          </svg>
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
              onClick={() => setActiveItem(item.id)}
              className={`w-full flex items-center gap-4 px-6 py-4 transition-colors ${
                isActive 
                  ? 'bg-[#1e4a63] border-l-4 border-[#FDB71A]' 
                  : 'hover:bg-[#3a7093]'
              }`}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'text-[#7cb4d8]' : 'text-[#7cb4d8]'}`} />
              <span className="text-base font-medium">{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* Settings at Bottom */}
      <button
        onClick={() => setActiveItem('settings')}
        className={`flex items-center gap-4 px-6 py-4 border-t border-[#3a7093] transition-colors ${
          activeItem === 'settings' 
            ? 'bg-[#1e4a63] border-l-4 border-[#FDB71A]' 
            : 'hover:bg-[#3a7093]'
        }`}
      >
        <Settings className="w-6 h-6 text-[#7cb4d8]" />
        <span className="text-base font-medium">Settings</span>
      </button>
    </div>
  );
};

export default Sidebar 