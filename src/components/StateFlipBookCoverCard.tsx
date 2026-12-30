/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React from 'react';
import { Award, BookOpen, Compass, FlaskConical, Sparkles } from 'lucide-react';

interface StateFlipBookCoverCardProps {
  stateCode: string;
  stateName: string;
  examName: string;
  standardsName: string;
  gradeNumber: 6 | 7 | 8;
  editionType: 'student' | 'teacher';
  statusBadge: string;
}

const GRADE_THEME: Record<
  6 | 7 | 8,
  {
    headerBg: string;
    accentText: string;
    badgeBg: string;
    borderColor: string;
    mascotName: string;
    mascotLabel: string;
    gradeLabel: string;
  }
> = {
  6: {
    headerBg: 'from-[#1D4E56] via-[#2C6B74] to-[#173A40]',
    accentText: 'text-teal-200',
    badgeBg: 'bg-[#2C6B74]',
    borderColor: 'border-[#2C6B74]/60',
    mascotName: 'Cosmo',
    mascotLabel: '6th Grade · Life & Earth',
    gradeLabel: '6TH GRADE',
  },
  7: {
    headerBg: 'from-[#23325C] via-[#3D528C] to-[#192445]',
    accentText: 'text-sky-200',
    badgeBg: 'bg-[#3D528C]',
    borderColor: 'border-[#3D528C]/60',
    mascotName: 'Newton',
    mascotLabel: '7th Grade · Forces & Earth',
    gradeLabel: '7TH GRADE',
  },
  8: {
    headerBg: 'from-[#8E5114] via-[#D9822B] to-[#6E3D0D]',
    accentText: 'text-amber-100',
    badgeBg: 'bg-[#D9822B]',
    borderColor: 'border-[#D9822B]/60',
    mascotName: 'Echo',
    mascotLabel: '8th Grade · Matter & Evolution',
    gradeLabel: '8TH GRADE',
  },
};

export const StateFlipBookCoverCard: React.FC<StateFlipBookCoverCardProps> = ({
  stateCode,
  stateName,
  examName,
  standardsName,
  gradeNumber,
  editionType,
  statusBadge,
}) => {
  const theme = GRADE_THEME[gradeNumber];
  const isTeacher = editionType === 'teacher';

  return (
    <div
      className={`relative aspect-[17/22] w-full overflow-hidden rounded-sm border-2 ${
        isTeacher ? 'border-[#F5C451]/70 bg-[#0B1426]' : `${theme.borderColor} bg-[#0E1729]`
      } p-3.5 text-white shadow-md transition-transform duration-200 group-hover:scale-[1.01] flex flex-col justify-between`}
    >
      {/* Top Color-Coded Grade Banner */}
      <div
        className={`rounded-sm bg-gradient-to-br ${
          isTeacher ? 'from-[#0F1E3A] via-[#172B4D] to-[#0A1324]' : theme.headerBg
        } p-3 border ${isTeacher ? 'border-[#F5C451]/45' : 'border-white/15'}`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded bg-[#F5C451] px-2 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-slate-950">
            {stateCode} · {theme.gradeLabel}
          </span>
          <span className="font-mono text-[9px] font-bold uppercase tracking-wider text-white/85">
            {isTeacher ? "TEACHER'S EDITION" : '2-IN-1 FLIP-BOOK'}
          </span>
        </div>

        <h4 className="mt-2.5 font-display text-base font-extrabold leading-tight text-white">
          {stateName}
        </h4>
        <p className={`mt-0.5 font-mono text-[11px] font-bold ${isTeacher ? 'text-[#F5C451]' : theme.accentText}`}>
          {examName} Science
        </p>
      </div>

      {/* Center Emblem & Format Spec */}
      <div className="my-2 flex flex-1 flex-col items-center justify-center rounded-sm border border-white/10 bg-white/[0.04] px-3 py-3 text-center">
        <div
          className={`flex h-11 w-11 items-center justify-center rounded-full border ${
            isTeacher
              ? 'border-[#F5C451]/60 bg-[#F5C451]/15 text-[#F5C451]'
              : `border-white/25 ${theme.badgeBg} text-white`
          }`}
        >
          {isTeacher ? (
            <Award className="h-5 w-5" aria-hidden="true" />
          ) : gradeNumber === 6 ? (
            <Compass className="h-5 w-5" aria-hidden="true" />
          ) : gradeNumber === 7 ? (
            <FlaskConical className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          )}
        </div>

        <p className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-[#F5C451]">
          {isTeacher ? '192-Page Desk Mirror + Answer Keys' : 'Side A: 50 CER Labs · Side B: 12 Guides'}
        </p>
        <p className="mt-1 text-[10px] leading-snug text-slate-300 line-clamp-2">
          {standardsName}
        </p>
        <div className="mt-2 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/25 px-2.5 py-0.5 font-mono text-[9px] font-semibold text-emerald-200">
          <BookOpen className="h-2.5 w-2.5" aria-hidden="true" />
          <span>{statusBadge}</span>
        </div>
      </div>

      {/* Bottom Brand Lockup */}
      <div className="border-t border-white/15 pt-2 text-center">
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C451]">
          UNBROKEN LEARNING ▪ CJ GREEN &amp; SANDRA GREEN
        </p>
        <p className="mt-0.5 font-mono text-[8px] uppercase tracking-wider text-slate-400">
          4-Language Science Glossary (EN/ES/FR/DE) · {theme.mascotName} Edition
        </p>
      </div>
    </div>
  );
};
