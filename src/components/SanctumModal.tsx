/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Crown,
  ExternalLink,
  Flame,
  Hammer,
  Headphones,
  KeyRound,
  Lock,
  Moon,
  ShieldCheck,
  Sparkles,
  Unlock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  HandShardSlotId,
  HeartShardSlotId,
  loadSanctumState,
  SANCTUM_COPY,
  SANCTUM_PORTAL_TRAILS,
  SANCTUM_TOTAL_CLAIMS,
  SANCTUM_TOTAL_SKUS,
  SANCTUM_TREASURES,
  SanctumClaimResult,
  SanctumEngineId,
  SanctumFilterId,
  SanctumHandShardsState,
  SanctumHeartShardsState,
  SanctumLang,
  SanctumPersistedState,
  SanctumShelfCategory,
  SanctumTreasureSku,
  saveSanctumState,
  submitSanctumClaimPreview,
  verifySanctumEngineKey,
} from '../data/sanctumData';
import { SanctumMusicBoxEngine } from '../utils/sanctumAudio';
import { SanctumCrtTv } from './SanctumCrtTv';
import { HeartForgeDrawer } from './HeartForgeDrawer';
import { HeartScrollReward } from './HeartScrollReward';
import { HandForgeDrawer } from './HandForgeDrawer';
import { HandScrollReward } from './HandScrollReward';

interface SanctumModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FILTER_ORDER: SanctumFilterId[] = [
  'all',
  'mythic',
  'en',
  'es',
  'print',
  'audio',
  'giftcard',
];

const SHELF_ORDER: SanctumShelfCategory[] = ['mythic', 'giftcard', 'print', 'audio'];

const ENGINE_META: Record<
  SanctumEngineId,
  {
    emoji: string;
    borderLocked: string;
    borderUnlocked: string;
    accentText: string;
    buttonBg: string;
    emblemBg: string;
  }
> = {
  heart: {
    emoji: '❤️',
    borderLocked: 'border-rose-500/45 hover:border-amber-400/75',
    borderUnlocked:
      'border-amber-400/90 bg-gradient-to-b from-[#1E0C12]/95 to-[#0E0B0E]/95 shadow-[0_0_28px_rgba(244,63,94,0.22),0_0_16px_rgba(245,184,65,0.16)]',
    accentText: 'text-rose-300',
    buttonBg: 'bg-rose-700/85 hover:bg-rose-600 text-rose-50',
    emblemBg: 'bg-rose-950/80 border-rose-500/45',
  },
  hand: {
    emoji: '🛠️',
    borderLocked: 'border-amber-500/45 hover:border-yellow-300/75',
    borderUnlocked:
      'border-amber-400/95 bg-gradient-to-b from-[#211507]/95 to-[#0F0C08]/95 shadow-[0_0_28px_rgba(245,158,11,0.25),0_0_16px_rgba(253,224,71,0.14)]',
    accentText: 'text-amber-300',
    buttonBg: 'bg-amber-600/90 hover:bg-amber-500 text-zinc-950',
    emblemBg: 'bg-amber-950/75 border-amber-500/45',
  },
  brain: {
    emoji: '🧠',
    borderLocked: 'border-blue-500/40 hover:border-blue-400/70',
    borderUnlocked: 'border-amber-400/80 shadow-[0_0_24px_rgba(59,130,246,0.2)]',
    accentText: 'text-sky-300',
    buttonBg: 'bg-blue-700/90 hover:bg-blue-600 text-blue-50',
    emblemBg: 'bg-blue-950/80 border-blue-400/45',
  },
};

