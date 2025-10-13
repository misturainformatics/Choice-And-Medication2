import GoBack from "@/components/GoBack";
import { ArrowBigLeft } from "lucide-react";
import Link from "next/link";
import React from "react";

interface AdminPageMenuProps {
  title: string;
  subtitle?: string;
  actionHref?: string;
  actionLabel?: string;
  actionIcon?: React.ReactNode;
}

export default function AdminPageMenu({
  title,
  subtitle,
  actionHref,
  actionLabel,
  actionIcon,
}: AdminPageMenuProps) {
  return (
    <div className="flex items-end justify-between border-b pb-4 mb-5">
      <div className="flex items-center gap-6">
        <Link
          href="javascript:history.back()"
          className="text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowBigLeft />
        </Link>
        <div>
          {subtitle && (
            <p className="text-sm text-muted-foreground">{subtitle}</p>
          )}
          <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        </div>
      </div>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          {actionIcon ?? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="inline-block"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          )}
          <span>{actionLabel}</span>
        </Link>
      )}
    </div>
  );
}
