/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */

import React, { useEffect, useRef, useState } from 'react';
import {
  Brain,
  Check,
  CheckCircle2,
  ClipboardCopy,
  ExternalLink,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BRAIN_SHARD_SLOTS,
  BrainShardSlotId,
  BrainShardValidation,
  forgeMasterBrainKey,
  SanctumBrainShardsState,
  SanctumLang,
  verifyBrainShard,
} from '../data/sanctumData';
import { SanctumMiniEngineBadgeIcon, SanctumRealmTrailIcon } from './ForgeIcons';

interface BrainForgeDrawerProps {
  lang: SanctumLang;
  isOpen: boolean;
  onClose: () => void;
  savedShards: SanctumBrainShardsState;
  masterBrainKey: string | null;
  brainUnlocked: boolean;
  onShardValidChange: (slotId: BrainShardSlotId, normalizedShard: string) => void;
  onForgeSuccess: (masterKey: string) => void;
}

const COPY = {
  en: {
    kicker: 'SUB-VAULT III · 3-SHARD WEB CRYPTO COMBINER',
    title: 'The Forge of the Brain',
    subtitle:
      'Socket all three cobalt Brain Shards earned across our three realms. Each shard verifies locally in real time via Web Crypto SHA-256 before fusing into your portable Master Brain Key.',
    closeDrawer: 'Collapse Forge',
    slotLabel: (num: number) => `Shard Slot ${num === 1 ? 'I' : num === 2 ? 'II' : 'III'}`,
    fromPrefix: 'From',
    placeholder: (prefix: string) => `Paste ${prefix}-XXXX-XXXXXXXX…`,
    trailLink: 'Find Shard',
    statusEmpty: 'Awaiting Shard',
    statusValid: 'SEAL VALID',
    statusInvalid: 'INVALID SEAL',
    statusWrongSlot: (detected: number) => `Belongs in Slot ${detected}`,
    shardsCount: (n: number) => `${n} of 3 Brain Shards Socketed`,
    forgeCta: 'FORGE THE MASTER BRAIN KEY',
    forgingCta: 'Fusing Cobalt Synapses…',
    forgeLockedHint:
      'Socket all 3 valid shards (BRN1, BRN2, BRN3) to ignite the Room C105 Synapse Crown.',
    masterKeyHeading: 'Portable Master Brain Key Forged',
    masterKeySub:
      'Save this cryptographic backup key. You can paste it directly into Socket 3 on any device to re-verify your Brain Engine seal.',
    copyBtn: 'Copy Master Backup Key',
    copiedBtn: 'Copied to Clipboard!',
    unlockedBanner: 'BRAIN ENGINE UNLOCKED — Master Seal Permanently Aligned',
  },
  es: {
    kicker: 'SUB-BÓVEDA III · COMBINADOR WEB CRYPTO DE 3 FRAGMENTOS',
    title: 'La Fragua de la Mente',
    subtitle:
      'Encaja los tres Fragmentos Cobalto de la Mente obtenidos en nuestros tres reinos. Cada fragmento se verifica localmente en tiempo real con Web Crypto SHA-256 antes de fundirse en tu Llave Maestra de la Mente.',
    closeDrawer: 'Contraer Fragua',
    slotLabel: (num: number) => `Ranura ${num === 1 ? 'I' : num === 2 ? 'II' : 'III'}`,
    fromPrefix: 'Desde',
    placeholder: (prefix: string) => `Pega ${prefix}-XXXX-XXXXXXXX…`,
    trailLink: 'Buscar Fragmento',
    statusEmpty: 'Esperando Fragmento',
    statusValid: 'SELLO VÁLIDO',
    statusInvalid: 'SELLO INVÁLIDO',
    statusWrongSlot: (detected: number) => `Pertenece a la Ranura ${detected}`,
    shardsCount: (n: number) => `${n} de 3 Fragmentos Encajados`,
    forgeCta: 'FORJAR LA LLAVE DE LA MENTE',
    forgingCta: 'Fundiendo Sinapsis Cobalto…',
    forgeLockedHint:
      'Encaja los 3 fragmentos válidos (BRN1, BRN2, BRN3) para encender la Corona Sináptica del Aula C105.',
    masterKeyHeading: 'Llave Maestra Portátil de la Mente Forjada',
    masterKeySub:
      'Guarda esta llave criptográfica de respaldo. Puedes pegarla directamente en la Cerradura 3 en cualquier dispositivo para re-verificar tu sello.',
    copyBtn: 'Copiar Llave Maestra de Respaldo',
    copiedBtn: '¡Copiada al Portapapeles!',
    unlockedBanner: 'MOTOR DE LA MENTE DESBLOQUEADO — Sello Maestro Alineado',
  },
} as const;

