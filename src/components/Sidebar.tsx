"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: "⬡" },
  { href: "/agents", label: "Agents", icon: "⟁" },
  { href: "/tasks", label: "Tasks", icon: "✦" },
  { href: "/revenue", label: "Revenue", icon: "◈" },
  { href: "/logs", label: "Logs", icon: "≡" },
  { href: "/settings", label: "Settings", icon: "⚙" },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <span className="sidebar-logo">⬡</span>
        <span className="sidebar-title">Agentic OS</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ href, label, icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`sidebar-link${active ? " sidebar-link--active" : ""}`}
              aria-current={active ? "page" : undefined}
            >
              <span className="sidebar-link-icon" aria-hidden="true">
                {icon}
              </span>
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-status">
          <span className="sidebar-status-dot" aria-hidden="true" />
          <span>System online</span>
        </div>
      </div>
    </aside>
  );
}
