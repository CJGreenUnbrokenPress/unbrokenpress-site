/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';

export type DisclosureVariant = 'dark' | 'light' | 'blueprint' | 'ledger' | 'maritime' | 'pill';

interface DisclosurePanelProps {
  label: string;
  openLabel?: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
  variant?: DisclosureVariant;
  badge?: string;
  icon?: React.ReactNode;
  className?: string;
  triggerClassName?: string;
  contentClassName?: string;
}

export const DisclosurePanel: React.FC<DisclosurePanelProps> = ({
  label,
  openLabel,
  children,
  defaultOpen = false,
  variant = 'dark',
  badge,
  icon,
  className = '',
  triggerClassName = '',
  contentClassName = '',
}) => {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  const triggerStyles: Record<DisclosureVariant, string> = {
    dark:
      'inline-flex min-h-[38px] items-center justify-between gap-2 rounded-md border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-zinc-200 transition-colors hover:border-amber-400/50 hover:bg-amber-500/10 hover:text-amber-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 cursor-pointer',
    light:
      'inline-flex min-h-[38px] items-center justify-between gap-2 rounded-md border border-slate-300 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-500 hover:bg-blue-50 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer',
    blueprint:
      'inline-flex min-h-[38px] items-center justify-between gap-2 rounded-sm border border-[#C8A987]/40 bg-[#0B1A3A]/90 px-3.5 py-2 text-xs font-semibold text-[#FEF5DA] transition-colors hover:border-[#FCC224] hover:text-[#FCC224] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FCC224] cursor-pointer',
    ledger:
      'inline-flex min-h-[38px] items-center justify-between gap-2 rounded-sm border border-[#2B3440] bg-[#0D1117]/90 px-3.5 py-2 text-xs font-semibold text-[#E8C97E] transition-colors hover:border-[#C99E4C] hover:bg-[#161C24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99E4C] cursor-pointer',
    maritime:
      'inline-flex min-h-[38px] items-center justify-between gap-2 rounded-sm border border-[#22364A] bg-[#0E1A26]/95 px-3.5 py-2 text-xs font-semibold text-[#CBD8E6] transition-colors hover:border-[#E59A38] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E59A38] cursor-pointer',
    pill:
      'inline-flex min-h-[34px] items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-200 transition-colors hover:border-amber-400/60 hover:bg-amber-500/18 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 cursor-pointer',
  };

  return (
    <div className={className}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((prev) => !prev)}
        className={`${triggerStyles[variant]} ${triggerClassName}`}
      >
        <span className="inline-flex items-center gap-1.5 text-left">
          {icon && <span className="shrink-0" aria-hidden="true">{icon}</span>}
          <span>{open && openLabel ? openLabel : label}</span>
          {badge && (
            <span className="ml-1 rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] opacity-85">
              {badge}
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        data-open={open ? 'true' : 'false'}
        aria-hidden={!open}
        className="disclosure-grid"
      >
        <div className="disclosure-inner">
          <div className={`pt-3 ${contentClassName}`}>{children}</div>
        </div>
      </div>
    </div>
  );
};
