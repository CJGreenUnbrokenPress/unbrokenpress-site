/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  CreditCard,
  Crown,
  ExternalLink,
  Flame,
  FlaskConical,
  Globe,
  Hammer,
  Headphones,
  Lock,
  MapPin,
  Moon,
  ShieldCheck,
  Sparkles,
  Unlock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  BrainShardSlotId,
  computeGrandVaultProof,
  DEFAULT_SANCTUM_FORTUNE_STATE,
  fetchLiveSanctumInventory,
  HandShardSlotId,
  HeartShardSlotId,
  loadMidwayMasterBypasses,
  loadSanctumState,
  SANCTUM_COPY,
  SANCTUM_LEDGER_URL,
  SANCTUM_PORTAL_TRAILS,
  SANCTUM_TOTAL_SKUS,
  SANCTUM_TREASURES,
  SanctumBrainShardsState,
  SanctumClaimResult,
  SanctumEngineId,
  SanctumFilterId,
  SanctumFortuneState,
  SanctumHandShardsState,
  SanctumHeartShardsState,
  SanctumLang,
  SanctumLiveInventoryItem,
  SanctumPersistedState,
  SanctumShelfCategory,
  SanctumShippingAddress,
  SanctumTreasureSku,
  saveSanctumState,
  submitSanctumLiveClaim,
  verifySanctumEngineKey,
} from '../data/sanctumData';
import { SanctumMusicBoxEngine } from '../utils/sanctumAudio';
import { SanctumCrtTv } from './SanctumCrtTv';
import { GoldenAcornSeerSealBadge, SanctumFortuneSeer } from './SanctumFortuneSeer';
import { HeartForgeDrawer } from './HeartForgeDrawer';
import { HeartScrollReward } from './HeartScrollReward';
import { HandForgeDrawer } from './HandForgeDrawer';
import { HandScrollReward } from './HandScrollReward';
import { BrainForgeDrawer } from './BrainForgeDrawer';
import { BrainScrollReward } from './BrainScrollReward';
import { VaultBreakerTrophyGenerator } from './VaultBreakerTrophyGenerator';
import {
  SanctumArchKeystoneEmblem,
  SanctumCrownMiniIcon,
  SanctumDoorVeins,
  SanctumEngineIcon,
  SanctumGiftChestMiniIcon,
  SanctumRealmTrailIcon,
  SanctumTripleKeyArchCrest,
  SanctumTrophyMiniIcon,
} from './ForgeIcons';

interface SanctumModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialExpandSeer?: boolean;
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
    doorClass: string;
    accentHex: string;
    glowHex: string;
    accentText: string;
    buttonBg: string;
    medallionRing: string;
    shardFilled: string;
    riftVars: React.CSSProperties;
  }
> = {
  heart: {
    doorClass: 'engine-heart sanctum-door-heart',
    accentHex: '#E11D48',
    glowHex: '#FB7185',
    accentText: 'text-[#FB7185]',
    buttonBg: 'bg-[#E11D48] hover:bg-[#F43F5E] text-rose-50',
    medallionRing:
      'border-[#FB7185]/75 bg-[radial-gradient(circle_at_center,rgba(225,29,72,0.32),rgba(17,8,12,0.96))] shadow-[0_0_24px_rgba(225,29,72,0.34),inset_0_0_14px_rgba(251,113,133,0.22)]',
    shardFilled: 'bg-[#FB7185] border-[#FFE4E6] shadow-[0_0_8px_rgba(251,113,133,0.85)]',
    riftVars: {
      '--rift-core': '#FFE4E6',
      '--rift-outer': 'rgba(225, 29, 72, 0.45)',
    } as React.CSSProperties,
  },
  hand: {
    doorClass: 'engine-hands sanctum-door-hand',
    accentHex: '#D97706',
    glowHex: '#FBBF24',
    accentText: 'text-[#FBBF24]',
    buttonBg: 'bg-[#D97706] hover:bg-[#F59E0B] text-zinc-950',
    medallionRing:
      'border-[#FBBF24]/75 bg-[radial-gradient(circle_at_center,rgba(217,119,6,0.34),rgba(18,12,6,0.96))] shadow-[0_0_24px_rgba(217,119,6,0.36),inset_0_0_14px_rgba(251,191,36,0.24)]',
    shardFilled: 'bg-[#FBBF24] border-[#FEF3C7] shadow-[0_0_8px_rgba(251,191,36,0.85)]',
    riftVars: {
      '--rift-core': '#FEF3C7',
      '--rift-outer': 'rgba(217, 119, 6, 0.48)',
    } as React.CSSProperties,
  },
  brain: {
    doorClass: 'engine-brain sanctum-door-brain',
    accentHex: '#0284C7',
    glowHex: '#22D3EE',
    accentText: 'text-[#22D3EE]',
    buttonBg: 'bg-[#0284C7] hover:bg-[#0EA5E9] text-white',
    medallionRing:
      'border-[#22D3EE]/75 bg-[radial-gradient(circle_at_center,rgba(2,132,199,0.34),rgba(6,16,28,0.96))] shadow-[0_0_24px_rgba(2,132,199,0.38),inset_0_0_14px_rgba(34,211,238,0.24)]',
    shardFilled: 'bg-[#22D3EE] border-[#CFFAFE] shadow-[0_0_8px_rgba(34,211,238,0.85)]',
    riftVars: {
      '--rift-core': '#CFFAFE',
      '--rift-outer': 'rgba(2, 132, 199, 0.5)',
    } as React.CSSProperties,
  },
};

const EMPTY_SHIPPING: SanctumShippingAddress = {
  recipientName: '',
  street1: '',
  street2: '',
  city: '',
  state: '',
  zip: '',
};

function readVerifyProofFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash || '';
  const queryIndex = hash.indexOf('?');
  if (queryIndex === -1) return null;
  const params = new URLSearchParams(hash.slice(queryIndex + 1));
  const raw = (params.get('verify') || '').trim().toUpperCase();
  return /^[A-F0-9]{8,24}$/.test(raw) ? raw : null;
}

