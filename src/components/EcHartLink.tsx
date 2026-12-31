/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { ViewId } from '../data/catalogData';

export const EC_HART_PROFILE_PATH = '/narrator/ec-hart';
export const EC_HART_NAVIGATE_EVENT = 'unbroken:navigateNarratorEcHart';

const EC_HART_PATTERN = /(E\.?C\.?\s+Hart|Eli\s+Rinehart)/gi;
const EC_HART_EXACT_PATTERN = /^(?:E\.?C\.?\s+Hart|Eli\s+Rinehart)$/i;

export function navigateToEcHartProfile(onNavigate?: (view: ViewId) => void): void {
  if (onNavigate) {
    onNavigate('narrator-ec-hart');
    return;
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(EC_HART_NAVIGATE_EVENT));
  }
}

export interface EcHartLinkProps {
  children?: React.ReactNode;
  className?: string;
  onNavigate?: (view: ViewId) => void;
  title?: string;
}

const DEFAULT_LINK_CLASS =
  'font-semibold text-[#F5C451] underline decoration-[#C99E4C]/55 underline-offset-2 transition-colors hover:text-[#FAD67A] hover:decoration-[#FAD67A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5C451]';

export const EcHartLink: React.FC<EcHartLinkProps> = ({
  children = 'EC Hart',
  className = DEFAULT_LINK_CLASS,
  onNavigate,
  title = "Read EC Hart's Featured Narrator Profile",
}) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.stopPropagation();
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigateToEcHartProfile(onNavigate);
  };

  return (
    <a
      href={EC_HART_PROFILE_PATH}
      onClick={handleClick}
      title={title}
      className={className}
    >
      {children}
    </a>
  );
};

export interface RenderEcHartLinksOptions {
  onNavigate?: (view: ViewId) => void;
  linkClassName?: string;
}

export function renderTextWithEcHartLinks(
  text: string,
  options?: RenderEcHartLinksOptions
): React.ReactNode {
  if (!text) return text;
  const parts = text.split(EC_HART_PATTERN);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    if (!part) return null;
    if (EC_HART_EXACT_PATTERN.test(part)) {
      return (
        <EcHartLink
          key={`ec-hart-${idx}`}
          onNavigate={options?.onNavigate}
          className={options?.linkClassName}
        >
          {part}
        </EcHartLink>
      );
    }
    return <React.Fragment key={`txt-${idx}`}>{part}</React.Fragment>;
  });
}
