// Sidebar.jsx
"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Ticket,
  Users,
  BarChart3,
  Bot,
  Settings,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", id: "dashboard" },
  { icon: Ticket, label: "Tickets", id: "tickets" },
  { icon: Users, label: "Users", id: "users" },
  { icon: BarChart3, label: "Reports / Analysis", id: "reports" },
  { icon: Bot, label: "AI Agent", id: "ai-agent" },
  { icon: Settings, label: "Settings", id: "settings" },
];

export default function Sidebar({ open, setOpen, setActivePage }) {
  const [activeItem, setActiveItem] = useState("dashboard");

  const handleClick = (itemId) => {
    setActiveItem(itemId);
    setActivePage(itemId);
  };

  return (
    <>
      <aside
        className={cn(
          "hidden md:flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
          open ? "w-64" : "w-20"
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-sidebar-border">
          {open && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">IT</span>
              </div>
              <span className="font-bold text-sidebar-foreground">ITSM</span>
            </div>
          )}
          <button
            onClick={() => setOpen(!open)}
            className="p-1 hover:bg-sidebar-accent rounded-lg transition-colors"
          >
            {open ? (
              <ChevronLeft size={20} className="text-sidebar-foreground" />
            ) : (
              <ChevronRight size={20} className="text-sidebar-foreground" />
            )}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 px-3 py-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeItem === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleClick(item.id)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-sidebar-primary text-sidebar-primary-foreground"
                    : "text-sidebar-foreground hover:bg-sidebar-accent"
                )}
              >
                <Icon size={20} className="flex-shrink-0" />
                {open && (
                  <span className="text-sm font-medium">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>

        {open && (
          <div className="p-4 border-t border-sidebar-border">
            <div className="text-xs text-sidebar-foreground/60">v0.1.0</div>
          </div>
        )}
      </aside>
    </>
  );
}