export const BrainForgeDrawer: React.FC<BrainForgeDrawerProps> = ({
  lang,
  isOpen,
  onClose,
  savedShards,
  masterBrainKey,
  brainUnlocked,
  onShardValidChange,
  onForgeSuccess,
}) => {
  const t = COPY[lang];

  const [rawInputs, setRawInputs] = useState<SanctumBrainShardsState>(() => ({
    slot1: savedShards.slot1 || '',
    slot2: savedShards.slot2 || '',
    slot3: savedShards.slot3 || '',
  }));

  const [validations, setValidations] = useState<
    Record<BrainShardSlotId, BrainShardValidation>
  >({
    slot1: { status: 'empty' },
    slot2: { status: 'empty' },
    slot3: { status: 'empty' },
  });

  const [forging, setForging] = useState(false);
  const [copied, setCopied] = useState(false);

  const reqSeqRef = useRef<Record<BrainShardSlotId, number>>({
    slot1: 0,
    slot2: 0,
    slot3: 0,
  });

  useEffect(() => {
    let active = true;
    const validateInitial = async () => {
      const slots: BrainShardSlotId[] = ['slot1', 'slot2', 'slot3'];
      const results = await Promise.all(
        slots.map((slotId) => verifyBrainShard(slotId, rawInputs[slotId]))
      );
      if (!active) return;
      setValidations({
        slot1: results[0],
        slot2: results[1],
        slot3: results[2],
      });
    };
    void validateInitial();
    return () => {
      active = false;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const handleShardInput = async (slotId: BrainShardSlotId, value: string) => {
    setRawInputs((prev) => ({ ...prev, [slotId]: value }));
    const seq = (reqSeqRef.current[slotId] += 1);

    const res = await verifyBrainShard(slotId, value);
    if (reqSeqRef.current[slotId] !== seq) return;

    setValidations((prev) => ({ ...prev, [slotId]: res }));
    if (res.status === 'valid' && res.normalizedShard) {
      onShardValidChange(slotId, res.normalizedShard);
    } else if (res.status === 'empty') {
      onShardValidChange(slotId, '');
    }
  };

  const validCount =
    (validations.slot1.status === 'valid' ? 1 : 0) +
    (validations.slot2.status === 'valid' ? 1 : 0) +
    (validations.slot3.status === 'valid' ? 1 : 0);

  const allThreeReady =
    validations.slot1.status === 'valid' &&
    validations.slot2.status === 'valid' &&
    validations.slot3.status === 'valid' &&
    Boolean(validations.slot1.payload) &&
    Boolean(validations.slot2.payload) &&
    Boolean(validations.slot3.payload);

  const handleForge = async () => {
    if (!allThreeReady || forging) return;
    setForging(true);
    try {
      const minted = await forgeMasterBrainKey(
        validations.slot1.payload!,
        validations.slot2.payload!,
        validations.slot3.payload!
      );
      onForgeSuccess(minted);
    } finally {
      setForging(false);
    }
  };

  const handleCopyMasterKey = async () => {
    if (!masterBrainKey) return;
    try {
      await navigator.clipboard.writeText(masterBrainKey);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = masterBrainKey;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2400);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div
      id="sanctum-brain-forge-drawer"
      aria-label={t.title}
      className="relative mt-4 overflow-hidden rounded-lg border border-blue-500/50 bg-gradient-to-br from-[#0A1326]/96 via-[#0A101E]/96 to-[#090B12]/96 p-5 shadow-[0_18px_45px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(96,165,250,0.28)] sm:p-6"
    >
      {/* Cobalt & Kintsugi Gold Top Seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-blue-500/85 via-amber-300 to-sky-400/60"
      />

      {/* Drawer Header */}
      <div className="flex flex-col gap-3 border-b border-blue-500/25 pb-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.18em] text-sky-300 uppercase">
            <SanctumMiniEngineBadgeIcon engine="brain" className="h-3.5 w-3.5 shrink-0" />
            <span>{t.kicker}</span>
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-white sm:text-2xl">
            {t.title}
          </h3>
          <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-zinc-300 sm:text-sm">
            {t.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded border border-blue-400/35 bg-blue-950/50 px-3 py-1.5 text-xs font-semibold text-sky-100 transition-colors hover:border-amber-300 hover:text-amber-200 cursor-pointer"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.closeDrawer}</span>
        </button>
      </div>

      {/* Three Glowing Brain Shard Slots */}
      <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-3">
        {BRAIN_SHARD_SLOTS.map((slot) => {
          const val = validations[slot.id];
          const isValid = val.status === 'valid';
          const isBad = val.status === 'invalid' || val.status === 'wrong-slot';

          return (
            <div
              key={slot.id}
              className={`flex flex-col justify-between rounded-md border p-4 transition-all ${
                isValid
                  ? 'border-emerald-400/70 bg-emerald-950/20 shadow-[0_0_20px_rgba(16,185,129,0.14)]'
                  : isBad
                    ? 'border-rose-500/75 bg-rose-950/25'
                    : 'border-blue-400/30 bg-[#070B14]/88 hover:border-sky-400/65'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                      {t.slotLabel(slot.slotNumber)} · {slot.prefix}-…
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-white">
                      <SanctumRealmTrailIcon realm={slot.siteCode} className="h-3.5 w-3.5 shrink-0" />
                      <span>
                        {t.fromPrefix} <span className="italic">{slot.realmName}</span>
                      </span>
                    </p>
                  </div>

                  <span
                    className={`inline-flex shrink-0 items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider uppercase ${
                      isValid
                        ? 'border-emerald-400/70 bg-emerald-500/20 text-emerald-200'
                        : isBad
                          ? 'border-rose-400/80 bg-rose-500/25 text-rose-200'
                          : 'border-white/15 bg-white/5 text-zinc-400'
                    }`}
                  >
                    {isValid ? (
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    ) : isBad ? (
                      <ShieldAlert className="h-3 w-3" aria-hidden="true" />
                    ) : null}
                    {isValid
                      ? t.statusValid
                      : val.status === 'wrong-slot' && val.detectedSlot
                        ? t.statusWrongSlot(val.detectedSlot)
                        : isBad
                          ? t.statusInvalid
                          : t.statusEmpty}
                  </span>
                </div>

                <label htmlFor={`brain-shard-${slot.id}`} className="sr-only">
                  {t.slotLabel(slot.slotNumber)} ({slot.prefix})
                </label>
                <input
                  id={`brain-shard-${slot.id}`}
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={rawInputs[slot.id]}
                  onChange={(e) => void handleShardInput(slot.id, e.target.value)}
                  placeholder={t.placeholder(slot.prefix)}
                  className={`mt-3 w-full rounded border bg-[#050810] px-3 py-2 font-mono text-xs tracking-wide text-white placeholder:text-zinc-500 focus:outline-none ${
                    isValid
                      ? 'border-emerald-400/70 text-emerald-100 focus:border-emerald-300'
                      : isBad
                        ? 'border-rose-500/70 text-rose-100 focus:border-rose-400'
                        : 'border-blue-400/30 focus:border-sky-300/85'
                  }`}
                />
              </div>

              <div className="mt-3 flex items-center justify-between gap-2 border-t border-white/10 pt-2.5 text-[11px]">
                <span className="font-mono text-[10px] text-zinc-400">
                  SHA-256 · {slot.siteCode.toUpperCase()}
                </span>
                <a
                  href={slot.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-sky-300 transition-colors hover:text-amber-200"
                >
                  <span>{t.trailLink}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Forge Action Bar OR Minted Master Backup Key */}
      <div className="mt-5 flex flex-col gap-4 rounded-md border border-blue-400/35 bg-[#070B14]/90 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-sky-300">
              {brainUnlocked ? (
                <>
                  <SanctumMiniEngineBadgeIcon engine="brain" className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.unlockedBanner}</span>
                </>
              ) : (
                t.shardsCount(validCount)
              )}
            </p>
            {!allThreeReady && !brainUnlocked && (
              <p className="mt-0.5 text-xs text-zinc-400">{t.forgeLockedHint}</p>
            )}
          </div>

          <button
            type="button"
            disabled={!allThreeReady || forging}
            onClick={() => void handleForge()}
            className={`inline-flex shrink-0 items-center justify-center gap-2 rounded border px-5 py-2.5 text-xs font-bold tracking-wide transition-all ${
              allThreeReady
                ? 'border-amber-200 bg-gradient-to-r from-blue-600 via-sky-400 to-amber-300 text-zinc-950 shadow-[0_0_26px_rgba(56,189,248,0.38)] hover:brightness-110 cursor-pointer'
                : 'border-white/15 bg-white/5 text-zinc-500 cursor-not-allowed'
            }`}
          >
            {forging ? (
              <Sparkles className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Brain className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{forging ? t.forgingCta : t.forgeCta}</span>
          </button>
        </div>

        {/* Minted Master Brain Key Readout & Copy Button */}
        {masterBrainKey && (
          <div className="rounded border border-sky-400/60 bg-gradient-to-r from-[#0B1730] via-[#0D1324] to-[#17130A] p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold tracking-wider text-sky-300 uppercase">
                  {t.masterKeyHeading}
                </p>
                <p className="mt-1 break-all font-mono text-sm font-bold tracking-wider text-amber-100 sm:text-base">
                  {masterBrainKey}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{t.masterKeySub}</p>
              </div>

              <button
                type="button"
                onClick={() => void handleCopyMasterKey()}
                className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded border border-amber-300/75 bg-amber-400 px-3.5 py-2 text-xs font-bold text-zinc-950 transition-colors hover:bg-amber-300 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.copiedBtn}</span>
                  </>
                ) : (
                  <>
                    <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.copyBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