export const SanctumModal: React.FC<SanctumModalProps> = ({ isOpen, onClose }) => {
  const [lang, setLang] = useState<SanctumLang>('en');
  const [calmLights, setCalmLights] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [audioExplicitlyMuted, setAudioExplicitlyMuted] = useState<boolean>(false);

  const [persisted, setPersisted] = useState<SanctumPersistedState>(() =>
    typeof window === 'undefined'
      ? {
          seals: { heart: false, hand: false, brain: false },
          heartShards: { slot1: '', slot2: '', slot3: '' },
          masterHeartKey: null,
          handShards: { slot1: '', slot2: '', slot3: '' },
          masterHandKey: null,
        }
      : loadSanctumState()
  );

  const [activeForgeDrawer, setActiveForgeDrawer] = useState<'heart' | 'hand' | null>(null);
  const [heartFusing, setHeartFusing] = useState<boolean>(false);
  const [handFusing, setHandFusing] = useState<boolean>(false);

  const [inputs, setInputs] = useState<Record<SanctumEngineId, string>>({
    heart: '',
    hand: '',
    brain: '',
  });
  const [verifying, setVerifying] = useState<Record<SanctumEngineId, boolean>>({
    heart: false,
    hand: false,
    brain: false,
  });
  const [feedback, setFeedback] = useState<
    Record<SanctumEngineId, { kind: 'idle' | 'ok' | 'err'; text: string }>
  >({
    heart: { kind: 'idle', text: '' },
    hand: { kind: 'idle', text: '' },
    brain: { kind: 'idle', text: '' },
  });
  const [activeFilter, setActiveFilter] = useState<SanctumFilterId>('all');
  const [selectedSku, setSelectedSku] = useState<SanctumTreasureSku | null>(null);
  const [claimName, setClaimName] = useState<string>('');
  const [claimEmail, setClaimEmail] = useState<string>('');
  const [claimSubmitting, setClaimSubmitting] = useState<boolean>(false);
  const [claimResult, setClaimResult] = useState<SanctumClaimResult | null>(null);

  const audioEngineRef = useRef<SanctumMusicBoxEngine | null>(null);
  const heartFusionTimerRef = useRef<number | null>(null);
  const handFusionTimerRef = useRef<number | null>(null);
  const copy = SANCTUM_COPY[lang];
  const { seals, heartShards, masterHeartKey, handShards, masterHandKey } = persisted;

  const unlockedCount =
    (seals.heart ? 1 : 0) + (seals.hand ? 1 : 0) + (seals.brain ? 1 : 0);
  const allThreeUnlocked = unlockedCount === 3;

  const updatePersisted = useCallback(
    (updater: (prev: SanctumPersistedState) => SanctumPersistedState) => {
      setPersisted((prev) => {
        const next = updater(prev);
        saveSanctumState(next);
        return next;
      });
    },
    []
  );

  const triggerHeartFusionCelebration = useCallback(() => {
    if (!calmLights) {
      setHeartFusing(true);
      if (heartFusionTimerRef.current !== null) {
        window.clearTimeout(heartFusionTimerRef.current);
      }
      heartFusionTimerRef.current = window.setTimeout(() => {
        setHeartFusing(false);
        heartFusionTimerRef.current = null;
      }, 2400);
    }

    if (!audioExplicitlyMuted) {
      if (!audioEngineRef.current) {
        audioEngineRef.current = new SanctumMusicBoxEngine();
      }
      audioEngineRef.current.playForgeChord();
    }
  }, [audioExplicitlyMuted, calmLights]);

  const triggerHandFusionCelebration = useCallback(() => {
    if (!calmLights) {
      setHandFusing(true);
      if (handFusionTimerRef.current !== null) {
        window.clearTimeout(handFusionTimerRef.current);
      }
      handFusionTimerRef.current = window.setTimeout(() => {
        setHandFusing(false);
        handFusionTimerRef.current = null;
      }, 2400);
    }

    if (!audioExplicitlyMuted) {
      if (!audioEngineRef.current) {
        audioEngineRef.current = new SanctumMusicBoxEngine();
      }
      audioEngineRef.current.playHandAnvilChord();
    }
  }, [audioExplicitlyMuted, calmLights]);

  // Manage body scroll lock and Escape key dismissal while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedSku) {
          setSelectedSku(null);
          setClaimResult(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, selectedSku]);

  // Stop & dispose procedural audio cleanly whenever modal closes or unmounts
  useEffect(() => {
    if (!isOpen) {
      if (audioEngineRef.current) {
        audioEngineRef.current.stop();
      }
      setAudioEnabled(false);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (heartFusionTimerRef.current !== null) {
        window.clearTimeout(heartFusionTimerRef.current);
      }
      if (handFusionTimerRef.current !== null) {
        window.clearTimeout(handFusionTimerRef.current);
      }
      if (audioEngineRef.current) {
        audioEngineRef.current.dispose();
        audioEngineRef.current = null;
      }
    };
  }, []);

  const handleToggleAudio = useCallback(() => {
    if (!audioEngineRef.current) {
      audioEngineRef.current = new SanctumMusicBoxEngine();
    }
    setAudioEnabled((prev) => {
      const next = !prev;
      if (next) {
        setAudioExplicitlyMuted(false);
        audioEngineRef.current?.start();
      } else {
        setAudioExplicitlyMuted(true);
        audioEngineRef.current?.stop();
      }
      return next;
    });
  }, []);

  const handleHeartShardValidChange = useCallback(
    (slotId: HeartShardSlotId, normalizedShard: string) => {
      updatePersisted((prev) => {
        const nextShards: SanctumHeartShardsState = {
          ...prev.heartShards,
          [slotId]: normalizedShard,
        };
        return {
          ...prev,
          heartShards: nextShards,
        };
      });
    },
    [updatePersisted]
  );

  const handleForgeMasterHeartSuccess = useCallback(
    (mintedMasterKey: string) => {
      updatePersisted((prev) => ({
        ...prev,
        seals: { ...prev.seals, heart: true },
        masterHeartKey: mintedMasterKey,
      }));
      setFeedback((prev) => ({
        ...prev,
        heart: {
          kind: 'ok',
          text:
            lang === 'en'
              ? 'Master Heart Key forged! Sub-Vault I Heart Scroll unlocked below.'
              : '¡Llave Maestra del Corazón forjada! Pergamino de la Sub-Bóveda I desbloqueado abajo.',
        },
      }));
      triggerHeartFusionCelebration();
    },
    [lang, triggerHeartFusionCelebration, updatePersisted]
  );

  const handleHandShardValidChange = useCallback(
    (slotId: HandShardSlotId, normalizedShard: string) => {
      updatePersisted((prev) => {
        const nextShards: SanctumHandShardsState = {
          ...prev.handShards,
          [slotId]: normalizedShard,
        };
        return {
          ...prev,
          handShards: nextShards,
        };
      });
    },
    [updatePersisted]
  );

  const handleForgeMasterHandSuccess = useCallback(
    (mintedMasterKey: string) => {
      updatePersisted((prev) => ({
        ...prev,
        seals: { ...prev.seals, hand: true },
        masterHandKey: mintedMasterKey,
      }));
      setFeedback((prev) => ({
        ...prev,
        hand: {
          kind: 'ok',
          text:
            lang === 'en'
              ? "Master Hand Key forged! Sub-Vault II Thunder's Anvil Scroll unlocked below."
              : '¡Llave Maestra de la Mano forjada! Pergamino de la Sub-Bóveda II desbloqueado abajo.',
        },
      }));
      triggerHandFusionCelebration();
    },
    [lang, triggerHandFusionCelebration, updatePersisted]
  );

  const handleVerifyEngine = useCallback(
    async (engine: SanctumEngineId, e: React.FormEvent) => {
      e.preventDefault();
      if (verifying[engine]) return;

      const raw = inputs[engine];
      setVerifying((prev) => ({ ...prev, [engine]: true }));
      const result = await verifySanctumEngineKey(engine, raw);
      setVerifying((prev) => ({ ...prev, [engine]: false }));

      const socketCopy = SANCTUM_COPY[lang].sockets[engine];
      if (result.error) {
        setFeedback((prev) => ({
          ...prev,
          [engine]: { kind: 'err', text: socketCopy.errorMsg },
        }));
        return;
      }

      if (result.valid) {
        updatePersisted((prev) => ({
          ...prev,
          seals: { ...prev.seals, [engine]: true },
          masterHeartKey:
            engine === 'heart' && result.masterHeartKey
              ? result.masterHeartKey
              : prev.masterHeartKey,
          masterHandKey:
            engine === 'hand' && result.masterHandKey
              ? result.masterHandKey
              : prev.masterHandKey,
        }));
        setInputs((prev) => ({ ...prev, [engine]: '' }));
        setFeedback((prev) => ({
          ...prev,
          [engine]: {
            kind: 'ok',
            text:
              engine === 'heart' && result.mode === 'master-heart-key'
                ? lang === 'en'
                  ? 'Master Heart Key re-verified! Heart Engine Seal unlocked.'
                  : '¡Llave Maestra del Corazón verificada! Sello del Motor del Corazón abierto.'
                : engine === 'hand' && result.mode === 'master-hand-key'
                  ? lang === 'en'
                    ? 'Master Hand Key re-verified! Hand Engine Seal unlocked.'
                    : '¡Llave Maestra de la Mano verificada! Sello del Motor de la Mano abierto.'
                  : socketCopy.successMsg,
          },
        }));
        if (engine === 'heart') {
          triggerHeartFusionCelebration();
        } else if (engine === 'hand') {
          triggerHandFusionCelebration();
        }
      } else {
        setFeedback((prev) => ({
          ...prev,
          [engine]: { kind: 'err', text: socketCopy.failMsg },
        }));
      }
    },
    [
      inputs,
      lang,
      triggerHandFusionCelebration,
      triggerHeartFusionCelebration,
      updatePersisted,
      verifying,
    ]
  );

  const filteredTreasures = useMemo(() => {
    return SANCTUM_TREASURES.filter((item) => {
      switch (activeFilter) {
        case 'all':
          return true;
        case 'mythic':
          return item.isMythic;
        case 'en':
          return item.language === 'en';
        case 'es':
          return item.language === 'es';
        case 'print':
          return item.category === 'print' || (item.isMythic && item.fulfillment === 'us-shipping');
        case 'audio':
          return item.category === 'audio' || (item.isMythic && item.fulfillment === 'global-instant');
        case 'giftcard':
          return item.category === 'giftcard';
        default:
          return true;
      }
    });
  }, [activeFilter]);

  const groupedTreasures = useMemo(() => {
    const groups: Record<SanctumShelfCategory, SanctumTreasureSku[]> = {
      mythic: [],
      giftcard: [],
      print: [],
      audio: [],
    };
    filteredTreasures.forEach((item) => {
      groups[item.category].push(item);
    });
    return groups;
  }, [filteredTreasures]);

  const handleStageClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSku || claimSubmitting) return;
    setClaimSubmitting(true);
    const result = await submitSanctumClaimPreview(selectedSku.id, claimName, claimEmail);
    setClaimSubmitting(false);
    setClaimResult(result);
  };

  if (!isOpen) return null;

  const renderShelfIcon = (cat: SanctumShelfCategory) => {
    if (cat === 'mythic') return <Crown className="h-4 w-4 text-amber-300" aria-hidden="true" />;
    if (cat === 'giftcard') return <CreditCard className="h-4 w-4 text-emerald-300" aria-hidden="true" />;
    if (cat === 'print') return <BookOpen className="h-4 w-4 text-amber-400" aria-hidden="true" />;
    return <Headphones className="h-4 w-4 text-sky-300" aria-hidden="true" />;
  };

  // Dynamic Armored Candy Shop Glass progress banner
  const getCandyShopBanner = (): { title: string; subtitle: string; isPartial: boolean } => {
    if (allThreeUnlocked) {
      return {
        title: copy.unlockedGlassBanner,
        subtitle: copy.unlockedGlassSub,
        isPartial: false,
      };
    }
    if (unlockedCount === 2) {
      const missingEn = !seals.brain
        ? 'BRAIN KEY'
        : !seals.hand
          ? 'HAND KEY'
          : 'HEART KEY';
      const missingEs = !seals.brain
        ? 'LLAVE DEL CEREBRO'
        : !seals.hand
          ? 'LLAVE DE LA MANO'
          : 'LLAVE DEL CORAZÓN';
      return {
        title:
          lang === 'en'
            ? `🔓 2 OF 3 ENGINE KEYS FORGED — Only the ${missingEn} Remains to Open the ${SANCTUM_TOTAL_SKUS}-Treasure Candy Shop!`
            : `🔓 2 DE 3 LLAVES DE MOTOR FORJADAS — ¡Solo Falta la ${missingEs} para Abrir la Tienda de ${SANCTUM_TOTAL_SKUS} Tesoros!`,
        subtitle: copy.sealedGlassSub,
        isPartial: true,
      };
    }
    if (unlockedCount === 1) {
      const missingEn: string[] = [];
      const missingEs: string[] = [];
      if (!seals.heart) {
        missingEn.push('HEART KEY');
        missingEs.push('LLAVE DEL CORAZÓN');
      }
      if (!seals.hand) {
        missingEn.push('HAND KEY');
        missingEs.push('LLAVE DE LA MANO');
      }
      if (!seals.brain) {
        missingEn.push('BRAIN KEY');
        missingEs.push('LLAVE DEL CEREBRO');
      }
      const joinedEn = missingEn.join(' and ');
      const joinedEs = missingEs.join(' y ');
      return {
        title:
          lang === 'en'
            ? `🔓 1 OF 3 ENGINE KEYS FORGED — Forge the ${joinedEn} Next to Unlock Your Live Prize Claim (${SANCTUM_TOTAL_SKUS} Treasures Waiting)`
            : `🔓 1 DE 3 LLAVES DE MOTOR FORJADAS — Forja la ${joinedEs} Después para Desbloquear Tu Premio en Vivo (${SANCTUM_TOTAL_SKUS} Tesoros Esperando)`,
        subtitle: copy.sealedGlassSub,
        isPartial: true,
      };
    }
    return {
      title: `🔒 ${copy.sealedGlassBanner}`,
      subtitle: copy.sealedGlassSub,
      isPartial: false,
    };
  };

  const candyBanner = getCandyShopBanner();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="sanctum-modal-title"
      className={`sanctum-modal-root fixed inset-0 z-[90] overflow-y-auto bg-[#06070A] text-[#EFE9DC] ${
        calmLights ? 'sanctum-calm' : ''
      }`}
    >
      {/* Background Noir Kintsugi Twilight Atmosphere (WCAG 2.3.1 Safe, < 0.1 Hz sinusoidal) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden print:hidden"
      >
        <div className="sanctum-twilight-crimson absolute -left-1/4 -top-1/4 h-[85vh] w-[85vw] rounded-full" />
        <div className="sanctum-twilight-cobalt absolute -bottom-1/4 -right-1/4 h-[85vh] w-[85vw] rounded-full" />
        <div className="sanctum-venetian-blinds absolute inset-0" />
        {/* Delicate Golden Kintsugi Hairline Seams */}
        <svg
          className="absolute inset-0 h-full w-full opacity-[0.16]"
          preserveAspectRatio="none"
          viewBox="0 0 1440 900"
          fill="none"
        >
          <path
            d="M0 160 L210 212 L340 185 L520 278 L690 250"
            stroke="#E5B85C"
            strokeWidth="1.2"
          />
          <path
            d="M1440 620 L1210 565 L1035 612 L860 538 L715 570"
            stroke="#E5B85C"
            strokeWidth="1.1"
          />
          <path
            d="M340 185 L395 70 L470 0"
            stroke="#C99E4C"
            strokeWidth="0.9"
          />
          <path
            d="M1035 612 L1095 760 L1180 900"
            stroke="#C99E4C"
            strokeWidth="0.9"
          />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-[#06070A]/75 via-[#06070A]/60 to-[#06070A]/92" />
      </div>

      {/* Sticky Top Parlor Utility Bar */}
      <header className="sticky top-0 z-30 border-b border-amber-500/25 bg-[#08090D]/92 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded border border-amber-400/45 bg-amber-500/10 text-amber-300">
              <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="font-mono text-[11px] font-semibold tracking-[0.16em] text-amber-300/95 uppercase">
              UNBROKEN PRESS · #SANCTUM
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Bilingual EN | ES Toggle */}
            <div
              role="group"
              aria-label="Sanctum Language"
              className="inline-flex overflow-hidden rounded border border-amber-500/35 bg-[#101218]"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                className={`px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  lang === 'en'
                    ? 'bg-amber-400 text-zinc-950'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-amber-200'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('es')}
                className={`px-2.5 py-1.5 font-mono text-xs font-semibold transition-colors cursor-pointer ${
                  lang === 'es'
                    ? 'bg-amber-400 text-zinc-950'
                    : 'text-zinc-300 hover:bg-white/5 hover:text-amber-200'
                }`}
              >
                ES
              </button>
            </div>

            {/* WCAG 2.3.1 Calm Lights Toggle */}
            <button
              type="button"
              onClick={() => setCalmLights((c) => !c)}
              aria-pressed={calmLights}
              className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                calmLights
                  ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                  : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50 hover:text-amber-200'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{calmLights ? copy.calmLightsOn : copy.calmLightsOff}</span>
            </button>

            {/* Procedural Satie Music Box Mute / Unmute Toggle */}
            <button
              type="button"
              onClick={handleToggleAudio}
              aria-pressed={audioEnabled}
              className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                audioEnabled
                  ? 'border-amber-300 bg-amber-400/20 text-amber-200'
                  : 'border-white/15 bg-white/5 text-zinc-200 hover:border-amber-400/50 hover:text-amber-200'
              }`}
            >
              {audioEnabled ? (
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{audioEnabled ? copy.audioPlaying : copy.audioMuted}</span>
            </button>

            {/* Close Sanctum */}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.closeLabel}
              className="inline-flex items-center gap-1.5 rounded border border-amber-500/45 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-100 transition-colors hover:bg-amber-400 hover:text-zinc-950 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.closeLabel}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Sanctum Content Container */}
      <div className="relative z-10 mx-auto max-w-[1240px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Hero Header + Corner Vintage B&W CRT Television */}
        <section className="flex flex-col justify-between gap-6 border-b border-amber-500/25 pb-8 lg:flex-row lg:items-start print:hidden">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-amber-400/90 uppercase">
              {copy.kicker}
            </p>
            <h1
              id="sanctum-modal-title"
              className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]"
            >
              {copy.title}
            </h1>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {copy.subtitle}
            </p>

            {/* Seal Status Ledger Strip */}
            <div className="mt-5 inline-flex flex-wrap items-center gap-3 rounded border border-amber-500/30 bg-[#0D0F14]/90 px-4 py-2.5 text-xs">
              <span className="inline-flex items-center gap-1.5 font-mono font-semibold text-amber-300">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {copy.sealsProgress(unlockedCount)}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                |
              </span>
              <span className="font-mono text-zinc-300 tabular-nums">
                {SANCTUM_TOTAL_SKUS} SKUs · {SANCTUM_TOTAL_CLAIMS}{' '}
                {lang === 'en' ? 'Live Claims' : 'Reclamos'}
              </span>
            </div>
          </div>

          {/* Corner Vintage B&W CRT TV (100% Procedural Canvas Skeleton Dance) */}
          <SanctumCrtTv
            calmLights={calmLights}
            label={copy.crtLabel}
            subLabel={copy.crtSub}
            pausedLabel={copy.crtPaused}
          />
        </section>

        {/* PART B: THE THREE FORGED ENGINE KEYHOLES + SUB-VAULT I FORGE OF THE HEART DRAWER */}
        <section className="mt-8 print:hidden" aria-labelledby="sanctum-keyholes-heading">
          <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="sanctum-keyholes-heading"
                className="font-display text-xl font-semibold text-amber-100 sm:text-2xl"
              >
                {copy.sealsHeading}
              </h2>
              <p className="mt-1 text-xs text-zinc-400 sm:text-sm">{copy.sealsSub}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {(['heart', 'hand', 'brain'] as SanctumEngineId[]).map((engine) => {
              const meta = ENGINE_META[engine];
              const socketCopy = copy.sockets[engine];
              const isUnlocked = seals[engine];
              const fb = feedback[engine];
              const isHeart = engine === 'heart';
              const isHand = engine === 'hand';
              const isExpandable = isHeart || isHand;
              const isDrawerOpen =
                (isHeart && activeForgeDrawer === 'heart') ||
                (isHand && activeForgeDrawer === 'hand');

              return (
                <div
                  key={engine}
                  onClick={
                    isExpandable
                      ? () =>
                          setActiveForgeDrawer((curr) =>
                            curr === engine ? null : (engine as 'heart' | 'hand')
                          )
                      : undefined
                  }
                  className={`relative flex flex-col justify-between overflow-hidden rounded-md border bg-[#0C0E13]/92 p-5 transition-all ${
                    isUnlocked ? meta.borderUnlocked : meta.borderLocked
                  } ${isExpandable ? 'cursor-pointer' : ''} ${
                    isHeart && heartFusing ? 'sanctum-kintsugi-fusion' : ''
                  } ${isHand && handFusing ? 'sanctum-anvil-fusion' : ''}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded border text-xl ${meta.emblemBg}`}
                          aria-hidden="true"
                        >
                          {meta.emoji}
                        </div>
                        <div>
                          <p
                            className={`font-mono text-[10px] font-semibold tracking-wider uppercase ${meta.accentText}`}
                          >
                            {socketCopy.roman}
                          </p>
                          <h3 className="mt-0.5 font-display text-base font-semibold text-white">
                            {socketCopy.title}
                          </h3>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                          isUnlocked
                            ? 'border-amber-400/70 bg-amber-400/15 text-amber-200'
                            : 'border-white/15 bg-white/5 text-zinc-400'
                        }`}
                      >
                        {isUnlocked ? (
                          <Unlock className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Lock className="h-3 w-3" aria-hidden="true" />
                        )}
                        {isUnlocked ? socketCopy.unlockedBadge : socketCopy.lockedBadge}
                      </span>
                    </div>

                    {/* Permanent Heart Unlock Ribbon on Socket 1 */}
                    {isHeart && isUnlocked && (
                      <div className="mt-3 rounded border border-amber-400/60 bg-amber-400/15 px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider text-amber-200 uppercase">
                        {lang === 'en'
                          ? `❤️ HEART ENGINE UNLOCKED — ${unlockedCount} OF 3 SEALS OPEN`
                          : `❤️ MOTOR DEL CORAZÓN DESBLOQUEADO — ${unlockedCount} DE 3 SELLOS ABIERTOS`}
                      </div>
                    )}

                    {/* Permanent Hand Unlock Ribbon on Socket 2 */}
                    {isHand && isUnlocked && (
                      <div className="mt-3 rounded border border-amber-400/70 bg-amber-500/20 px-3 py-1.5 font-mono text-[10px] font-bold tracking-wider text-amber-200 uppercase">
                        {lang === 'en'
                          ? `🛠️ HAND ENGINE UNLOCKED — ${unlockedCount} OF 3 SEALS OPEN`
                          : `🛠️ MOTOR DE LA MANO DESBLOQUEADO — ${unlockedCount} DE 3 SELLOS ABIERTOS`}
                      </div>
                    )}

                    {/* Direct Input Form (Socket 1 accepts HEART-…, Socket 2 accepts HAND-…) */}
                    <form
                      onClick={(e) => e.stopPropagation()}
                      onSubmit={(e) => handleVerifyEngine(engine, e)}
                      className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                    >
                      <label htmlFor={`sanctum-key-${engine}`} className="sr-only">
                        {socketCopy.title}
                      </label>
                      <input
                        id={`sanctum-key-${engine}`}
                        type="text"
                        autoComplete="off"
                        spellCheck={false}
                        disabled={isUnlocked || verifying[engine]}
                        value={inputs[engine]}
                        onChange={(e) =>
                          setInputs((prev) => ({ ...prev, [engine]: e.target.value }))
                        }
                        placeholder={
                          isUnlocked
                            ? isHeart && masterHeartKey
                              ? masterHeartKey
                              : isHand && masterHandKey
                                ? masterHandKey
                                : socketCopy.unlockedBadge
                            : isHeart
                              ? lang === 'en'
                                ? 'Paste Master HEART-… key or seal…'
                                : 'Pega llave HEART-… o sello…'
                              : isHand
                                ? lang === 'en'
                                  ? 'Paste Master HAND-… key or seal…'
                                  : 'Pega llave HAND-… o sello…'
                                : socketCopy.placeholder
                        }
                        className="min-w-0 flex-1 rounded border border-white/15 bg-[#07080B] px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-amber-400/80 focus:outline-none disabled:opacity-65"
                      />
                      <button
                        type="submit"
                        disabled={isUnlocked || verifying[engine] || !inputs[engine].trim()}
                        className={`shrink-0 rounded px-3.5 py-2 text-xs font-bold tracking-wide transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${meta.buttonBg}`}
                      >
                        {verifying[engine] ? socketCopy.verifyingBtn : socketCopy.verifyBtn}
                      </button>
                    </form>
                  </div>

                  {/* Interactive Forge Toggle Strip on Socket 1 (Heart) & Socket 2 (Hand) */}
                  {isHeart && (
                    <div className="mt-3.5 border-t border-rose-500/20 pt-2.5">
                      <button
                        type="button"
                        aria-expanded={isDrawerOpen}
                        aria-controls="sanctum-heart-forge-drawer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveForgeDrawer((curr) => (curr === 'heart' ? null : 'heart'));
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded border border-rose-400/35 bg-rose-950/35 px-3 py-1.5 text-left text-[11px] font-semibold text-amber-200 transition-colors hover:border-amber-400/70 hover:bg-rose-950/55 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Flame className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                          <span>
                            {lang === 'en'
                              ? isDrawerOpen
                                ? 'Hide 3-Shard Forge of the Heart'
                                : 'Open 3-Shard Forge of the Heart (HRT1 + HRT2 + HRT3)'
                              : isDrawerOpen
                                ? 'Ocultar Fragua del Corazón'
                                : 'Abrir Fragua del Corazón (HRT1 + HRT2 + HRT3)'}
                          </span>
                        </span>
                        {isDrawerOpen ? (
                          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}

                  {isHand && (
                    <div className="mt-3.5 border-t border-amber-500/20 pt-2.5">
                      <button
                        type="button"
                        aria-expanded={isDrawerOpen}
                        aria-controls="sanctum-hand-forge-drawer"
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveForgeDrawer((curr) => (curr === 'hand' ? null : 'hand'));
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded border border-amber-400/35 bg-amber-950/35 px-3 py-1.5 text-left text-[11px] font-semibold text-amber-200 transition-colors hover:border-yellow-300/75 hover:bg-amber-950/55 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <Hammer className="h-3.5 w-3.5 text-amber-300" aria-hidden="true" />
                          <span>
                            {lang === 'en'
                              ? isDrawerOpen
                                ? 'Hide 3-Shard Forge of the Hand'
                                : 'Open 3-Shard Forge of the Hand (HND1 + HND2 + HND3)'
                              : isDrawerOpen
                                ? 'Ocultar Fragua de la Mano'
                                : 'Abrir Fragua de la Mano (HND1 + HND2 + HND3)'}
                          </span>
                        </span>
                        {isDrawerOpen ? (
                          <ChevronUp className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-3.5 w-3.5 shrink-0 text-amber-300" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  )}

                  {fb.kind !== 'idle' && (
                    <p
                      role="status"
                      className={`mt-3 text-xs font-medium ${
                        fb.kind === 'ok' ? 'text-emerald-300' : 'text-rose-300'
                      }`}
                    >
                      {fb.text}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {/* SUB-VAULT I: THE FORGE OF THE HEART DRAWER (3-SHARD WEB CRYPTO COMBINER) */}
          <HeartForgeDrawer
            lang={lang}
            isOpen={activeForgeDrawer === 'heart'}
            onClose={() => setActiveForgeDrawer(null)}
            savedShards={heartShards}
            masterHeartKey={masterHeartKey}
            heartUnlocked={seals.heart}
            onShardValidChange={handleHeartShardValidChange}
            onForgeSuccess={handleForgeMasterHeartSuccess}
          />

          {/* SUB-VAULT II: THE FORGE OF THE HAND DRAWER (3-SHARD WEB CRYPTO COMBINER) */}
          <HandForgeDrawer
            lang={lang}
            isOpen={activeForgeDrawer === 'hand'}
            onClose={() => setActiveForgeDrawer(null)}
            savedShards={handShards}
            masterHandKey={masterHandKey}
            handUnlocked={seals.hand}
            onShardValidChange={handleHandShardValidChange}
            onForgeSuccess={handleForgeMasterHandSuccess}
          />

          {/* Three Portal Trail Links */}
          <div className="mt-5 rounded-md border border-amber-500/20 bg-[#0A0C11]/88 p-4">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-[11px] font-semibold tracking-wider text-amber-300/90 uppercase">
                {copy.trailsHeading}
              </p>
              <p className="text-xs text-zinc-400">{copy.trailsSub}</p>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {SANCTUM_PORTAL_TRAILS.map((trail) => (
                <a
                  key={trail.id}
                  href={trail.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded border border-white/12 bg-[#10131A]/90 px-3.5 py-2.5 transition-colors hover:border-amber-400/60 hover:bg-[#151923]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-sm font-semibold text-white group-hover:text-amber-200">
                      <span aria-hidden="true">{trail.emoji}</span>
                      <span className="truncate">{trail.name}</span>
                    </div>
                    <p className="mt-0.5 truncate font-mono text-[10px] text-zinc-400">
                      {trail.engineTag[lang]} · {trail.clueNote[lang]}
                    </p>
                  </div>
                  <ExternalLink
                    className="h-3.5 w-3.5 shrink-0 text-amber-400/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-amber-300"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SUB-VAULT I & II MILESTONE REWARD SCROLLS (RIGHT ABOVE CANDY SHOP GLASS) */}
        {seals.heart && (
          <HeartScrollReward lang={lang} masterHeartKey={masterHeartKey} />
        )}
        {seals.hand && (
          <HandScrollReward lang={lang} masterHandKey={masterHandKey} />
        )}

        {/* PART C: ARMORED-GLASS "CANDY SHOP" VAULT SHOWCASE */}
        <section className="mt-10 print:hidden" aria-labelledby="sanctum-candy-heading">
          <div className="flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h2
                id="sanctum-candy-heading"
                className="font-display text-2xl font-semibold text-amber-100 sm:text-3xl"
              >
                {copy.candyHeading}
              </h2>
              <p className="mt-1 text-xs text-zinc-300 sm:text-sm">{copy.candySub}</p>
            </div>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter Vault Treasures"
            className="mt-5 flex flex-wrap gap-2 border-y border-white/10 py-3.5"
          >
            {FILTER_ORDER.map((filterId) => {
              const isActive = activeFilter === filterId;
              return (
                <button
                  key={filterId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filterId)}
                  className={`rounded border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'border-amber-300 bg-amber-400 text-zinc-950'
                      : 'border-white/15 bg-[#0D1016] text-zinc-300 hover:border-amber-400/50 hover:text-amber-100'
                  }`}
                >
                  {copy.filters[filterId]}
                </button>
              );
            })}
          </div>

          {/* Sealed Armored Glass / Unlocked Vault Showcase Frame */}
          <div
            className={`relative mt-6 overflow-hidden rounded-lg border p-5 sm:p-6 ${
              allThreeUnlocked
                ? 'border-amber-400/60 bg-[#0A0C11]/92 shadow-[0_0_40px_rgba(229,184,92,0.14)]'
                : 'sanctum-armored-glass border-slate-500/40 bg-[#0A0D14]/88'
            }`}
          >
            {/* Armored Glass Top Seal Banner */}
            <div
              className={`mb-6 flex flex-col gap-2 rounded border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                allThreeUnlocked
                  ? 'border-amber-400/60 bg-amber-500/15 text-amber-100'
                  : candyBanner.isPartial
                    ? 'border-amber-400/55 bg-gradient-to-r from-[#1A0D12]/95 via-[#130E0A]/95 to-[#0A0D14]/95 text-amber-100'
                    : 'border-amber-500/35 bg-[#07090F]/92 text-amber-100'
              }`}
            >
              <div className="flex items-start gap-3">
                <span className="mt-0.5 shrink-0 text-amber-300" aria-hidden="true">
                  {allThreeUnlocked || candyBanner.isPartial ? (
                    <Unlock className="h-4 w-4" />
                  ) : (
                    <Lock className="h-4 w-4" />
                  )}
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">{candyBanner.title}</p>
                  <p className="mt-0.5 text-xs text-zinc-300">{candyBanner.subtitle}</p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-[11px] font-semibold tracking-wider text-amber-300 uppercase tabular-nums">
                {filteredTreasures.length} / {SANCTUM_TOTAL_SKUS} SKUs
              </span>
            </div>

            {filteredTreasures.length === 0 ? (
              <p className="py-12 text-center text-sm text-zinc-400">
                {copy.noFilterMatches}
              </p>
            ) : (
              <div className="space-y-8">
                {SHELF_ORDER.map((category) => {
                  const items = groupedTreasures[category];
                  if (items.length === 0) return null;
                  const sectionHeader = copy.sectionHeaders[category];

                  return (
                    <div key={category}>
                      <div className="mb-3.5 flex flex-col gap-1 border-b border-white/10 pb-2.5 sm:flex-row sm:items-end sm:justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            {renderShelfIcon(category)}
                            <h3 className="font-display text-lg font-semibold text-white">
                              {sectionHeader.title}
                            </h3>
                          </div>
                          <p className="mt-0.5 text-xs text-zinc-400">
                            {sectionHeader.subtitle}
                          </p>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-amber-300/90 tabular-nums">
                          {sectionHeader.badge}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                        {items.map((sku) => (
                          <article
                            key={sku.id}
                            className={`flex flex-col justify-between rounded border p-4 transition-colors ${
                              sku.isMythic
                                ? 'border-amber-400/55 bg-gradient-to-b from-[#1B150B]/95 to-[#0D0E13]/95'
                                : 'border-white/12 bg-[#0E1118]/92 hover:border-amber-400/40'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-[10px] tracking-wider text-zinc-400">
                                  {sku.skuCode}
                                </span>
                                <span
                                  className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                                    sku.isMythic
                                      ? 'border-amber-300/70 bg-amber-400/20 text-amber-200'
                                      : 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                                  }`}
                                >
                                  {sku.isMythic ? '👑 ' : ''}
                                  {copy.remainingLabel(sku.remainingStock, sku.totalStock)}
                                </span>
                              </div>

                              <p className="mt-2 font-mono text-[10px] tracking-wide text-amber-300/80 uppercase">
                                {sku.subGroup[lang]}
                              </p>
                              <h4 className="mt-1 font-display text-sm font-semibold leading-snug text-white">
                                {sku.title[lang]}
                              </h4>
                              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                                {sku.subtitle[lang]}
                              </p>
                            </div>

                            <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                              <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px] text-zinc-300">
                                <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5">
                                  {copy.fulfillmentTags[sku.fulfillment]}
                                </span>
                                <span className="rounded border border-white/10 bg-white/5 px-1.5 py-0.5">
                                  {copy.langTags[sku.language]}
                                </span>
                              </div>

                              <button
                                type="button"
                                disabled={!allThreeUnlocked}
                                onClick={() => {
                                  setSelectedSku(sku);
                                  setClaimResult(null);
                                }}
                                className={`shrink-0 rounded px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                                  allThreeUnlocked
                                    ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300 cursor-pointer'
                                    : 'border border-white/12 bg-white/5 text-zinc-500 cursor-not-allowed'
                                }`}
                              >
                                {allThreeUnlocked ? copy.selectToClaim : copy.lockedItemBtn}
                              </button>
                            </div>
                          </article>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* ALWAYS-INCLUDED VAULT BREAKER PRESTIGE PACK (UNLIMITED) */}
          <div className="mt-8 rounded-lg border border-amber-400/50 bg-gradient-to-br from-[#19140B]/95 via-[#0E0F14]/95 to-[#0A0C12]/95 p-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded border border-amber-400/50 bg-amber-400/15 text-amber-300">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold tracking-[0.16em] text-amber-300 uppercase">
                    🏆 {copy.prestigeBadge}
                  </p>
                  <h3 className="font-display text-xl font-semibold text-white">
                    {copy.prestigeHeading}
                  </h3>
                </div>
              </div>
              <Sparkles className="hidden h-5 w-5 text-amber-300/80 sm:block" aria-hidden="true" />
            </div>

            <p className="mt-3 max-w-3xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
              {copy.prestigeSub}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {copy.prestigeItems.map((item, idx) => (
                <div
                  key={item.title}
                  className="rounded border border-amber-500/25 bg-[#090B10]/88 p-4"
                >
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-amber-400">
                    0{idx + 1} · PRESTIGE
                  </p>
                  <h4 className="mt-1 font-display text-sm font-semibold text-amber-100">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Legal & Safety Footnote */}
        <footer className="mt-8 border-t border-white/10 pt-5 text-center font-mono text-[11px] text-zinc-500 print:hidden">
          {copy.footerLegalNote}
        </footer>
      </div>

      {/* Inline Claim Staging Sub-Modal (Only accessible once all 3 Engine Keys are unlocked) */}
      {selectedSku && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm print:hidden">
          <div className="w-full max-w-md rounded-lg border border-amber-400/55 bg-[#0C0E14] p-6 text-zinc-100 shadow-2xl">
            {claimResult ? (
              <div>
                <div className="flex items-center gap-2.5 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    {copy.claimDoneTitle}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-300">
                  {copy.claimDoneBody}
                </p>
                <div className="mt-4 rounded border border-amber-400/40 bg-[#07080C] p-3.5">
                  <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
                    {selectedSku.skuCode} · {selectedSku.title[lang]}
                  </p>
                  <p className="mt-2 font-mono text-xs text-zinc-400">{copy.claimRefLabel}</p>
                  <p className="mt-0.5 font-mono text-base font-bold tracking-widest text-amber-300">
                    {claimResult.referenceCode}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSku(null);
                    setClaimResult(null);
                  }}
                  className="mt-5 w-full rounded bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300 cursor-pointer"
                >
                  {copy.claimCancelBtn}
                </button>
              </div>
            ) : (
              <form onSubmit={handleStageClaim}>
                <p className="font-mono text-[10px] tracking-wider text-amber-300 uppercase">
                  {selectedSku.skuCode}
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-white">
                  {copy.claimModalTitle}
                </h3>
                <p className="mt-1 text-xs font-medium text-amber-200">
                  {selectedSku.title[lang]}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                  {copy.claimModalSub}
                </p>

                <div className="mt-4 space-y-3">
                  <div>
                    <label
                      htmlFor="sanctum-claim-name"
                      className="block font-mono text-[11px] font-semibold text-zinc-300"
                    >
                      {copy.claimNameLabel}
                    </label>
                    <input
                      id="sanctum-claim-name"
                      type="text"
                      required
                      value={claimName}
                      onChange={(e) => setClaimName(e.target.value)}
                      placeholder={copy.claimNamePlaceholder}
                      className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="sanctum-claim-email"
                      className="block font-mono text-[11px] font-semibold text-zinc-300"
                    >
                      {copy.claimEmailLabel}
                    </label>
                    <input
                      id="sanctum-claim-email"
                      type="email"
                      required
                      value={claimEmail}
                      onChange={(e) => setClaimEmail(e.target.value)}
                      placeholder={copy.claimEmailPlaceholder}
                      className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedSku(null)}
                    className="rounded border border-white/15 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5 cursor-pointer"
                  >
                    {copy.claimCancelBtn}
                  </button>
                  <button
                    type="submit"
                    disabled={claimSubmitting}
                    className="rounded bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300 cursor-pointer disabled:opacity-50"
                  >
                    {copy.claimSubmitBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