export const SanctumModal: React.FC<SanctumModalProps> = ({
  isOpen,
  onClose,
  initialExpandSeer = false,
}) => {
  const [lang, setLang] = useState<SanctumLang>('en');
  const [calmLights, setCalmLights] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [audioEnabled, setAudioEnabled] = useState<boolean>(false);
  const [audioExplicitlyMuted, setAudioExplicitlyMuted] = useState<boolean>(false);
  const [seerExpanded, setSeerExpanded] = useState<boolean>(initialExpandSeer);

  const [persisted, setPersisted] = useState<SanctumPersistedState>(() =>
    typeof window === 'undefined'
      ? {
          seals: { heart: false, hand: false, brain: false },
          heartShards: { slot1: '', slot2: '', slot3: '' },
          masterHeartKey: null,
          handShards: { slot1: '', slot2: '', slot3: '' },
          masterHandKey: null,
          brainShards: { slot1: '', slot2: '', slot3: '' },
          masterBrainKey: null,
          canonName: '',
          claimedByProof: {},
          sandboxStockOverrides: {},
          fortuneState: { ...DEFAULT_SANCTUM_FORTUNE_STATE },
        }
      : loadSanctumState()
  );

  const [activeForgeDrawer, setActiveForgeDrawer] = useState<'heart' | 'hand' | 'brain' | null>(
    null
  );
  const [heartFusing, setHeartFusing] = useState<boolean>(false);
  const [handFusing, setHandFusing] = useState<boolean>(false);
  const [brainFusing, setBrainFusing] = useState<boolean>(false);
  const [grandUnlocking, setGrandUnlocking] = useState<boolean>(false);
  const [grandProof, setGrandProof] = useState<string>('');
  const [verifiedHashProof, setVerifiedHashProof] = useState<string | null>(null);

  const [liveStock, setLiveStock] = useState<Record<string, number> | null>(null);
  const [liveItems, setLiveItems] = useState<Record<string, SanctumLiveInventoryItem> | null>(
    null
  );
  const [liveLedgerConnected, setLiveLedgerConnected] = useState<boolean>(false);
  const [inventoryLoading, setInventoryLoading] = useState<boolean>(false);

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
  const [shipping, setShipping] = useState<SanctumShippingAddress>(EMPTY_SHIPPING);
  const [claimSubmitting, setClaimSubmitting] = useState<boolean>(false);
  const [claimError, setClaimError] = useState<string>('');
  const [claimResult, setClaimResult] = useState<SanctumClaimResult | null>(null);

  const audioEngineRef = useRef<SanctumMusicBoxEngine | null>(null);
  const heartFusionTimerRef = useRef<number | null>(null);
  const handFusionTimerRef = useRef<number | null>(null);
  const brainFusionTimerRef = useRef<number | null>(null);
  const grandUnlockTimerRef = useRef<number | null>(null);
  const prevAllThreeRef = useRef<boolean>(false);
  const vaultOpenedPingSentRef = useRef<boolean>(false);

  const copy = SANCTUM_COPY[lang];
  const {
    seals,
    heartShards,
    masterHeartKey,
    handShards,
    masterHandKey,
    brainShards,
    masterBrainKey,
    canonName,
    claimedByProof,
    sandboxStockOverrides,
    fortuneState,
  } = persisted;

  const isLiveLedgerMode = Boolean(SANCTUM_LEDGER_URL);
  const unlockedCount =
    (seals.heart ? 1 : 0) + (seals.hand ? 1 : 0) + (seals.brain ? 1 : 0);
  const allThreeUnlocked = unlockedCount === 3;
  const existingClaimForProof = grandProof ? claimedByProof[grandProof] : undefined;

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

  const [crownBypasses, setCrownBypasses] = useState<Record<SanctumEngineId, boolean>>(() =>
    typeof window === 'undefined'
      ? { heart: false, hand: false, brain: false }
      : loadMidwayMasterBypasses()
  );

  useEffect(() => {
    const syncFromStorage = () => {
      setPersisted(loadSanctumState());
      setCrownBypasses(loadMidwayMasterBypasses());
    };
    if (isOpen) {
      syncFromStorage();
    }
    window.addEventListener('unbroken:masterBypassUnlocked', syncFromStorage);
    window.addEventListener('storage', syncFromStorage);
    return () => {
      window.removeEventListener('unbroken:masterBypassUnlocked', syncFromStorage);
      window.removeEventListener('storage', syncFromStorage);
    };
  }, [isOpen]);

  useEffect(() => {
    let focusTimerId: number | null = null;
    const focusCanonicalSeer = () => {
      setSeerExpanded(true);
      if (focusTimerId !== null) {
        window.clearTimeout(focusTimerId);
      }
      focusTimerId = window.setTimeout(() => {
        focusTimerId = null;
        const sectionEl = document.getElementById('sanctum-barn-midway-seer');
        sectionEl?.scrollIntoView({
          behavior: calmLights ? 'auto' : 'smooth',
          block: 'center',
        });
        const focusTarget =
          (document.getElementById('sanctum-seer-drop-btn') as HTMLElement | null) ||
          sectionEl;
        focusTarget?.focus({ preventScroll: true });
      }, 140);
    };

    if (isOpen && initialExpandSeer) {
      focusCanonicalSeer();
    }

    const onOpenSeerEvent = () => {
      if (isOpen) {
        focusCanonicalSeer();
      }
    };
    window.addEventListener('unbroken:openSanctumSeer', onOpenSeerEvent);
    return () => {
      if (focusTimerId !== null) {
        window.clearTimeout(focusTimerId);
      }
      window.removeEventListener('unbroken:openSanctumSeer', onOpenSeerEvent);
    };
  }, [calmLights, initialExpandSeer, isOpen]);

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

  const triggerBrainFusionCelebration = useCallback(() => {
    if (!calmLights) {
      setBrainFusing(true);
      if (brainFusionTimerRef.current !== null) {
        window.clearTimeout(brainFusionTimerRef.current);
      }
      brainFusionTimerRef.current = window.setTimeout(() => {
        setBrainFusing(false);
        brainFusionTimerRef.current = null;
      }, 2400);
    }

    if (!audioExplicitlyMuted) {
      if (!audioEngineRef.current) {
        audioEngineRef.current = new SanctumMusicBoxEngine();
      }
      audioEngineRef.current.playBrainSynapseChord();
    }
  }, [audioExplicitlyMuted, calmLights]);

  const triggerGrandUnlockCeremony = useCallback(() => {
    if (!calmLights) {
      setGrandUnlocking(true);
      if (grandUnlockTimerRef.current !== null) {
        window.clearTimeout(grandUnlockTimerRef.current);
      }
      grandUnlockTimerRef.current = window.setTimeout(() => {
        setGrandUnlocking(false);
        grandUnlockTimerRef.current = null;
      }, 2800);
    }

    if (!audioExplicitlyMuted) {
      if (!audioEngineRef.current) {
        audioEngineRef.current = new SanctumMusicBoxEngine();
      }
      audioEngineRef.current.playGrandTriadChord();
    }
  }, [audioExplicitlyMuted, calmLights]);

  // Compute composite Grand Vault Proof whenever all 3 engines are unlocked
  useEffect(() => {
    let cancelled = false;
    if (!allThreeUnlocked) {
      setGrandProof('');
      prevAllThreeRef.current = false;
      return;
    }

    const heartSource = (masterHeartKey || 'HEART-SEAL').trim().toUpperCase();
    const handSource = (masterHandKey || 'HAND-SEAL').trim().toUpperCase();
    const brainSource = (masterBrainKey || 'BRAIN-SEAL').trim().toUpperCase();

    computeGrandVaultProof(heartSource, handSource, brainSource).then((digest) => {
      if (!cancelled) {
        setGrandProof(digest);
      }
    });

    if (!prevAllThreeRef.current && isOpen) {
      triggerGrandUnlockCeremony();
    }
    prevAllThreeRef.current = true;

    return () => {
      cancelled = true;
    };
  }, [
    allThreeUnlocked,
    isOpen,
    masterBrainKey,
    masterHandKey,
    masterHeartKey,
    triggerGrandUnlockCeremony,
  ]);

  // One-time silent notification ping when all three verified Master Engine Keys are unlocked
  useEffect(() => {
    if (!allThreeUnlocked || !SANCTUM_LEDGER_URL) return;

    const verifiedHeartMasterKey = (masterHeartKey || '').trim().toUpperCase();
    const verifiedHandMasterKey = (masterHandKey || '').trim().toUpperCase();
    const verifiedBrainMasterKey = (masterBrainKey || '').trim().toUpperCase();
    if (!verifiedHeartMasterKey || !verifiedHandMasterKey || !verifiedBrainMasterKey) return;
    if (vaultOpenedPingSentRef.current) return;

    try {
      if (window.sessionStorage.getItem('sanctum_open_pinged') === '1') {
        vaultOpenedPingSentRef.current = true;
        return;
      }
      window.sessionStorage.setItem('sanctum_open_pinged', '1');
    } catch {
      // Ignore storage access errors in strict privacy modes; ref still prevents duplicate pings
    }

    vaultOpenedPingSentRef.current = true;

    fetch(SANCTUM_LEDGER_URL, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        action: 'vault_opened',
        heartKey: verifiedHeartMasterKey,
        handKey: verifiedHandMasterKey,
        brainKey: verifiedBrainMasterKey,
      }),
    }).catch(() => {
      // Silent background alert — never surface network errors to the solver
    });
  }, [allThreeUnlocked, masterBrainKey, masterHandKey, masterHeartKey]);

  // Read optional ?verify=<PROOF> from scanned Trophy QR code & hydrate live Apps Script inventory
  useEffect(() => {
    if (!isOpen) return;
    setVerifiedHashProof(readVerifyProofFromHash());

    if (!SANCTUM_LEDGER_URL) {
      setLiveLedgerConnected(false);
      return;
    }
    let cancelled = false;
    setInventoryLoading(true);
    fetchLiveSanctumInventory().then((inv) => {
      if (!cancelled) {
        if (inv.ok && inv.stock) {
          setLiveStock(inv.stock);
          if (inv.items) setLiveItems(inv.items);
          setLiveLedgerConnected(true);
        } else {
          setLiveLedgerConnected(false);
        }
        setInventoryLoading(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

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
          setClaimError('');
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
      if (brainFusionTimerRef.current !== null) {
        window.clearTimeout(brainFusionTimerRef.current);
      }
      if (grandUnlockTimerRef.current !== null) {
        window.clearTimeout(grandUnlockTimerRef.current);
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

  const handleCrtRotaryClick = useCallback(() => {
    if (!audioEnabled) return;
    if (!audioEngineRef.current) {
      audioEngineRef.current = new SanctumMusicBoxEngine();
    }
    audioEngineRef.current.playRotaryClick();
  }, [audioEnabled]);

  const handleCrtDuckSqueak = useCallback(() => {
    if (audioExplicitlyMuted) return;
    if (!audioEngineRef.current) {
      audioEngineRef.current = new SanctumMusicBoxEngine();
    }
    audioEngineRef.current.playRubberDuckSqueak();
  }, [audioExplicitlyMuted]);

  const handleSeerAcornDropSound = useCallback(() => {
    if (audioExplicitlyMuted) return;
    if (!audioEngineRef.current) {
      audioEngineRef.current = new SanctumMusicBoxEngine();
    }
    audioEngineRef.current.playSeerAcornDrop();
  }, [audioExplicitlyMuted]);

  const handleSeerGoldenChimeSound = useCallback(() => {
    if (audioExplicitlyMuted) return;
    if (!audioEngineRef.current) {
      audioEngineRef.current = new SanctumMusicBoxEngine();
    }
    audioEngineRef.current.playSeerGoldenChime();
  }, [audioExplicitlyMuted]);

  const handleUpdateFortuneState = useCallback(
    (nextFortuneState: SanctumFortuneState) => {
      updatePersisted((prev) => ({
        ...prev,
        fortuneState: nextFortuneState,
      }));
    },
    [updatePersisted]
  );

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
      const normalizedMasterKey = mintedMasterKey.trim().toUpperCase();
      updatePersisted((prev) => ({
        ...prev,
        seals: { ...prev.seals, heart: true },
        masterHeartKey: normalizedMasterKey,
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
      const normalizedMasterKey = mintedMasterKey.trim().toUpperCase();
      updatePersisted((prev) => ({
        ...prev,
        seals: { ...prev.seals, hand: true },
        masterHandKey: normalizedMasterKey,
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

  const handleBrainShardValidChange = useCallback(
    (slotId: BrainShardSlotId, normalizedShard: string) => {
      updatePersisted((prev) => {
        const nextShards: SanctumBrainShardsState = {
          ...prev.brainShards,
          [slotId]: normalizedShard,
        };
        return {
          ...prev,
          brainShards: nextShards,
        };
      });
    },
    [updatePersisted]
  );

  const handleForgeMasterBrainSuccess = useCallback(
    (mintedMasterKey: string) => {
      const normalizedMasterKey = mintedMasterKey.trim().toUpperCase();
      updatePersisted((prev) => ({
        ...prev,
        seals: { ...prev.seals, brain: true },
        masterBrainKey: normalizedMasterKey,
      }));
      setFeedback((prev) => ({
        ...prev,
        brain: {
          kind: 'ok',
          text:
            lang === 'en'
              ? "Master Brain Key forged! Sub-Vault III Room C105 Architect's Scroll unlocked below."
              : '¡Llave Maestra de la Mente forjada! Pergamino de la Sub-Bóveda III desbloqueado abajo.',
        },
      }));
      triggerBrainFusionCelebration();
    },
    [lang, triggerBrainFusionCelebration, updatePersisted]
  );

  const handleCanonNameChange = useCallback(
    (nextName: string) => {
      updatePersisted((prev) => ({
        ...prev,
        canonName: nextName,
      }));
    },
    [updatePersisted]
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
              ? result.masterHeartKey.trim().toUpperCase()
              : prev.masterHeartKey,
          masterHandKey:
            engine === 'hand' && result.masterHandKey
              ? result.masterHandKey.trim().toUpperCase()
              : prev.masterHandKey,
          masterBrainKey:
            engine === 'brain' && result.masterBrainKey
              ? result.masterBrainKey.trim().toUpperCase()
              : prev.masterBrainKey,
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
                  : engine === 'brain' && result.mode === 'master-brain-key'
                    ? lang === 'en'
                      ? 'Master Brain Key re-verified! Brain Engine Seal unlocked.'
                      : '¡Llave Maestra de la Mente verificada! Sello del Motor del Cerebro abierto.'
                    : socketCopy.successMsg,
          },
        }));
        if (engine === 'heart') {
          triggerHeartFusionCelebration();
        } else if (engine === 'hand') {
          triggerHandFusionCelebration();
        } else if (engine === 'brain') {
          triggerBrainFusionCelebration();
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
      triggerBrainFusionCelebration,
      triggerHandFusionCelebration,
      triggerHeartFusionCelebration,
      updatePersisted,
      verifying,
    ]
  );

  const getSkuRemaining = useCallback(
    (sku: SanctumTreasureSku): number => {
      const liveItem = liveItems?.[sku.id];
      if (liveItem && typeof liveItem.remaining === 'number') {
        return Math.max(0, liveItem.remaining);
      }
      if (liveStock && typeof liveStock[sku.id] === 'number') {
        return Math.max(0, liveStock[sku.id]);
      }
      if (typeof sandboxStockOverrides[sku.id] === 'number') {
        return Math.max(0, sandboxStockOverrides[sku.id]);
      }
      return sku.remainingStock;
    },
    [liveItems, liveStock, sandboxStockOverrides]
  );

  const getSkuTotalStock = useCallback(
    (sku: SanctumTreasureSku): number => {
      const liveItem = liveItems?.[sku.id];
      if (liveItem && typeof liveItem.maxStock === 'number' && liveItem.maxStock > 0) {
        return liveItem.maxStock;
      }
      return sku.totalStock;
    },
    [liveItems]
  );

  const getSkuTitle = useCallback(
    (sku: SanctumTreasureSku): string => {
      const liveTitle = liveItems?.[sku.id]?.title?.trim();
      if (liveTitle) return liveTitle;
      return sku.title[lang];
    },
    [lang, liveItems]
  );

  const totalRemainingClaims = useMemo(
    () => SANCTUM_TREASURES.reduce((acc, item) => acc + getSkuRemaining(item), 0),
    [getSkuRemaining]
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

  const handleOpenClaimDrawer = useCallback(
    (sku: SanctumTreasureSku) => {
      setSelectedSku(sku);
      setClaimName(canonName);
      setClaimEmail('');
      setShipping(EMPTY_SHIPPING);
      setClaimError('');
      setClaimResult(null);
    },
    [canonName]
  );

  const handleSubmitClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSku || claimSubmitting || !allThreeUnlocked || !grandProof) return;

    const currentRemaining = getSkuRemaining(selectedSku);
    if (currentRemaining <= 0) {
      setClaimError(
        lang === 'en'
          ? 'This treasure has already been claimed in Wave 1. Please choose another item.'
          : 'Este tesoro ya fue reclamado en la Fase 1. Por favor elige otro artículo.'
      );
      return;
    }

    if (existingClaimForProof) {
      setClaimError(
        lang === 'en'
          ? 'This 3-Key set has already locked its 1 Wave 1 treasure claim.'
          : 'Este conjunto de 3 llaves ya registró su único reclamo de la Fase 1.'
      );
      return;
    }

    const requiresUsShipping = selectedSku.fulfillment === 'us-shipping';
    const shippingAddress: string = requiresUsShipping
      ? [
          shipping.recipientName.trim(),
          shipping.street1.trim(),
          shipping.street2.trim(),
          `${shipping.city.trim()}, ${shipping.state.trim().toUpperCase()} ${shipping.zip.trim()}`.trim(),
        ]
          .filter(Boolean)
          .join(', ')
      : 'Digital';

    const heartKey = (masterHeartKey || 'HEART-SEAL').trim().toUpperCase();
    const handKey = (masterHandKey || 'HAND-SEAL').trim().toUpperCase();
    const brainKey = (masterBrainKey || 'BRAIN-SEAL').trim().toUpperCase();

    setClaimSubmitting(true);
    setClaimError('');

    const resolvedSkuTitle = getSkuTitle(selectedSku);

    const result = await submitSanctumLiveClaim({
      action: 'claim',
      skuId: selectedSku.id,
      skuTitle: resolvedSkuTitle,
      heartKey,
      handKey,
      brainKey,
      grandProof,
      email: claimEmail.trim(),
      canonName: claimName.trim(),
      shippingAddress,
      lang,
    });

    setClaimSubmitting(false);

    if (!result.submitted) {
      setClaimError(
        result.errorMessage ||
          (lang === 'en'
            ? 'Unable to lock your claim right now. Please try again.'
            : 'No se pudo registrar tu reclamo ahora. Inténtalo de nuevo.')
      );
      return;
    }

    const nextRemaining =
      typeof result.remaining === 'number'
        ? Math.max(0, result.remaining)
        : Math.max(0, currentRemaining - 1);

    if (isLiveLedgerMode) {
      setLiveLedgerConnected(true);
      setLiveStock((prev) => ({
        ...(prev || {}),
        [selectedSku.id]: nextRemaining,
      }));
      setLiveItems((prev) => ({
        ...(prev || {}),
        [selectedSku.id]: {
          ...(prev?.[selectedSku.id] || {}),
          remaining: nextRemaining,
        },
      }));
      fetchLiveSanctumInventory().then((inv) => {
        if (inv.ok && inv.stock) {
          setLiveStock(inv.stock);
          if (inv.items) setLiveItems(inv.items);
        }
      });
    }

    updatePersisted((prev) => ({
      ...prev,
      canonName: claimName.trim() || prev.canonName,
      claimedByProof: {
        ...prev.claimedByProof,
        [grandProof]: {
          skuId: selectedSku.id,
          skuTitle: resolvedSkuTitle,
          grandProof,
          canonName: claimName.trim() || prev.canonName,
          claimedAt: new Date().toISOString(),
          mode: result.mode,
        },
      },
      sandboxStockOverrides: isLiveLedgerMode
        ? prev.sandboxStockOverrides
        : {
            ...prev.sandboxStockOverrides,
            [selectedSku.id]: nextRemaining,
          },
    }));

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
      id="sanctum"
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
            <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-amber-400/45 bg-[#120F0A]">
              <SanctumTripleKeyArchCrest className="h-5 w-5" />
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
      <div className="relative z-10 mx-auto max-w-[1240px] px-4 pt-8 pb-28 sm:px-6 lg:px-8 lg:pt-10 lg:pb-28">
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
                {SANCTUM_TOTAL_SKUS} {lang === 'en' ? 'Sanctum Archive SKUs' : 'SKUs del Archivo Sanctum'} · {totalRemainingClaims}{' '}
                {lang === 'en' ? 'Wave 1 Claims Remaining' : 'Reclamos Fase 1 Disponibles'}
              </span>
              <span aria-hidden="true" className="text-zinc-600">
                |
              </span>
              <span
                className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold ${
                  isLiveLedgerMode
                    ? inventoryLoading
                      ? 'text-sky-300'
                      : liveLedgerConnected
                        ? 'text-emerald-300'
                        : 'text-amber-300'
                    : 'text-sky-300'
                }`}
              >
                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                {isLiveLedgerMode
                  ? inventoryLoading
                    ? lang === 'en'
                      ? 'Syncing Live Ledger…'
                      : 'Sincronizando Registro…'
                    : liveLedgerConnected
                      ? lang === 'en'
                        ? 'Live Apps Script Ledger'
                        : 'Registro en Vivo Activo'
                      : lang === 'en'
                        ? 'Live Ledger Offline'
                        : 'Registro sin Conexión'
                  : lang === 'en'
                    ? 'Sandbox / Preview Verification Mode'
                    : 'Modo Sandbox / Vista Previa de Verificación'}
              </span>
              {fortuneState.goldenAcornSeal && (
                <>
                  <span aria-hidden="true" className="text-zinc-600">
                    |
                  </span>
                  <GoldenAcornSeerSealBadge lang={lang} compact />
                </>
              )}
            </div>

            {/* Scanned Trophy QR Code Archival Verification Notice */}
            {verifiedHashProof && (
              <div className="mt-3 flex flex-wrap items-center gap-2 rounded border border-emerald-400/45 bg-emerald-950/35 px-3.5 py-2 text-xs text-emerald-100">
                <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                <span>
                  {lang === 'en'
                    ? `QR Trophy Proof Detected: UNBROKEN-3E-${verifiedHashProof}`
                    : `Prueba de Trofeo QR Detectada: UNBROKEN-3E-${verifiedHashProof}`}
                </span>
                {grandProof && grandProof === verifiedHashProof && (
                  <span className="rounded border border-emerald-400/50 bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold text-emerald-200 uppercase">
                    {lang === 'en' ? 'Matches This Browser Vault' : 'Coincide con Esta Bóveda'}
                  </span>
                )}
              </div>
            )}
          </div>

          {/* Corner 3-Channel Bakelite & Brass Studio Monitor (Retina Procedural Canvas) */}
          <SanctumCrtTv
            calmLights={calmLights}
            lang={lang}
            unlockedCount={unlockedCount}
            pausedLabel={copy.crtPaused}
            onRotaryClick={handleCrtRotaryClick}
            onDuckSqueak={handleCrtDuckSqueak}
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

          <div className="relative mt-5">
            {/* Whisper-soft warm-gold ambient glow behind the 3 Engine Keyholes (warms subtly with unlockedCount) */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -inset-x-6 -inset-y-5 rounded-3xl bg-[radial-gradient(ellipse_at_center,rgba(226,184,84,0.22)_0%,rgba(212,163,64,0.08)_48%,transparent_76%)] blur-2xl transition-opacity duration-700 ${
                calmLights
                  ? unlockedCount >= 3
                    ? 'opacity-45'
                    : 'opacity-20'
                  : unlockedCount === 0
                    ? 'opacity-25'
                    : unlockedCount === 1
                      ? 'opacity-50'
                      : unlockedCount === 2
                        ? 'opacity-75'
                        : 'opacity-100'
              }`}
            />
            <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
              {(['heart', 'hand', 'brain'] as SanctumEngineId[]).map((engine) => {
                const meta = ENGINE_META[engine];
                const socketCopy = copy.sockets[engine];
                const isUnlocked = seals[engine];
                const fb = feedback[engine];
                const isHeart = engine === 'heart';
                const isHand = engine === 'hand';
                const isBrain = engine === 'brain';
                const isDrawerOpen = activeForgeDrawer === engine;
                const isFusing =
                  (isHeart && heartFusing) || (isHand && handFusing) || (isBrain && brainFusing);

                const engineShards = isHeart
                  ? heartShards
                  : isHand
                    ? handShards
                    : brainShards;
                const shardSlots = [
                  Boolean(engineShards.slot1?.trim()),
                  Boolean(engineShards.slot2?.trim()),
                  Boolean(engineShards.slot3?.trim()),
                ];
                const shardCount = isUnlocked ? 3 : shardSlots.filter(Boolean).length;

                return (
                  <div
                    key={engine}
                    onClick={() =>
                      setActiveForgeDrawer((curr) => (curr === engine ? null : engine))
                    }
                    className={`sanctum-engine-door sanctum-vault-door group/door relative flex cursor-pointer flex-col justify-between overflow-hidden ${
                      meta.doorClass
                    } ${isUnlocked ? 'sanctum-door-unlocked' : ''} ${
                      isHeart && heartFusing ? 'sanctum-kintsugi-fusion' : ''
                    } ${isHand && handFusing ? 'sanctum-anvil-fusion' : ''} ${
                      isBrain && brainFusing ? 'sanctum-brain-fusion' : ''
                    }`}
                  >
                    {/* Radiating arcane stone panel veins behind the central medallion */}
                    <SanctumDoorVeins engine={engine} unlocked={isUnlocked} />

                    {/* Celebratory Light-Rift burst when this engine's Master Key unlocks */}
                    {isFusing && !calmLights && (
                      <div aria-hidden="true" style={meta.riftVars}>
                        <div className="sanctum-light-rift-beam" />
                        <div className="sanctum-light-rift-ring" />
                      </div>
                    )}

                    <div className="relative z-10 w-full flex-1">
                      {/* Glowing Apex Keystone Crown at the top of the obsidian arch */}
                      <div className="flex flex-col items-center text-center">
                        <div className="relative mt-1 flex items-center justify-center drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
                          <SanctumArchKeystoneEmblem engine={engine} unlocked={isUnlocked} />
                        </div>

                        <p
                          className={`mt-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] uppercase ${meta.accentText}`}
                        >
                          {socketCopy.roman}
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                          {socketCopy.title}
                        </h3>

                        {/* Central Sanctum Medallion Seal */}
                        <div
                          className={`relative mt-3.5 flex h-24 w-24 items-center justify-center rounded-full border-2 transition-transform duration-200 group-hover/door:scale-[1.04] ${meta.medallionRing}`}
                          aria-hidden="true"
                        >
                          <div className="pointer-events-none absolute inset-1.5 rounded-full border border-white/10" />
                          <SanctumEngineIcon engine={engine} className={meta.accentText} />
                        </div>

                        {/* Standardized Shard Counter & Seal Status Strip */}
                        <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                          {crownBypasses[engine] && (
                            <span className="inline-flex items-center gap-1 rounded border border-yellow-300/80 bg-amber-500/20 px-2.5 py-1 font-mono text-[10px] font-bold tracking-wider text-yellow-200 uppercase shadow-[0_0_12px_rgba(251,191,36,0.35)]">
                              <SanctumCrownMiniIcon className="h-3.5 w-3.5 text-yellow-300" />
                              <span>
                                {lang === 'en' ? 'Midway Crown Bypass' : 'Corona de Feria'}
                              </span>
                            </span>
                          )}
                          <div
                            className="inline-flex items-center gap-1.5 rounded border border-white/12 bg-[#07090E]/90 px-2.5 py-1"
                            aria-label={`${shardCount} of 3 shards forged`}
                          >
                            <div className="flex items-center gap-1">
                              {shardSlots.map((filled, idx) => {
                                const lit = isUnlocked || filled;
                                return (
                                  <span
                                    key={idx}
                                    className={`h-2 w-2 rotate-45 border transition-all duration-200 ${
                                      lit
                                        ? meta.shardFilled
                                        : 'border-white/25 bg-white/10'
                                    }`}
                                  />
                                );
                              })}
                            </div>
                            <span className="font-mono text-[10px] font-bold tracking-wider text-zinc-200 tabular-nums">
                              {shardCount} / 3 {lang === 'en' ? 'SHARDS' : 'FRAGM.'}
                            </span>
                          </div>

                          <span
                            className={`inline-flex items-center gap-1 rounded border px-2 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase ${
                              isUnlocked
                                ? 'border-amber-400/75 bg-amber-400/18 text-amber-200'
                                : 'border-white/15 bg-[#07090E]/85 text-zinc-400'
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
                      </div>

                      {/* Permanent Unlock Ribbon */}
                      {isHeart && isUnlocked && (
                        <div className="mt-3.5 rounded border border-[#FB7185]/60 bg-[#E11D48]/20 px-3 py-1.5 text-center font-mono text-[10px] font-bold tracking-wider text-rose-100 uppercase">
                          {lang === 'en'
                            ? `HEART ENGINE UNLOCKED — ${unlockedCount} OF 3 SEALS OPEN`
                            : `MOTOR DEL CORAZÓN DESBLOQUEADO — ${unlockedCount} DE 3 SELLOS ABIERTOS`}
                        </div>
                      )}

                      {isHand && isUnlocked && (
                        <div className="mt-3.5 rounded border border-[#FBBF24]/70 bg-[#D97706]/22 px-3 py-1.5 text-center font-mono text-[10px] font-bold tracking-wider text-amber-100 uppercase">
                          {lang === 'en'
                            ? `HAND ENGINE UNLOCKED — ${unlockedCount} OF 3 SEALS OPEN`
                            : `MOTOR DE LA MANO DESBLOQUEADO — ${unlockedCount} DE 3 SELLOS ABIERTOS`}
                        </div>
                      )}

                      {isBrain && isUnlocked && (
                        <div className="mt-3.5 rounded border border-[#22D3EE]/70 bg-[#0284C7]/24 px-3 py-1.5 text-center font-mono text-[10px] font-bold tracking-wider text-cyan-100 uppercase">
                          {lang === 'en'
                            ? `BRAIN ENGINE UNLOCKED — ${unlockedCount} OF 3 SEALS OPEN`
                            : `MOTOR DEL CEREBRO DESBLOQUEADO — ${unlockedCount} DE 3 SELLOS ABIERTOS`}
                        </div>
                      )}

                      {/* Direct Input Form (Socket 1: HEART-…, Socket 2: HAND-…, Socket 3: BRAIN-…) */}
                      <form
                        onClick={(e) => e.stopPropagation()}
                        onSubmit={(e) => handleVerifyEngine(engine, e)}
                        className="mt-4 flex flex-col gap-2 sm:flex-row"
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
                                  : isBrain && masterBrainKey
                                    ? masterBrainKey
                                    : socketCopy.unlockedBadge
                              : socketCopy.placeholder
                          }
                          className="min-w-0 flex-1 rounded border border-white/15 bg-[#07080B]/95 px-3 py-2 font-mono text-xs text-white placeholder:text-zinc-500 focus:border-amber-400/80 focus:outline-none disabled:opacity-65"
                        />
                        <button
                          type="submit"
                          disabled={isUnlocked || verifying[engine] || !inputs[engine].trim()}
                          className={`forge-cta shrink-0 rounded px-3.5 py-2 text-xs font-bold tracking-wide transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${meta.buttonBg}`}
                        >
                          {verifying[engine] ? socketCopy.verifyingBtn : socketCopy.verifyBtn}
                        </button>
                      </form>
                    </div>

                    {/* Interactive Forge Toggle Strips on Sockets 1, 2 & 3 */}
                    <div className="relative z-10 w-full">
                      {isHeart && (
                        <div className="mt-3.5 border-t border-[#E11D48]/25 pt-2.5">
                          <button
                            type="button"
                            aria-expanded={isDrawerOpen}
                            aria-controls="sanctum-heart-forge-drawer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveForgeDrawer((curr) => (curr === 'heart' ? null : 'heart'));
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded border border-[#FB7185]/40 bg-[#E11D48]/15 px-3 py-1.5 text-left text-[11px] font-semibold text-rose-100 transition-colors hover:border-[#FB7185] hover:bg-[#E11D48]/28 cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Flame className="h-3.5 w-3.5 text-[#FB7185]" aria-hidden="true" />
                              <span>
                                {lang === 'en'
                                  ? isDrawerOpen
                                    ? 'Hide 3-Shard Forge of the Heart'
                                    : 'Open 3-Shard Forge (HRT1 + HRT2 + HRT3)'
                                  : isDrawerOpen
                                    ? 'Ocultar Fragua del Corazón'
                                    : 'Abrir Fragua (HRT1 + HRT2 + HRT3)'}
                              </span>
                            </span>
                            {isDrawerOpen ? (
                              <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#FB7185]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#FB7185]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}

                      {isHand && (
                        <div className="mt-3.5 border-t border-[#D97706]/25 pt-2.5">
                          <button
                            type="button"
                            aria-expanded={isDrawerOpen}
                            aria-controls="sanctum-hand-forge-drawer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveForgeDrawer((curr) => (curr === 'hand' ? null : 'hand'));
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded border border-[#FBBF24]/40 bg-[#D97706]/16 px-3 py-1.5 text-left text-[11px] font-semibold text-amber-100 transition-colors hover:border-[#FBBF24] hover:bg-[#D97706]/30 cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Hammer className="h-3.5 w-3.5 text-[#FBBF24]" aria-hidden="true" />
                              <span>
                                {lang === 'en'
                                  ? isDrawerOpen
                                    ? 'Hide 3-Shard Forge of the Hand'
                                    : 'Open 3-Shard Forge (HND1 + HND2 + HND3)'
                                  : isDrawerOpen
                                    ? 'Ocultar Fragua de la Mano'
                                    : 'Abrir Fragua (HND1 + HND2 + HND3)'}
                              </span>
                            </span>
                            {isDrawerOpen ? (
                              <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#FBBF24]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}

                      {isBrain && (
                        <div className="mt-3.5 border-t border-[#0284C7]/25 pt-2.5">
                          <button
                            type="button"
                            aria-expanded={isDrawerOpen}
                            aria-controls="sanctum-brain-forge-drawer"
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveForgeDrawer((curr) => (curr === 'brain' ? null : 'brain'));
                            }}
                            className="flex w-full items-center justify-between gap-2 rounded border border-[#22D3EE]/40 bg-[#0284C7]/16 px-3 py-1.5 text-left text-[11px] font-semibold text-cyan-100 transition-colors hover:border-[#22D3EE] hover:bg-[#0284C7]/30 cursor-pointer"
                          >
                            <span className="inline-flex items-center gap-1.5">
                              <Brain className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                              <span>
                                {lang === 'en'
                                  ? isDrawerOpen
                                    ? 'Hide 3-Shard Forge of the Brain'
                                    : 'Open 3-Shard Forge (BRN1 + BRN2 + BRN3)'
                                  : isDrawerOpen
                                    ? 'Ocultar Fragua de la Mente'
                                    : 'Abrir Fragua (BRN1 + BRN2 + BRN3)'}
                              </span>
                            </span>
                            {isDrawerOpen ? (
                              <ChevronUp className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#22D3EE]" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      )}

                      {fb.kind !== 'idle' && (
                        <p
                          role="status"
                          className={`mt-3 text-center text-xs font-medium ${
                            fb.kind === 'ok' ? 'text-emerald-300' : 'text-rose-300'
                          }`}
                        >
                          {fb.text}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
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

          {/* SUB-VAULT III: THE FORGE OF THE BRAIN DRAWER (3-SHARD WEB CRYPTO COMBINER) */}
          <BrainForgeDrawer
            lang={lang}
            isOpen={activeForgeDrawer === 'brain'}
            onClose={() => setActiveForgeDrawer(null)}
            savedShards={brainShards}
            masterBrainKey={masterBrainKey}
            brainUnlocked={seals.brain}
            onShardValidChange={handleBrainShardValidChange}
            onForgeSuccess={handleForgeMasterBrainSuccess}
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
                      <SanctumRealmTrailIcon realm={trail.id} className="h-4 w-4" />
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

        {/* THE KINTSUGI BARN-MIDWAY SEER — SINGLE CANONICAL STATE-CONNECTED FORTUNE CABINET */}
        <SanctumFortuneSeer
          lang={lang}
          calmLights={calmLights}
          seals={seals}
          heartShards={heartShards}
          handShards={handShards}
          brainShards={brainShards}
          fortuneState={fortuneState}
          isExpanded={seerExpanded}
          onToggleExpanded={() => setSeerExpanded((prev) => !prev)}
          onUpdateFortuneState={handleUpdateFortuneState}
          onAcornDropSound={handleSeerAcornDropSound}
          onGoldenChimeSound={handleSeerGoldenChimeSound}
        />

        {/* SUB-VAULT I, II & III MILESTONE REWARD SCROLLS */}
        {seals.heart && (
          <HeartScrollReward lang={lang} masterHeartKey={masterHeartKey} />
        )}
        {seals.hand && (
          <HandScrollReward lang={lang} masterHandKey={masterHandKey} />
        )}
        {seals.brain && (
          <BrainScrollReward lang={lang} masterBrainKey={masterBrainKey} />
        )}

        {/* GRAND THREE-ENGINE UNLOCK: DUAL-LAYER STEGANOGRAPHIC QR TROPHY GENERATOR */}
        {allThreeUnlocked && grandProof && (
          <div className="print:hidden">
            <VaultBreakerTrophyGenerator
              lang={lang}
              grandProof={grandProof}
              canonName={canonName}
              onChangeCanonName={handleCanonNameChange}
            />
          </div>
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
                  className={`inline-flex items-center gap-1.5 rounded border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'border-amber-300 bg-amber-400 text-zinc-950'
                      : 'border-white/15 bg-[#0D1016] text-zinc-300 hover:border-amber-400/50 hover:text-amber-100'
                  }`}
                >
                  {filterId === 'mythic' && <SanctumCrownMiniIcon className="h-3.5 w-3.5" />}
                  <span>{copy.filters[filterId]}</span>
                </button>
              );
            })}
          </div>

          {/* Sealed Armored Glass / Unlocked Vault Showcase Frame */}
          <div
            className={`relative mt-6 overflow-hidden rounded-lg border p-5 sm:p-6 ${
              allThreeUnlocked
                ? 'border-amber-400/70 bg-[#0A0C11]/92 shadow-[0_0_40px_rgba(229,184,92,0.16)]'
                : 'sanctum-armored-glass border-slate-500/40 bg-[#0A0D14]/88'
            } ${grandUnlocking ? 'sanctum-grand-unlock-glow' : ''}`}
          >
            {/* Celebratory Golden Light-Rift parting the Armored Glass when all 3 Master Keys unlock */}
            {grandUnlocking && !calmLights && (
              <div
                aria-hidden="true"
                style={
                  {
                    '--rift-core': '#FEF08A',
                    '--rift-outer': 'rgba(251, 191, 36, 0.45)',
                  } as React.CSSProperties
                }
              >
                <div className="sanctum-light-rift-beam" />
                <div className="sanctum-light-rift-ring" />
              </div>
            )}
            {/* Armored Glass Top Seal Banner */}
            <div
              className={`mb-5 flex flex-col gap-2 rounded border px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between ${
                allThreeUnlocked
                  ? 'border-amber-400/65 bg-amber-500/15 text-amber-100'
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

            {/* Sandbox Preview Mode & Claim Lock Notices */}
            {!isLiveLedgerMode && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded border border-sky-400/35 bg-sky-950/30 px-4 py-2.5 text-xs text-sky-100">
                <span className="inline-flex items-center gap-2">
                  <FlaskConical className="h-4 w-4 shrink-0 text-sky-300" aria-hidden="true" />
                  <span>
                    {lang === 'en'
                      ? 'Sandbox / Preview Verification Mode: Wave 1 stock (1 of 1 & 3 of 3) is active for full end-to-end UI testing until SANCTUM_LEDGER_URL is connected.'
                      : 'Modo Sandbox / Vista Previa de Verificación: El inventario de la Fase 1 (1 de 1 y 3 de 3) está activo para pruebas completas hasta conectar SANCTUM_LEDGER_URL.'}
                  </span>
                </span>
              </div>
            )}

            {existingClaimForProof && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded border border-emerald-400/50 bg-emerald-950/35 px-4 py-3 text-xs text-emerald-100">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-white">
                      {lang === 'en'
                        ? `Wave 1 Treasure Claim Locked for Proof UNBROKEN-3E-${existingClaimForProof.grandProof}`
                        : `Reclamo de Tesoro Fase 1 Registrado para Prueba UNBROKEN-3E-${existingClaimForProof.grandProof}`}
                    </p>
                    <p className="mt-0.5 text-emerald-200/90">
                      {lang === 'en'
                        ? `Claimed: ${existingClaimForProof.skuTitle} (1 treasure claim per unique 3-Key set). CJ & Sandra Green verify & dispatch within 24–48 hours.`
                        : `Reclamado: ${existingClaimForProof.skuTitle} (1 reclamo por conjunto único de 3 llaves). CJ y Sandra Green verifican y envían en 24–48 horas.`}
                    </p>
                  </div>
                </div>
              </div>
            )}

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
                        {items.map((sku) => {
                          const remaining = getSkuRemaining(sku);
                          const totalStock = getSkuTotalStock(sku);
                          const displayTitle = getSkuTitle(sku);
                          const isSoldOut = remaining <= 0;
                          const isThisUsersClaim =
                            existingClaimForProof?.skuId === sku.id;
                          const canClaim =
                            allThreeUnlocked &&
                            !isSoldOut &&
                            !existingClaimForProof &&
                            Boolean(grandProof);

                          return (
                            <article
                              key={sku.id}
                              className={`flex flex-col justify-between rounded border p-4 transition-colors ${
                                isSoldOut
                                  ? 'border-white/10 bg-[#0A0B0F]/75 opacity-70'
                                  : isThisUsersClaim
                                    ? 'border-emerald-400/75 bg-gradient-to-b from-emerald-950/35 to-[#0D0E13]/95'
                                    : sku.isMythic
                                      ? 'border-amber-400/55 bg-gradient-to-b from-[#1B150B]/95 to-[#0D0E13]/95'
                                      : 'border-white/12 bg-[#0E1118]/92 hover:border-amber-400/40'
                              }`}
                            >
                              <div>
                                <div className="flex items-center justify-between gap-2">
                                  <span className="font-mono text-[10px] tracking-wider text-zinc-400">
                                    {sku.skuCode}
                                  </span>
                                  {isSoldOut ? (
                                    <span className="rounded border border-rose-400/40 bg-rose-950/50 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-rose-200 uppercase">
                                      {lang === 'en' ? 'CLAIMED IN WAVE 1' : 'RECLAMADO EN FASE 1'}
                                    </span>
                                  ) : (
                                    <span
                                      className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums ${
                                        sku.isMythic
                                          ? 'border-amber-300/70 bg-amber-400/20 text-amber-200'
                                          : 'border-emerald-400/35 bg-emerald-500/10 text-emerald-200'
                                      }`}
                                    >
                                      {sku.isMythic && <SanctumCrownMiniIcon className="h-3 w-3" />}
                                      <span>{copy.remainingLabel(remaining, totalStock)}</span>
                                    </span>
                                  )}
                                </div>

                                <p className="mt-2 font-mono text-[10px] tracking-wide text-amber-300/80 uppercase">
                                  {sku.subGroup[lang]}
                                </p>
                                <h4 className="mt-1 font-display text-sm font-semibold leading-snug text-white">
                                  {displayTitle}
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
                                  disabled={!canClaim}
                                  onClick={() => handleOpenClaimDrawer(sku)}
                                  className={`inline-flex shrink-0 items-center gap-1.5 rounded px-2.5 py-1.5 text-[11px] font-semibold transition-colors ${
                                    isThisUsersClaim
                                      ? 'border border-emerald-400/60 bg-emerald-500/20 text-emerald-200 cursor-default'
                                      : canClaim
                                        ? 'bg-amber-400 text-zinc-950 hover:bg-amber-300 cursor-pointer'
                                        : 'border border-white/12 bg-white/5 text-zinc-500 cursor-not-allowed'
                                  }`}
                                >
                                  {isThisUsersClaim ? (
                                    lang === 'en' ? (
                                      'Your Claim'
                                    ) : (
                                      'Tu Reclamo'
                                    )
                                  ) : isSoldOut ? (
                                    lang === 'en' ? (
                                      'Claimed in Wave 1'
                                    ) : (
                                      'Agotado Fase 1'
                                    )
                                  ) : existingClaimForProof ? (
                                    lang === 'en' ? (
                                      '1 Claim Used'
                                    ) : (
                                      '1 Reclamo Usado'
                                    )
                                  ) : allThreeUnlocked ? (
                                    <>
                                      <SanctumGiftChestMiniIcon className="h-3.5 w-3.5" />
                                      <span>
                                        {lang === 'en'
                                          ? 'Select & Claim 1 Treasure'
                                          : 'Seleccionar y Reclamar 1 Tesoro'}
                                      </span>
                                    </>
                                  ) : (
                                    copy.lockedItemBtn
                                  )}
                                </button>
                              </div>
                            </article>
                          );
                        })}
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
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-amber-300 uppercase">
                      <SanctumTrophyMiniIcon className="h-3.5 w-3.5" />
                      <span>{copy.prestigeBadge}</span>
                    </p>
                    {fortuneState.goldenAcornSeal && (
                      <GoldenAcornSeerSealBadge lang={lang} compact />
                    )}
                  </div>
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

      {/* Vault Breaker Live / Sandbox Claim Drawer (Only accessible once all 3 Engine Keys are unlocked) */}
      {selectedSku && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/82 p-4 backdrop-blur-sm print:hidden">
          <div
            className={`my-8 w-full max-w-lg rounded-lg border border-amber-400/60 bg-[#0C0E14] p-6 text-zinc-100 shadow-2xl ${
              claimResult ? 'sanctum-claim-rift forge-celebration-ring' : ''
            }`}
          >
            {claimResult ? (
              <div className="forge-success-pop">
                <div className="flex items-center gap-2.5 text-emerald-300">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-display text-xl font-semibold text-white">
                    {lang === 'en'
                      ? 'Vault Breaker Treasure Claim Recorded!'
                      : '¡Reclamo de Tesoro Rompebóvedas Registrado!'}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {lang === 'en'
                    ? 'Thank you for solving all three World Engines! CJ & Sandra Green at Unbroken Press LLC personally verify every 3-Key claim and dispatch digital rewards or signed US shipments within 24–48 hours.'
                    : '¡Gracias por descifrar los tres Motores del Mundo! CJ y Sandra Green en Unbroken Press LLC verifican personalmente cada reclamo de 3 llaves y envían premios digitales o libros firmados (EE. UU.) en 24–48 horas.'}
                </p>

                <div className="mt-4 space-y-2.5 rounded border border-amber-400/40 bg-[#07080C] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
                      {selectedSku.skuCode}
                    </span>
                    <span
                      className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        claimResult.mode === 'live-ledger'
                          ? 'border-emerald-400/50 bg-emerald-500/15 text-emerald-200'
                          : 'border-sky-400/50 bg-sky-500/15 text-sky-200'
                      }`}
                    >
                      {claimResult.mode === 'live-ledger'
                        ? lang === 'en'
                          ? 'Live Ledger Locked'
                          : 'Registrado en Vivo'
                        : lang === 'en'
                          ? 'Sandbox Preview Verified'
                          : 'Verificado en Modo Sandbox'}
                    </span>
                  </div>
                  <p className="font-display text-sm font-semibold text-amber-100">
                    {getSkuTitle(selectedSku)}
                  </p>
                  <div className="border-t border-white/10 pt-2.5">
                    <p className="font-mono text-[10px] tracking-wider text-zinc-400 uppercase">
                      {lang === 'en'
                        ? '24–48 Hour Architect Verification Proof Code'
                        : 'Código de Verificación del Arquitecto (24–48 Horas)'}
                    </p>
                    <p className="mt-0.5 font-mono text-base font-bold tracking-widest text-amber-300">
                      {claimResult.referenceCode}
                    </p>
                  </div>
                  <p className="text-[11px] leading-relaxed text-zinc-400">
                    {lang === 'en'
                      ? 'Save your PNG Vault Breaker Trophy above and keep this proof code for your records. Stock has been decremented and this 3-Key set is now marked claimed for Wave 1.'
                      : 'Guarda tu Trofeo PNG Rompebóvedas arriba y conserva este código de prueba. El inventario se actualizó y este conjunto de 3 llaves quedó marcado como reclamado para la Fase 1.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedSku(null);
                    setClaimResult(null);
                    setClaimError('');
                  }}
                  className="mt-5 w-full rounded bg-amber-400 px-4 py-2.5 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300 cursor-pointer"
                >
                  {lang === 'en' ? 'Return to The Three-Engine Sanctum' : 'Volver al Santuario'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitClaim}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-amber-300 uppercase">
                      {selectedSku.skuCode} · {copy.fulfillmentTags[selectedSku.fulfillment]}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-white">
                      {lang === 'en'
                        ? 'Vault Breaker Claim Drawer'
                        : 'Despacho de Reclamo Rompebóvedas'}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-amber-200">
                      {getSkuTitle(selectedSku)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSku(null);
                      setClaimError('');
                    }}
                    aria-label={lang === 'en' ? 'Close claim drawer' : 'Cerrar reclamo'}
                    className="rounded border border-white/15 bg-white/5 p-1.5 text-zinc-300 hover:border-amber-400/50 hover:text-amber-200 cursor-pointer"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Proof Summary Strip */}
                <div className="mt-3.5 rounded border border-amber-400/30 bg-[#07090E] px-3.5 py-2.5 font-mono text-[11px]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-zinc-400">
                      {lang === 'en' ? 'Grand Proof:' : 'Prueba Maestra:'}
                    </span>
                    <span className="font-bold text-amber-300">
                      UNBROKEN-3E-{grandProof}
                    </span>
                  </div>
                  <p className="mt-1 text-[10px] text-zinc-400">
                    {lang === 'en'
                      ? 'Limit 1 Wave 1 treasure claim per unique 3-Key set. Verified personally by CJ & Sandra Green within 24–48 hours.'
                      : 'Límite de 1 tesoro de Fase 1 por conjunto único de 3 llaves. Verificado personalmente por CJ y Sandra Green en 24–48 horas.'}
                  </p>
                </div>

                <div className="mt-4 space-y-3.5">
                  {/* 1. Winner Email (Required) */}
                  <div>
                    <label
                      htmlFor="sanctum-claim-email"
                      className="block font-mono text-[11px] font-semibold text-zinc-200"
                    >
                      {lang === 'en' ? 'Winner Email (Required)' : 'Correo del Ganador (Requerido)'}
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

                  {/* 2. Solver Handle / Canon Registry Name (Optional) */}
                  <div>
                    <label
                      htmlFor="sanctum-claim-name"
                      className="block font-mono text-[11px] font-semibold text-zinc-200"
                    >
                      {lang === 'en'
                        ? 'Solver Handle / Canon Registry Name (Optional)'
                        : 'Apodo de Descifrador / Nombre de Canon (Opcional)'}
                    </label>
                    <input
                      id="sanctum-claim-name"
                      type="text"
                      maxLength={60}
                      value={claimName}
                      onChange={(e) => setClaimName(e.target.value)}
                      placeholder={copy.claimNamePlaceholder}
                      className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                    />
                  </div>

                  {/* 3. Conditional US Mailing Address (ONLY for US Shipping Only SKUs) */}
                  {selectedSku.fulfillment === 'us-shipping' ? (
                    <div className="rounded-md border border-amber-400/35 bg-[#090B11] p-3.5">
                      <div className="flex items-center gap-2 text-amber-200">
                        <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <p className="font-mono text-[11px] font-bold tracking-wider uppercase">
                          {lang === 'en'
                            ? 'US Mailing Address (Required for Physical Print)'
                            : 'Dirección Postal en EE. UU. (Requerida para Impreso)'}
                        </p>
                      </div>
                      <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-400">
                        <Globe className="mr-1 inline h-3.5 w-3.5 text-sky-300" aria-hidden="true" />
                        {lang === 'en'
                          ? 'Outside the United States? You can close this drawer and choose any Global Instant ElevenLabs Audiobook (including the 1-of-1 Living Arch EN/ES Audio editions) or $5 Digital Gift Card instead!'
                          : '¿Fuera de Estados Unidos? Puedes cerrar esta ventana y elegir cualquier Audiolibro Instantáneo Global de ElevenLabs (incluyendo las ediciones 1 de 1 de El Arco Viviente EN/ES) o Tarjeta Digital de $5.'}
                      </p>

                      <div className="mt-3 space-y-2.5">
                        <div>
                          <label
                            htmlFor="sanctum-ship-recipient"
                            className="block font-mono text-[10px] font-semibold text-zinc-300"
                          >
                            {lang === 'en' ? 'Recipient Full Name' : 'Nombre Completo del Destinatario'}
                          </label>
                          <input
                            id="sanctum-ship-recipient"
                            type="text"
                            required
                            value={shipping.recipientName}
                            onChange={(e) =>
                              setShipping((prev) => ({
                                ...prev,
                                recipientName: e.target.value,
                              }))
                            }
                            placeholder={lang === 'en' ? 'Full mailing name' : 'Nombre completo'}
                            className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="sanctum-ship-street1"
                            className="block font-mono text-[10px] font-semibold text-zinc-300"
                          >
                            {lang === 'en' ? 'Street Address' : 'Calle y Número'}
                          </label>
                          <input
                            id="sanctum-ship-street1"
                            type="text"
                            required
                            value={shipping.street1}
                            onChange={(e) =>
                              setShipping((prev) => ({ ...prev, street1: e.target.value }))
                            }
                            placeholder="123 Main St"
                            className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="sanctum-ship-street2"
                            className="block font-mono text-[10px] font-semibold text-zinc-300"
                          >
                            {lang === 'en' ? 'Apt / Suite (Optional)' : 'Depto / Interior (Opcional)'}
                          </label>
                          <input
                            id="sanctum-ship-street2"
                            type="text"
                            value={shipping.street2}
                            onChange={(e) =>
                              setShipping((prev) => ({ ...prev, street2: e.target.value }))
                            }
                            placeholder={lang === 'en' ? 'Apt 4B' : 'Depto 4B'}
                            className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                          <div className="sm:col-span-1">
                            <label
                              htmlFor="sanctum-ship-city"
                              className="block font-mono text-[10px] font-semibold text-zinc-300"
                            >
                              {lang === 'en' ? 'City' : 'Ciudad'}
                            </label>
                            <input
                              id="sanctum-ship-city"
                              type="text"
                              required
                              value={shipping.city}
                              onChange={(e) =>
                                setShipping((prev) => ({ ...prev, city: e.target.value }))
                              }
                              placeholder="Phoenix"
                              className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="sanctum-ship-state"
                              className="block font-mono text-[10px] font-semibold text-zinc-300"
                            >
                              {lang === 'en' ? 'US State' : 'Estado (EE. UU.)'}
                            </label>
                            <input
                              id="sanctum-ship-state"
                              type="text"
                              required
                              maxLength={20}
                              value={shipping.state}
                              onChange={(e) =>
                                setShipping((prev) => ({ ...prev, state: e.target.value }))
                              }
                              placeholder="AZ"
                              className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="sanctum-ship-zip"
                              className="block font-mono text-[10px] font-semibold text-zinc-300"
                            >
                              {lang === 'en' ? 'ZIP Code' : 'Código Postal'}
                            </label>
                            <input
                              id="sanctum-ship-zip"
                              type="text"
                              required
                              maxLength={12}
                              value={shipping.zip}
                              onChange={(e) =>
                                setShipping((prev) => ({ ...prev, zip: e.target.value }))
                              }
                              placeholder="85001"
                              className="mt-1 w-full rounded border border-white/15 bg-[#07080B] px-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="rounded-md border border-emerald-400/30 bg-emerald-950/20 px-3.5 py-2.5 text-[11px] leading-relaxed text-emerald-100/90">
                      <Globe className="mr-1.5 inline h-3.5 w-3.5 text-emerald-300" aria-hidden="true" />
                      {lang === 'en'
                        ? 'Global Digital Fulfillment: No street address required. Delivered straight to your verified email within 24–48 hours.'
                        : 'Entrega Digital Global: No requiere dirección postal. Se envía directamente a tu correo verificado en 24–48 horas.'}
                    </div>
                  )}
                </div>

                {claimError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-rose-300">
                    {claimError}
                  </p>
                )}

                <div className="mt-5 flex items-center justify-end gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSku(null);
                      setClaimError('');
                    }}
                    className="rounded border border-white/15 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:bg-white/5 cursor-pointer"
                  >
                    {copy.claimCancelBtn}
                  </button>
                  <button
                    type="submit"
                    disabled={claimSubmitting}
                    className="rounded bg-amber-400 px-4 py-2 text-xs font-bold text-zinc-950 hover:bg-amber-300 cursor-pointer disabled:opacity-50"
                  >
                    {claimSubmitting
                      ? lang === 'en'
                        ? 'Locking Wave 1 Claim…'
                        : 'Registrando Reclamo…'
                      : isLiveLedgerMode
                        ? lang === 'en'
                          ? 'Submit & Lock 1 Treasure Claim'
                          : 'Enviar y Bloquear 1 Reclamo'
                        : lang === 'en'
                          ? 'Test & Lock Claim (Sandbox)'
                          : 'Probar y Bloquear (Sandbox)'}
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
