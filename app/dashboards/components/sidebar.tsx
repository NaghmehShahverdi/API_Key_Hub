"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import {
  BadgeIcon,
  CardIcon,
  ChevronDownIcon,
  CodeIcon,
  DiscordIcon,
  DocsIcon,
  ExternalIcon,
  HomeIcon,
  NetworkIcon,
  SettingsIcon,
  SherekMark,
  SparkleIcon,
} from "./icons";

export function Sidebar() {
  const pathname = usePathname();
  const primaryNavItems = [
    { label: "Overview", href: "/dashboards", icon: <HomeIcon /> },
    { label: "API Playground", href: "/playground", icon: <CodeIcon /> },
    { label: "Use Cases", icon: <SparkleIcon /> },
    { label: "Billing", icon: <CardIcon /> },
    { label: "Settings", icon: <SettingsIcon /> },
    { label: "Certification", icon: <BadgeIcon /> },
  ];
  const resourceNavItems = [
    { label: "Documentation", icon: <DocsIcon />, external: true },
    { label: "Sherek MCP", icon: <NetworkIcon />, external: true },
    { label: "Discord Community", icon: <DiscordIcon />, external: true },
  ];

  return (
    <aside className="border-b border-black/10 bg-[#f3eee7] px-6 py-8 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#242220] text-white">
            <SherekMark />
          </div>
          <span className="text-3xl font-bold tracking-tight">Sherek</span>
        </div>

        <div className="mt-10 border-t border-black/10 pt-6">
          <button
            className="flex w-full items-center justify-between rounded-2xl border border-[#cbd8eb] bg-[#dfeafc] px-3 py-2.5 text-left text-sm font-semibold text-[#536271] shadow-sm"
            type="button"
          >
            <span className="flex items-center gap-2">
              <span className="h-6 w-6 overflow-hidden rounded-full bg-[linear-gradient(135deg,#f4b38e,#8467c7)]" />
              Personal
            </span>
            <ChevronDownIcon />
          </button>
        </div>

        <nav className="mt-9 flex flex-col gap-1">
          {primaryNavItems.map((item) => (
            <SidebarNavItem
              active={item.href === pathname}
              href={item.href}
              icon={item.icon}
              key={item.label}
              label={item.label}
            />
          ))}
        </nav>

        <nav className="mt-4 flex flex-col gap-1">
          {resourceNavItems.map((item) => (
            <SidebarNavItem
              external={item.external}
              icon={item.icon}
              key={item.label}
              label={item.label}
            />
          ))}
        </nav>
      </div>
    </aside>
  );
}

function SidebarNavItem({
  active,
  external,
  href = "#",
  icon,
  label,
}: {
  active?: boolean;
  external?: boolean;
  href?: string;
  icon: ReactNode;
  label: string;
}) {
  return (
    <a
      className={`flex items-center justify-between rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${
        active
          ? "text-[#2f6df6]"
          : "text-[#9a9288] hover:bg-white/60 hover:text-[#5d574f]"
      }`}
      href={href}
    >
      <span className="flex items-center gap-3">
        {icon}
        {label}
      </span>
      {external && <ExternalIcon />}
    </a>
  );
}
