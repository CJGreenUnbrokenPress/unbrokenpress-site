/* Copyright (c) 2026 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ChevronDown,
  Compass,
  Cpu,
  ExternalLink,
  Flame,
  Gamepad2,
  Gift,
  GraduationCap,
  Handshake,
  Headphones,
  HelpCircle,
  Mail,
  Mic,
  Palette,
  Pause,
  Play,
} from 'lucide-react';
import {
  FEATURED_SPOTLIGHTS,
  FICTION_CATALOG,
  IMPRINT_GATEWAYS,
  STUDIO_INFO,
  ViewId,
} from '../data/catalogData';
import {
  PORT_EYLISIA_BOOK1_AMAZON_URL,
  PORT_EYLISIA_BOOK1_ASIN,
  PORT_EYLISIA_BOOKS,
} from '../data/portEylisiaData';
import { useAudioPreview } from '../context/AudioPreviewContext';
import { useLanguageFilter } from '../context/LanguageFilterContext';
import { getBarnesAndNobleUrl } from '../utils/regionalStore';
import {
  formatVaultCloseDate,
  getActiveBookVaults,
  getColdIronRoadBadge,
} from '../data/freeBookVaults';
import { ForgeEmberField } from '../components/ForgeEmberField';
import { DisclosurePanel } from '../components/DisclosurePanel';
import { renderTextWithEcHartLinks } from '../components/EcHartLink';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import {
  ForgedSparkIcon,
  ForgeStoneSigil,
  KintsugiDiamondIcon,
  KintsugiStoneSeamOverlay,
  SanctumTripleKeyArchCrest,
} from '../components/ForgeIcons';

interface HomeViewProps {
  onNavigate: (view: ViewId, itemId?: string) => void;
  onOpenSanctum?: () => void;
}

interface ForgedStoneMeta {
  visitorTitle: string;
  imprintBadge: string;
  hook: string;
  pills: [string, string, string];
  accentText: string;
  pillClass: string;
  iconBg: string;
}

const STONE_META_BY_ID: Record<string, ForgedStoneMeta> = {
  'gw-fiction': {
    visitorTitle: 'Epic Fiction & Thrillers',
    imprintBadge: 'Unbroken Press Flagship',
    hook: 'Contemporary maritime techno-thrillers (The Port Eylisia Trilogy) alongside working-class dark fantasy sagas.',
    pills: ['Port Eylisia', 'Unbroken Mark', 'Gilded Ledger'],
    accentText: 'text-amber-300',
    pillClass: 'border-amber-400/30 bg-amber-500/12 text-amber-200',
    iconBg: 'border-amber-400/30 bg-amber-500/12 text-amber-300',
  },
  'gw-nonfiction': {
    visitorTitle: 'The Clanker Series (Non-Fiction)',
    imprintBadge: 'The Clanker Series',
    hook: 'Unvarnished Socratic dialogues pairing 25 years of real-world ops with Google’s Gemini AI.',
    pills: ['4-Book Series', 'EN · ES · DE · FR', 'Whiteboard'],
    accentText: 'text-yellow-300',
    pillClass: 'border-yellow-300/30 bg-yellow-400/12 text-yellow-200',
    iconBg: 'border-yellow-300/30 bg-yellow-400/12 text-yellow-300',
  },
  'gw-learning': {
    visitorTitle: 'K–12 Science & School POs',
    imprintBadge: 'Unbroken Learning',
    hook: 'Reversible 2-in-1 Science & Math flip-books across 10 active IngramSpark states + 3-Volume Bilingual PBIS Playbooks.',
    pills: ['10 States Live', 'PBIS K–8', 'ESA / ClassWallet'],
    accentText: 'text-sky-300',
    pillClass: 'border-sky-400/30 bg-sky-500/12 text-sky-200',
    iconBg: 'border-sky-400/30 bg-sky-500/12 text-sky-300',
  },
  'gw-speaking': {
    visitorTitle: 'Speaking & Keynotes',
    imprintBadge: 'Speaking & Keynotes',
    hook: 'Active Arizona educators delivering energizing 60-minute keynotes on human-first AI and culture.',
    pills: ['CJ & Sandra', 'AZ ESA / ClassWallet', 'PO & W-9 Ready'],
    accentText: 'text-[#E5C37C]',
    pillClass: 'border-[#C99E4C]/35 bg-[#C99E4C]/12 text-[#F0D59B]',
    iconBg: 'border-[#C99E4C]/35 bg-[#C99E4C]/12 text-[#E5C37C]',
  },
  'gw-comics': {
    visitorTitle: 'Comics & Coloring',
    imprintBadge: 'Sequential Art & Visuals',
    hook: 'Sequential art and 126-page illustrated coloring companions with classroom photocopy rights.',
    pills: ['60 Spreads', '16-Color Box', 'Sample PDF'],
    accentText: 'text-orange-300',
    pillClass: 'border-orange-400/30 bg-orange-500/12 text-orange-200',
    iconBg: 'border-orange-400/30 bg-orange-500/12 text-orange-300',
  },
  'gw-games': {
    visitorTitle: 'Browser Games',
    imprintBadge: 'Unbroken Interactive',
    hook: 'Zero-install dark-fantasy strategy and classroom science arcade labs built for Chromebooks.',
    pills: ['Living Arch', 'Evo Crush', 'Brain Blaster'],
    accentText: 'text-emerald-300',
    pillClass: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-200',
    iconBg: 'border-emerald-400/30 bg-emerald-500/12 text-emerald-300',
  },
  'gw-author-guidance': {
    visitorTitle: 'For Fellow Authors',
    imprintBadge: 'Author Community',
    hook: 'Neighborly self-publishing pointers, free 30-minute chats, and cooperative Resident Press pages.',
    pills: ['Free Chat', '100% Ownership', 'Resident Press'],
    accentText: 'text-[#E5C37C]',
    pillClass: 'border-[#C99E4C]/35 bg-[#C99E4C]/12 text-[#F0D59B]',
    iconBg: 'border-[#C99E4C]/35 bg-[#C99E4C]/12 text-[#E5C37C]',
  },
  'gw-vault': {
    visitorTitle: 'Free Book Vault',
    imprintBadge: 'Free Vault & Friends',
    hook: 'Claim free canon prequels, redeem BookFunnel gift codes, and browse live $0.00 bundles.',
    pills: ['Free Prequels', 'Code Redeemer', 'Live Bundles'],
    accentText: 'text-amber-200',
    pillClass: 'border-amber-300/30 bg-amber-400/12 text-amber-200',
    iconBg: 'border-amber-300/30 bg-amber-400/12 text-amber-200',
  },
  'gw-about': {
    visitorTitle: 'About & Wholesale',
    imprintBadge: 'Unbroken Press LLC',
    hook: 'Meet founders CJ & Sandra Green, our 120+ live IngramSpark print catalog (EN/ES/DE/FR), and wholesale trade.',
    pills: ['120+ Print Live', 'Bowker ISBN', 'IngramSpark'],
    accentText: 'text-zinc-200',
    pillClass: 'border-zinc-400/30 bg-zinc-400/12 text-zinc-200',
    iconBg: 'border-zinc-400/30 bg-zinc-400/12 text-zinc-200',
  },
  'gw-sanctum': {
    visitorTitle: 'Three Engines Sanctum',
    imprintBadge: 'Hidden Vault & Candy Shop',
    hook: 'Unlock Heart, Hand, and Brain keyholes to forge master keys and claim archival prizes.',
    pills: ['3 Keyholes', '41 Prizes', 'EN | ES'],
    accentText: 'text-amber-300',
    pillClass: 'border-amber-400/40 bg-amber-500/15 text-amber-200',
    iconBg: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
  },
};

function renderStoneIcon(stoneId: string) {
  switch (stoneId) {
    case 'gw-fiction':
      return <Flame className="h-5 w-5" aria-hidden="true" />;
    case 'gw-nonfiction':
      return <Cpu className="h-5 w-5" aria-hidden="true" />;
    case 'gw-learning':
      return <GraduationCap className="h-5 w-5" aria-hidden="true" />;
    case 'gw-speaking':
      return <Mic className="h-5 w-5" aria-hidden="true" />;
    case 'gw-comics':
      return <Palette className="h-5 w-5" aria-hidden="true" />;
    case 'gw-games':
      return <Gamepad2 className="h-5 w-5" aria-hidden="true" />;
    case 'gw-author-guidance':
      return <Handshake className="h-5 w-5" aria-hidden="true" />;
    case 'gw-vault':
      return <Gift className="h-5 w-5" aria-hidden="true" />;
    case 'gw-about':
      return <Building2 className="h-5 w-5" aria-hidden="true" />;
    case 'gw-sanctum':
      return <SanctumTripleKeyArchCrest className="h-5 w-5" />;
    default:
      return <BookOpen className="h-5 w-5" aria-hidden="true" />;
  }
}

const SECONDARY_SPOTLIGHT_META: Record<
  string,
  { hook: string; pills: string[] }
> = {
  'spot-cold-iron': {
    hook: 'The Hand at Thunder’s Anvil slips its leash as Milicent’s crew crosses the razor-sharp Sun-Shorn Waste.',
    pills: [getColdIronRoadBadge(), 'Unbroken Mark · Book 4', 'Kindle+ · Paperback · Hardcover'],
  },
  'spot-flipbook': {
    hook: '50 CER labs, 24 root-word flashcards, and 130 daily logs packed into one reversible AzSCI workbook.',
    pills: ['School POs', 'AZ ESA Eligible', '8.5" × 11" Flip-Book'],
  },
};

type StartPathId = 'thriller' | 'fantasy' | 'ai' | 'educator' | 'free';

interface StartPathOption {
  id: StartPathId;
  label: string;
  shortDesc: string;
  recommendationTitle: string;
  recommendationBody: string;
  primaryCta: string;
  primaryView: ViewId;
  primaryItemId?: string;
  secondaryCta: string;
  secondaryView: ViewId;
  secondaryItemId?: string;
  accentBorder: string;
  accentText: string;
}

const START_HERE_PATHS: StartPathOption[] = [
  {
    id: 'thriller',
    label: 'Techno-Thriller Reader',
    shortDesc: 'New KDP Release · The Port Eylisia Trilogy',
    recommendationTitle: 'Start Today with Book 1: First Class Treatment (Out Now on KDP)',
    recommendationBody:
      'When a luxury mega-cruise docks at Port Eylisia—an 8-wing floating casino, medical, and wellness mega-resort ringed by exterior cruise piers and a central Caribbean lagoon—a silent crisis seals 45,000 souls aboard with no safe exit.',
    primaryCta: 'Explore Port Eylisia Trilogy',
    primaryView: 'port-eylisia',
    primaryItemId: 'first-class-treatment',
    secondaryCta: 'Browse Fiction Catalog',
    secondaryView: 'fiction',
    accentBorder: 'border-[#E59A38]/55',
    accentText: 'text-[#E59A38]',
  },
  {
    id: 'fantasy',
    label: 'Epic Fantasy Reader',
    shortDesc: 'Hard-magic dark fantasy & LitRPG',
    recommendationTitle: 'Begin with Book 1: Unbroken, Uncrowned (or Book 1–3 Omnibus)',
    recommendationBody:
      'Start at the Iron Ridge where magic obeys thermodynamics—sample Chapter 1 in Look Inside, listen to EC Hart’s Chapter 17 audiobook preview, or dive straight into the 3-book Living Arch Omnibus.',
    primaryCta: 'Open Unbroken, Uncrowned',
    primaryView: 'fiction',
    primaryItemId: 'um-book-1',
    secondaryCta: 'Browse All Fiction Worlds',
    secondaryView: 'fiction',
    accentBorder: 'border-amber-400/45',
    accentText: 'text-amber-300',
  },
  {
    id: 'ai',
    label: 'Curious About AI',
    shortDesc: 'Practical, funny human-first guides',
    recommendationTitle: 'Start with Hey Clanker! (Book 1) or Acorns (Book 3)',
    recommendationBody:
      'Unvarnished Socratic conversations from a Phoenix science workbench pairing 25 years of working kitchens with Google’s Gemini AI—no hype, no jargon, and live two-voice audiobooks.',
    primaryCta: 'Look Inside Hey Clanker!',
    primaryView: 'nonfiction',
    primaryItemId: 'clanker-1',
    secondaryCta: 'Explore All 4 Clanker Books',
    secondaryView: 'nonfiction',
    accentBorder: 'border-yellow-300/45',
    accentText: 'text-yellow-300',
  },
  {
    id: 'educator',
    label: 'Teacher or Parent',
    shortDesc: 'AzSCI flip-books, POs & ESA',
    recommendationTitle: 'Explore K–12 Science Flip-Books & School PO Desk',
    recommendationBody:
      'Reversible 2-in-1 Arizona Science & Math flip-books with CER lab sheets, root-word flashcards, and 192-page Master Teacher’s Guides—ready for School POs, AZ ESA / ClassWallet, and DonorsChoose.',
    primaryCta: 'Visit Unbroken Learning',
    primaryView: 'learning',
    secondaryCta: 'Keynotes & Educator Workshops',
    secondaryView: 'speaking',
    accentBorder: 'border-sky-400/45',
    accentText: 'text-sky-300',
  },
  {
    id: 'free',
    label: 'Want Free Stories First',
    shortDesc: '$0.00 prequels & live BookFunnel vaults',
    recommendationTitle: 'Enter the Free Reader Vault — All 25 Free Prequels & Guides',
    recommendationBody:
      'Download all 25 free standalone reader magnets—all 20 Foundation Stones prequels (Books 0.00–0.16), all 3 Hey Clanker! Field Guides, Iron on the Ditch Road, and Eight Legs on a Dead Volcano—plus live $0.00 BookFunnel indie showcases.',
    primaryCta: 'Open the Free Vault (25 Freebies)',
    primaryView: 'vault',
    secondaryCta: 'Browse 20 Foundation Stones',
    secondaryView: 'fiction',
    secondaryItemId: 'vault',
    accentBorder: 'border-emerald-400/45',
    accentText: 'text-emerald-300',
  },
];

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate, onOpenSanctum }) => {
  const [email, setEmail] = useState('');
  const [track, setTrack] = useState<'both' | 'fiction' | 'educator'>('both');
  const [catalogLang, setCatalogLang] = useState<'all' | 'en' | 'es' | 'de' | 'fr'>('all');
  const {
    languageFilter,
    setLanguageFilter,
    showEnglish,
    showSpanish,
    showGerman,
    showFrench,
    uiCopy,
    localizeAmazonUrl,
  } = useLanguageFilter();
  const effectiveCatalogLang: 'all' | 'en' | 'es' | 'de' | 'fr' =
    languageFilter === 'all' ? catalogLang : languageFilter;
  const flagshipStripItems = useMemo(() => {
    if (languageFilter === 'es') {
      return [
        {
          title: 'La Marca Firme',
          tag: 'Fantasía Oscura · ES',
          view: 'fiction' as ViewId,
          itemId: 'trans-es-1',
          cover: '/src/assets/images/cover_inquebrantable_sin_corona.jpg',
        },
        {
          title: 'Terciopelo y Hierro',
          tag: 'Libro Mayor Dorado · ES',
          view: 'gilded-ledger' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_es_terciopelo_y_hierro.jpg',
        },
        {
          title: 'Trato de Primera Clase',
          tag: 'Port Eylisia · ES',
          view: 'port-eylisia' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_es_trato_de_primera_clase.jpg',
        },
        {
          title: 'No Culpes al Clanker',
          tag: 'Divulgación IA · ES',
          view: 'nonfiction' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_es_no_culpes_al_clanker.jpg',
        },
        {
          title: 'Unbroken Learning',
          tag: 'Ciencias K–12 (EN/ES)',
          view: 'learning' as ViewId,
          itemId: 'ul-sci-8',
          cover: '/src/assets/images/cover_8th_grade_science_flipbook.jpg',
        },
      ];
    }
    if (languageFilter === 'de') {
      return [
        {
          title: 'Das Ungebrochene Mal',
          tag: 'Dark Fantasy · DE',
          view: 'fiction' as ViewId,
          itemId: 'trans-de-1',
          cover: '/src/assets/images/cover_ungebrochen_ungekroent.jpg',
        },
        {
          title: 'Samt und Eisen',
          tag: 'Vergoldetes Hauptbuch · DE',
          view: 'gilded-ledger' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_de_samt_und_eisen.jpg',
        },
        {
          title: 'Erstklassige Behandlung',
          tag: 'Port Eylisia · DE',
          view: 'port-eylisia' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_de_erstklassige_behandlung.jpg',
        },
        {
          title: 'Gib nicht dem Clanker die Schuld',
          tag: 'KI-Sachbuch · DE',
          view: 'nonfiction' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_de_gib_nicht_dem_clanker.jpg',
        },
        {
          title: 'Unbroken Learning',
          tag: 'K–12 Flip-Books (4 Sprachen)',
          view: 'learning' as ViewId,
          itemId: 'ul-sci-8',
          cover: '/src/assets/images/cover_8th_grade_science_flipbook.jpg',
        },
      ];
    }
    if (languageFilter === 'fr') {
      return [
        {
          title: 'La Marque Indélébile',
          tag: 'Dark Fantasy · FR',
          view: 'fiction' as ViewId,
          itemId: 'trans-fr-1',
          cover: '/src/assets/images/cover_fr_inebranlable_sans_couronne.jpg',
        },
        {
          title: 'Velours et Fer',
          tag: 'Grand Livre Doré · FR',
          view: 'gilded-ledger' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_fr_velours_et_fer.jpg',
        },
        {
          title: 'Traitement de Première Classe',
          tag: 'Port-Eylisia · FR',
          view: 'port-eylisia' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_fr_traitement_de_premiere_classe.jpg',
        },
        {
          title: 'Ne blâmez pas le Clanker',
          tag: 'Essai & IA · FR',
          view: 'nonfiction' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_fr_ne_blamez_pas_le_clanker.jpg',
        },
        {
          title: 'Les Héros de l’Arche Vivante',
          tag: 'Coloriage Officiel · FR',
          view: 'comics' as ViewId,
          itemId: undefined,
          cover: '/src/assets/images/cover_fr_les_heros_de_larche_vivante.jpg',
        },
      ];
    }
    return [
      {
        title: 'The Unbroken Mark',
        tag: 'Epic Dark Fantasy',
        view: 'fiction' as ViewId,
        itemId: 'um-book-1',
        cover: '/src/assets/images/cover_unbroken_uncrowned.jpg',
      },
      {
        title: 'The Gilded Ledger',
        tag: 'Gaslamp LitRPG',
        view: 'gilded-ledger' as ViewId,
        itemId: 'velvet-and-iron',
        cover: '/assets/covers/gilded-ledger-01-velvet-and-iron.jpg',
      },
      {
        title: 'Port Eylisia Trilogy',
        tag: 'Techno-Thriller',
        view: 'port-eylisia' as ViewId,
        itemId: 'first-class-treatment',
        cover: '/assets/covers/port-eylisia-01-first-class-treatment.jpg',
      },
      {
        title: 'The Clanker Series',
        tag: 'AI Pop-Science',
        view: 'nonfiction' as ViewId,
        itemId: 'clanker-1',
        cover: '/src/assets/images/cover_dont_blame_the_clanker.jpg',
      },
      {
        title: 'Unbroken Learning',
        tag: 'K–12 Flip-Books',
        view: 'learning' as ViewId,
        itemId: 'ul-sci-8',
        cover: '/src/assets/images/cover_8th_grade_science_flipbook.jpg',
      },
    ];
  }, [languageFilter]);
  const [startPathId, setStartPathId] = useState<StartPathId>('thriller');
  const [formError, setFormError] = useState('');
  const [errorShakeKey, setErrorShakeKey] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [expandedStones, setExpandedStones] = useState<Record<string, boolean>>({});
  const portEylisiaBook1 = PORT_EYLISIA_BOOKS[0];

  const { activeSample, isPlaying, toggleSample } = useAudioPreview();
  const bookOne = useMemo(
    () => FICTION_CATALOG.find((b) => b.id === 'um-book-1'),
    []
  );
  const homeAudioSample = useMemo(() => {
    if (!bookOne?.audioSample) return null;
    return {
      ...bookOne.audioSample,
      title: `${bookOne.title} — ${bookOne.audioSample.title}`,
      bookTitle: bookOne.title,
      bookId: bookOne.id,
      narrator: bookOne.narrator,
      coverUrl: bookOne.imageUrl,
      externalUrl: bookOne.audibleUrl,
      externalLabel: 'Full Audiobook on Audible',
    };
  }, [bookOne]);
  const isHomePreviewPlaying = Boolean(
    isPlaying && homeAudioSample && activeSample?.url === homeAudioSample.url
  );
  const activeStartPath =
    START_HERE_PATHS.find((p) => p.id === startPathId) || START_HERE_PATHS[0];

  const activeBookVaults = useMemo(() => getActiveBookVaults(), []);
  const featuredHomeVaults = useMemo(() => {
    const fantasy = activeBookVaults.filter((v) => v.category === 'fantasy');
    const nonfiction = activeBookVaults.filter((v) => v.category === 'nonfiction');
    return [...fantasy.slice(0, 2), ...nonfiction.slice(0, 1)].slice(0, 3);
  }, [activeBookVaults]);

  const toggleStonePreview = (id: string) => {
    setExpandedStones((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setFormError('Please enter a valid email address.');
      setErrorShakeKey((k) => k + 1);
      return;
    }
    setFormError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-[#0C0D10] text-zinc-100 overflow-x-clip">
      {/* 1. Museum-Grade Dark-Luxury Kintsugi Publisher Hero */}
      <section className="relative overflow-hidden bg-[#08090C]">
        {/* Full-Bleed Widescreen Kintsugi Artwork (Text-Safe Obsidian Left + 24k Gold Fracture Right) */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <img
            src={resolveAssetUrl('/src/assets/images/hero_kintsugi_rebuilding.jpg')}
            alt=""
            loading="eager"
            decoding="async"
            className="h-full w-full object-cover object-[76%_center] sm:object-right opacity-95"
          />
          {/* Velvety Obsidian Left-to-Right Gradient for Razor-Sharp Typography */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,9,12,0.94) 0%, rgba(8,9,12,0.82) 38%, rgba(8,9,12,0.28) 62%, rgba(8,9,12,0.04) 100%)',
            }}
          />
          {/* Seamless Top & Bottom Blend into Page Canvas */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,9,12,0.55) 0%, rgba(8,9,12,0) 20%, rgba(8,9,12,0) 72%, #0C0D10 100%)',
            }}
          />
        </div>

        <ForgeEmberField variant="forge" density={16} />

        <div className="relative z-10 mx-auto max-w-[1240px] px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12 lg:px-8 lg:pt-20 lg:pb-14">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-amber-300/95">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.9)]" />
              <span>Unbroken Press LLC · 120+ Live Print Titles (EN · ES · DE · FR)</span>
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.25rem,5.1vw,4.35rem)] font-bold leading-[1.03] tracking-[-0.03em] text-white drop-shadow-[0_6px_24px_rgba(0,0,0,0.75)]">
              <span className="block">
                {languageFilter === 'es'
                  ? 'Historias Que Sostienen el Techo.'
                  : languageFilter === 'de'
                    ? 'Geschichten, die die Decke halten.'
                    : languageFilter === 'fr'
                      ? 'Des Histoires Qui Soutiennent le Plafond.'
                      : 'Stories That Hold the Ceiling.'}
              </span>
              <span className="block text-gold-foil">
                {languageFilter === 'es'
                  ? 'Herramientas Que Afilan la Mente.'
                  : languageFilter === 'de'
                    ? 'Werkzeuge, die den Geist schärfen.'
                    : languageFilter === 'fr'
                      ? 'Des Outils Qui Aiguisent l’Esprit.'
                      : 'Tools That Sharpen the Mind.'}
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-200/90 sm:text-base">
              {languageFilter === 'es' ? (
                <>
                  Editorial independiente de <strong className="font-semibold text-white">CJ GREEN &amp; SANDRA GREEN</strong> — fantasía oscura, tecno-thrillers marítimos, no ficción socrática sobre IA y libros educativos K–12 reparados con el espíritu del Kintsugi.
                </>
              ) : languageFilter === 'de' ? (
                <>
                  Unabhängiger Verlag von <strong className="font-semibold text-white">CJ GREEN &amp; SANDRA GREEN</strong> — Dark Fantasy, maritime Techno-Thriller, sokratische KI-Sachbücher und K–12-Arbeitsbücher im Geist des Kintsugi.
                </>
              ) : languageFilter === 'fr' ? (
                <>
                  Maison d’édition indépendante de <strong className="font-semibold text-white">CJ GREEN &amp; SANDRA GREEN</strong> — dark fantasy ouvrière, techno-thrillers maritimes, essais socratiques sur l’IA et cahiers de coloriage officiels réparés à l’or dans l’esprit du Kintsugi.
                </>
              ) : (
                <>
                  Independent publishing by <strong className="font-semibold text-white">CJ GREEN &amp; SANDRA GREEN</strong> — epic fantasy, maritime techno-thrillers, Socratic AI nonfiction, and K–12 classroom Flip-Books mended in the spirit of Kintsugi.
                </>
              )}
            </p>

            {/* Primary High-Contrast Storefront CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    'fiction',
                    languageFilter === 'es'
                      ? 'tab:es'
                      : languageFilter === 'de'
                        ? 'tab:de'
                        : languageFilter === 'fr'
                          ? 'tab:fr'
                          : 'tab:all'
                  )
                }
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-amber-400 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-[0_8px_24px_rgba(245,158,11,0.28)] transition-colors hover:bg-amber-300 cursor-pointer whitespace-nowrap"
              >
                <span>{uiCopy.actions.exploreFiction}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('learning')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-emerald-400/55 bg-emerald-950/65 px-5 py-2.5 text-sm font-semibold text-emerald-100 backdrop-blur-sm transition-colors hover:border-emerald-300 hover:bg-emerald-900/75 hover:text-white cursor-pointer whitespace-nowrap"
              >
                <GraduationCap className="h-4 w-4 text-emerald-300" aria-hidden="true" />
                <span>{uiCopy.nav.learning} (K–12)</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('vault')}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-white/20 bg-zinc-950/65 px-4 py-2.5 text-sm font-semibold text-zinc-100 backdrop-blur-sm transition-colors hover:border-amber-400/60 hover:text-amber-200 cursor-pointer whitespace-nowrap"
              >
                <Gift className="h-4 w-4 text-amber-300" aria-hidden="true" />
                <span>{uiCopy.actions.openFreeVault}</span>
              </button>
            </div>

            {/* Subtle Kintsugi Philosophy Line + Optional Audio Preview */}
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-zinc-400">
              <span className="font-mono tracking-[0.12em] uppercase text-amber-200/80">
                &ldquo;Unbroken doesn&rsquo;t mean never broken — it means repaired with gold.&rdquo;
              </span>
              {homeAudioSample && (
                <button
                  type="button"
                  onClick={() => toggleSample(homeAudioSample)}
                  className="inline-flex items-center gap-1.5 font-medium text-amber-300 transition-colors hover:text-amber-200 cursor-pointer"
                >
                  {isHomePreviewPlaying ? (
                    <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  )}
                  <Headphones className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {isHomePreviewPlaying ? 'Pause Book 1 Audio' : 'Preview Book 1 Audio (13:07)'}
                  </span>
                </button>
              )}
            </div>
          </div>

          {/* Sleek 5-Series Flagship Cover Showcase Strip (Language-Aware Editions) */}
          <div className="mt-10 border-t border-white/10 pt-7">
            <div className="flex items-center justify-between gap-4">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                {uiCopy.labels.flagshipImprints}
              </p>
              <button
                type="button"
                onClick={() =>
                  onNavigate(
                    'fiction',
                    languageFilter === 'es'
                      ? 'tab:es'
                      : languageFilter === 'de'
                        ? 'tab:de'
                        : languageFilter === 'fr'
                          ? 'tab:fr'
                          : 'tab:all'
                  )
                }
                className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 cursor-pointer"
              >
                <span>{uiCopy.actions.viewFullCatalog}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {flagshipStripItems.map((item) => (
                <button
                  key={`${languageFilter}-${item.title}`}
                  type="button"
                  onClick={() => onNavigate(item.view, item.itemId)}
                  className="group flex items-center gap-3 rounded-lg border border-white/10 bg-[#101218]/85 p-2.5 text-left backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-400/55 hover:bg-[#151822] cursor-pointer"
                >
                  <div className="h-16 w-11 shrink-0 overflow-hidden rounded-[2px] border border-white/15 bg-[#090A0E] shadow-md">
                    <img
                      src={resolveAssetUrl(item.cover)}
                      alt={`${item.title} — Unbroken Press`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-300/90 truncate">
                      {item.tag}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-semibold leading-tight text-white group-hover:text-amber-200 transition-colors line-clamp-2">
                      {item.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 3. Ten Forged Stones ("House of Imprints" Main Wall) — Progressive Disclosure */}
      <section className="py-10 sm:py-12">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-amber-400">
                {uiCopy.labels.houseOfImprints}
              </p>
              <h2 className="mt-0.5 font-display text-2xl font-semibold text-white sm:text-3xl">
                {uiCopy.labels.chooseYourWing}
              </h2>
            </div>
            <p className="text-xs text-zinc-400 sm:text-sm">
              Hover or focus any stone to preview · click to enter directly.
            </p>
          </div>

          {/* Recessed Dark Mortar Frame with 10 Carved Obsidian Kintsugi Stones */}
          <div className="mt-6 rounded-xl border border-white/10 bg-[#060709] p-3 sm:p-4 shadow-inner">
            <div className="grid grid-cols-1 gap-3 md:grid-cols-6">
              {IMPRINT_GATEWAYS.map((gw, index) => {
                const spanClass =
                  index >= 2 && index <= 7 ? 'md:col-span-2' : 'md:col-span-3';
                const meta = STONE_META_BY_ID[gw.id] || STONE_META_BY_ID['gw-fiction'];
                const isTouchExpanded = Boolean(expandedStones[gw.id]);
                const openWing = () => {
                  if (gw.isSanctumModal && onOpenSanctum) {
                    onOpenSanctum();
                  } else {
                    onNavigate(gw.view);
                  }
                };

                return (
                  <div
                    key={gw.id}
                    data-expanded={isTouchExpanded ? 'true' : 'false'}
                    style={{ animationDelay: `${index * 35}ms` }}
                    className={`forge-stone forge-stone-shell forge-stone-enter group ${spanClass}`}
                  >
                    {/* Subtle gold-lacquer Kintsugi seam + carved watermark */}
                    <div
                      aria-hidden="true"
                      className="forge-stone-watermark pointer-events-none"
                    >
                      <KintsugiStoneSeamOverlay variant={index} />
                      <div className={`pointer-events-none opacity-60 ${meta.accentText}`}>
                        <ForgeStoneSigil stoneId={gw.id} />
                      </div>
                    </div>

                    {/* Single-DOM Card Content (Zero Duplicate Text for SEO & Screen Readers) */}
                    <div className="forge-stone-body">
                      {/* Header Row: Primary Clickable Stone Trigger + Mobile Preview Toggle */}
                      <div className="forge-stone-header">
                        <button
                          type="button"
                          onClick={openWing}
                          className="forge-stone-trigger flex min-h-[84px] flex-1 flex-col justify-center px-5 py-4 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-amber-400 md:min-h-0 md:px-5 md:py-5"
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${meta.iconBg}`}
                            >
                              {renderStoneIcon(gw.id)}
                            </span>
                            <span className="font-mono text-xs font-bold tracking-[0.2em] text-zinc-400/90 tabular-nums">
                              {gw.index}
                            </span>
                            <span className={`truncate text-[10px] font-semibold tracking-wide uppercase ${meta.accentText}`}>
                              · {meta.imprintBadge}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                            {meta.visitorTitle}
                          </h3>
                        </button>

                        {/* Touch / Mobile Preview Toggle Button (Hidden on desktop hover devices) */}
                        <button
                          type="button"
                          onClick={() => toggleStonePreview(gw.id)}
                          aria-expanded={isTouchExpanded}
                          aria-controls={`stone-drawer-${gw.id}`}
                          aria-label={`Preview ${meta.visitorTitle}`}
                          className="forge-stone-touch-toggle mr-3 h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:border-amber-400/60 hover:text-amber-300 focus-visible:outline-2 focus-visible:outline-amber-400 cursor-pointer"
                        >
                          {isTouchExpanded ? (
                            <ChevronDown className="h-4 w-4 rotate-180 transition-transform" aria-hidden="true" />
                          ) : (
                            <HelpCircle className="h-4 w-4" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {/* Single Progressive Details Region (Reveals on Desktop Hover/Focus & Mobile Toggle) */}
                      <div
                        id={`stone-drawer-${gw.id}`}
                        data-open={isTouchExpanded ? 'true' : 'false'}
                        className="forge-stone-details disclosure-grid"
                      >
                        <div className="disclosure-inner">
                          <div
                            onClick={openWing}
                            className="forge-stone-details-inner cursor-pointer"
                          >
                            <p className="text-[12.5px] leading-snug text-stone-200">
                              {meta.hook}
                            </p>
                            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-2.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {(gw.id === 'gw-vault'
                                  ? [
                                      meta.pills[0],
                                      meta.pills[1],
                                      `${activeBookVaults.length} Live Vaults`,
                                    ]
                                  : meta.pills
                                ).map((pill) => (
                                  <span
                                    key={pill}
                                    className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${meta.pillClass}`}
                                  >
                                    {pill}
                                  </span>
                                ))}
                              </div>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  openWing();
                                }}
                                className="inline-flex items-center gap-1 rounded-md bg-amber-400 px-2.5 py-1 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-300 transition-colors cursor-pointer md:bg-transparent md:px-0 md:py-0 md:text-amber-300 md:hover:bg-transparent md:hover:text-amber-200"
                              >
                                <span>Enter Wing</span>
                                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {/* Compact 4-Path "Where Should I Start?" Compass */}
          <div className="mt-6 rounded-xl border border-white/10 bg-[#111319] p-4 sm:p-5">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-2">
                <Compass className="h-4 w-4 text-amber-400 shrink-0" aria-hidden="true" />
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-300">
                  First Visit? Where Should I Start?
                </p>
              </div>

              <div
                className="flex flex-wrap gap-1.5"
                role="tablist"
                aria-label="Choose your reader path"
              >
                {START_HERE_PATHS.map((path) => {
                  const active = path.id === startPathId;
                  return (
                    <button
                      key={path.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setStartPathId(path.id)}
                      className={`rounded-md border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        active
                          ? 'border-amber-400 bg-amber-500 text-zinc-950'
                          : 'border-white/12 bg-[#0B0D12] text-zinc-300 hover:border-amber-400/45 hover:text-white'
                      }`}
                    >
                      {path.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              className={`mt-4 flex flex-col gap-4 rounded-lg border bg-[#0A0C10] p-4 sm:flex-row sm:items-center sm:justify-between ${activeStartPath.accentBorder}`}
            >
              <div className="min-w-0">
                <p className={`font-mono text-[10px] font-semibold uppercase tracking-wider ${activeStartPath.accentText}`}>
                  Recommended Starting Point · {activeStartPath.shortDesc}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
                  {activeStartPath.recommendationTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                  {renderTextWithEcHartLinks(activeStartPath.recommendationBody, { onNavigate })}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate(activeStartPath.primaryView, activeStartPath.primaryItemId)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-amber-500 px-4 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-400 transition-colors cursor-pointer"
                >
                  <span>{activeStartPath.primaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate(activeStartPath.secondaryView, activeStartPath.secondaryItemId)
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white transition-colors cursor-pointer"
                >
                  <span>{activeStartPath.secondaryCta}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 4. Current Launch Spotlight & Featured Releases */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold tracking-wide text-yellow-300">
                <KintsugiDiamondIcon className="h-3.5 w-3.5 text-yellow-300" />
                <span>{uiCopy.labels.featuredReleases}</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                {uiCopy.labels.launchSpotlight}
              </h2>
            </div>

            {languageFilter === 'all' ? (
            <div
              className="inline-flex flex-wrap items-center self-start rounded-md border border-amber-400/35 bg-[#0F1117] p-1 text-xs font-semibold sm:self-auto"
              role="group"
              aria-label="Catalog Language Highlight"
            >
              {(
                [
                  { id: 'all', label: 'All Languages' },
                  { id: 'en', label: 'English' },
                  { id: 'es', label: 'Español (27)' },
                  { id: 'de', label: 'Deutsch (27)' },
                  { id: 'fr', label: 'Français (22)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCatalogLang(tab.id)}
                  aria-pressed={catalogLang === tab.id}
                  className={`rounded px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                    catalogLang === tab.id
                      ? 'bg-amber-400 text-zinc-950 font-bold'
                      : 'text-zinc-300 hover:text-amber-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            ) : (
              <button
                type="button"
                onClick={() => setLanguageFilter('all')}
                className="inline-flex items-center gap-1.5 self-start rounded-md border border-amber-400/40 bg-amber-500/12 px-3 py-1.5 text-xs font-semibold text-amber-200 hover:bg-amber-500/20 transition-colors cursor-pointer sm:self-auto whitespace-nowrap"
              >
                <span>{uiCopy.actions.switchToAllLanguages}</span>
              </button>
            )}
          </div>

          {/* Multilingual Spotlight Bar — Español (22 Editions Across All 4 Series) */}
          {showSpanish && (effectiveCatalogLang === 'all' || effectiveCatalogLang === 'es') && (
            <div className="mt-5 rounded-lg border border-amber-400/35 bg-gradient-to-r from-[#1A120A] via-[#131218] to-[#0E1118] px-4 py-3.5 sm:px-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex shrink-0 items-center -space-x-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', 'trans-es-1')}
                      aria-label="Inquebrantable, Sin Corona (La Marca Firme, Libro 1)"
                      className="h-16 w-11 overflow-hidden rounded-[2px] border border-amber-400/45 bg-[#0C0D11] transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <img
                        src={resolveAssetUrl('/src/assets/images/cover_inquebrantable_sin_corona.jpg')}
                        alt="Inquebrantable, Sin Corona — portada oficial en español por CJ GREEN"
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', 'trans-es-pe-1')}
                      aria-label="Trato de Primera Clase (La Trilogía de Port Eylisia, Libro 1)"
                      className="hidden h-16 w-11 overflow-hidden rounded-[2px] border border-amber-400/45 bg-[#0C0D11] transition-transform hover:-translate-y-0.5 sm:block cursor-pointer"
                    >
                      <img
                        src={resolveAssetUrl('/src/assets/images/cover_es_trato_de_primera_clase.jpg')}
                        alt="Trato de Primera Clase — portada oficial en español por CJ GREEN"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-emerald-300">
                        Catálogo en Español · 27 Ediciones
                      </span>
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                        4 Series Oficiales
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
                        Todas las Trilogías Completas
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-200">
                      {languageFilter === 'es' ? (
                        <>
                          Explora las 27 ediciones oficiales en español: <strong className="text-amber-200">La Marca Firme</strong> (Libros 1–10, El Arco Vivo y Piedras Angulares), <strong className="text-amber-200">La Trilogía de Port Eylisia</strong> (Libros 1–3), <strong className="text-amber-200">El Libro Mayor Dorado</strong> (Libros 1–3), <strong className="text-amber-200">¡Hey Clanker!</strong> (Libros 1–4) y 4 Cuadernos Oficiales de Colorear.
                        </>
                      ) : (
                        <>
                          Explore all 27 official Spanish editions: <strong className="text-amber-200">La Marca Firme</strong> (10 Books, Ómnibus &amp; Piedras Angulares), <strong className="text-amber-200">La Trilogía de Port Eylisia</strong> (Libros 1–3), <strong className="text-amber-200">El Libro Mayor Dorado</strong> (Libros 1–3), <strong className="text-amber-200">¡Hey Clanker!</strong> (Libros 1–4), and 4 Official Coloring Companions.
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction', 'tab:es')}
                    className="forge-cta inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-amber-400 px-3.5 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-amber-300 cursor-pointer"
                  >
                    <span>{uiCopy.actions.browseAllSpanish}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={localizeAmazonUrl('https://www.amazon.com/dp/B0HKHR8ZQW')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-200 whitespace-nowrap hover:bg-amber-500/20"
                  >
                    <span>Libro 1 (Amazon)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={localizeAmazonUrl('https://www.amazon.com/dp/B0HXX9986S')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap hover:border-amber-400/50 hover:text-white"
                  >
                    <span>Libro 2 (Amazon)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={localizeAmazonUrl('https://www.amazon.com/dp/B0HYD11Y3P')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-emerald-400/45 bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22"
                  >
                    <span>Libro 3 (Amazon)</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Multilingual Spotlight Bar — Deutsch (22 Editions Across All 4 Series) */}
          {showGerman && (effectiveCatalogLang === 'all' || effectiveCatalogLang === 'de') && (
            <div className="mt-4 rounded-lg border border-sky-400/35 bg-gradient-to-r from-[#0E1622] via-[#12141C] to-[#0D1017] px-4 py-3.5 sm:px-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex shrink-0 items-center -space-x-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', 'trans-de-1')}
                      aria-label="Ungebrochen, Ungekrönt (Das Ungebrochene Mal, Band 1)"
                      className="h-16 w-11 overflow-hidden rounded-[2px] border border-sky-400/45 bg-[#0C0D11] transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <img
                        src={resolveAssetUrl('/src/assets/images/cover_ungebrochen_ungekroent.jpg')}
                        alt="Ungebrochen, Ungekrönt — offizielle deutsche Ausgabe von CJ GREEN"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', 'trans-de-pe-1')}
                      aria-label="Erstklassige Behandlung (Die Port-Eylisia-Trilogie, Band 1)"
                      className="hidden h-16 w-11 overflow-hidden rounded-[2px] border border-sky-400/45 bg-[#0C0D11] transition-transform hover:-translate-y-0.5 sm:block cursor-pointer"
                    >
                      <img
                        src={resolveAssetUrl('/src/assets/images/cover_de_erstklassige_behandlung.jpg')}
                        alt="Erstklassige Behandlung — offizielle deutsche Ausgabe von CJ GREEN"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-sky-300">
                        Deutscher Katalog · 27 Ausgaben
                      </span>
                      <span className="rounded-full border border-sky-400/35 bg-sky-500/12 px-2 py-0.5 text-[10px] font-semibold text-sky-200">
                        4 Offizielle Reihen
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
                        Alle Trilogien Komplett
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-200">
                      {languageFilter === 'de' ? (
                        <>
                          Entdecke alle 27 offiziellen deutschen Ausgaben: <strong className="text-sky-200">Das Ungebrochene Mal</strong> (Bücher 1–10, Der Lebende Bogen &amp; Grundsteine 1–2), <strong className="text-sky-200">Die Port-Eylisia-Trilogie</strong> (Bände 1–3), <strong className="text-sky-200">Das Vergoldete Hauptbuch</strong> (Bände 1–3), <strong className="text-sky-200">Hey Clanker!</strong> (Bände 1–4) und 4 offizielle Malbücher.
                        </>
                      ) : (
                        <>
                          Explore all 27 official German editions: <strong className="text-sky-200">Das Ungebrochene Mal</strong> (Bücher 1–10, Der Lebende Bogen &amp; Grundsteine 1–2), <strong className="text-sky-200">Die Port-Eylisia-Trilogie</strong> (Bände 1–3), <strong className="text-sky-200">Das Vergoldete Hauptbuch</strong> (Bände 1–3), <strong className="text-sky-200">Hey Clanker!</strong> (Bände 1–4), and 4 Official Coloring Companions.
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction', 'tab:de')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-sky-400 px-3.5 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-sky-300 cursor-pointer"
                  >
                    <span>{uiCopy.actions.browseAllGerman}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Multilingual Spotlight Bar — Français (22 Commercial Editions Across All 4 Series) */}
          {showFrench && (effectiveCatalogLang === 'all' || effectiveCatalogLang === 'fr') && (
            <div className="mt-4 rounded-lg border border-indigo-400/35 bg-gradient-to-r from-[#111226] via-[#131420] to-[#0D1017] px-4 py-3.5 sm:px-5">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="flex shrink-0 items-center -space-x-2">
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', 'trans-fr-1')}
                      aria-label="Inébranlable, Sans Couronne (La Marque Indélébile, Livre 1)"
                      className="h-16 w-11 overflow-hidden rounded-[2px] border border-indigo-400/45 bg-[#0C0D11] transition-transform hover:-translate-y-0.5 cursor-pointer"
                    >
                      <img
                        src={resolveAssetUrl('/src/assets/images/cover_fr_inebranlable_sans_couronne.jpg')}
                        alt="Inébranlable, Sans Couronne — couverture française officielle par CJ GREEN"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('fiction', 'trans-fr-um-coloring')}
                      aria-label="Les Héros de l’Arche Vivante : Le Cahier de Coloriage Officiel"
                      className="hidden h-16 w-11 overflow-hidden rounded-[2px] border border-indigo-400/45 bg-[#0C0D11] transition-transform hover:-translate-y-0.5 sm:block cursor-pointer"
                    >
                      <img
                        src={resolveAssetUrl('/src/assets/images/cover_fr_les_heros_de_larche_vivante.jpg')}
                        alt="Les Héros de l’Arche Vivante — cahier de coloriage officiel en français par CJ GREEN"
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </button>
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-[11px] font-semibold tracking-wider uppercase text-indigo-300">
                        Catalogue Français · 22 Éditions
                      </span>
                      <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-semibold text-emerald-200">
                        1ère Édition Live (IngramSpark)
                      </span>
                      <span className="rounded-full border border-indigo-400/35 bg-indigo-500/12 px-2 py-0.5 text-[10px] font-semibold text-indigo-200">
                        22 Couvertures Françaises Localisées
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2 py-0.5 text-[10px] font-medium text-zinc-200">
                        58 ISBN Bowker Vérifiés
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm text-zinc-200">
                      {languageFilter === 'fr' ? (
                        <>
                          Découvrez les 22 éditions françaises officielles : <strong className="text-indigo-200">La Marque Indélébile</strong> (Livres 1–6, Intégrales 1 &amp; 2, Les Pierres d’Assise 1–2), <strong className="text-indigo-200">La Trilogie de Port-Eylisia</strong> (Livres 1–3), <strong className="text-indigo-200">Le Grand Livre Doré</strong> (Velours et Fer), <strong className="text-indigo-200">La Série Clanker</strong> (Livres 1–4) et 4 Cahiers de Coloriage Officiels.
                        </>
                      ) : (
                        <>
                          Explore all 22 official French editions: <strong className="text-indigo-200">La Marque Indélébile</strong> (Livres 1–6, Intégrales 1 &amp; 2, Les Pierres d’Assise 1–2), <strong className="text-indigo-200">La Trilogie de Port-Eylisia</strong> (Livres 1–3), <strong className="text-indigo-200">Le Grand Livre Doré</strong> (Velours et Fer), <strong className="text-indigo-200">La Série Clanker</strong> (Livres 1–4), and 4 Official Coloring Companions.
                        </>
                      )}
                    </p>
                  </div>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onNavigate('fiction', 'tab:fr')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md bg-indigo-400 px-3.5 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-indigo-300 cursor-pointer"
                  >
                    <span>{uiCopy.actions.browseAllFrench}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* #1 Prominent Launch Ad: First Class Treatment (The Port Eylisia Trilogy, Book 1 — Out Now on Amazon KDP) */}
          {showEnglish && (effectiveCatalogLang === 'all' || effectiveCatalogLang === 'en') && portEylisiaBook1 && (
            <article
              aria-label="New Release Spotlight: First Class Treatment by CJ Green"
              className="mt-6 overflow-hidden rounded-xl border-2 border-[#E59A38]/65 bg-gradient-to-br from-[#0E1D2C] via-[#071019] to-[#0D1A27] shadow-[0_20px_50px_rgba(0,0,0,0.65)]"
            >
              <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:p-8">
                {/* Official Book 1 Uncropped 2:3 Cover */}
                <div className="relative flex justify-center lg:col-span-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -m-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(229,154,56,0.20),transparent_68%)]"
                  />
                  <button
                    type="button"
                    onClick={() => onNavigate('port-eylisia', 'first-class-treatment')}
                    className="group relative block w-full max-w-[260px] overflow-hidden rounded-sm border border-[#2B435B] bg-[#071019] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.75)] transition-transform duration-200 hover:-translate-y-1 hover:border-[#E59A38] cursor-pointer"
                    aria-label="Explore First Class Treatment — Book 1 of The Port Eylisia Trilogy"
                  >
                    <div className="aspect-[2/3] w-full overflow-hidden bg-[#071019]">
                      <img
                        src={resolveAssetUrl(portEylisiaBook1.coverUrl)}
                        alt={portEylisiaBook1.coverAlt}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </button>
                </div>

                {/* Prominent Launch Copy & Direct Amazon KDP Format CTAs */}
                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1.5 rounded-sm bg-[#E59A38] px-2.5 py-1 text-[11px] font-bold tracking-wider uppercase text-[#071019]">
                        Out Now on Amazon KDP
                      </span>
                      <span className="font-mono text-[11px] text-[#9DB7CE]">
                        The Port Eylisia Trilogy · Book 1 of 3
                      </span>
                      <span aria-hidden="true" className="text-[#3B556E]">·</span>
                      <span className="text-emerald-300">Kindle · Paperback · Hardback</span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#F1F6FA]">
                      {portEylisiaBook1.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#9DB7CE]">
                      {portEylisiaBook1.subtitle} · by <strong className="text-[#F1F6FA]">CJ Green</strong>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#D2DFE9] sm:text-base">
                      {portEylisiaBook1.blurb}
                    </p>
                  </div>

                  {/* Direct Amazon Order Button + Barnes & Noble + Full Trilogy Link */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={localizeAmazonUrl(PORT_EYLISIA_BOOK1_AMAZON_URL)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="forge-cta inline-flex min-h-[44px] items-center gap-1.5 rounded-md bg-[#E59A38] px-5 py-2 text-xs font-bold text-[#071019] whitespace-nowrap hover:bg-[#F5B759] transition-colors"
                    >
                      <span>Read on Amazon</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    {(() => {
                      const pe1BnUrl = getBarnesAndNobleUrl(portEylisiaBook1);
                      if (!pe1BnUrl) return null;
                      return (
                        <a
                          href={pe1BnUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-emerald-400/50 bg-emerald-500/12 px-4 py-2 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22 transition-colors"
                        >
                          <span>{uiCopy.actions.barnesAndNoble}</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      );
                    })()}

                    <button
                      type="button"
                      onClick={() => onNavigate('port-eylisia')}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-md border border-[#3B556E] bg-[#0B1622] px-4 py-2 text-xs font-semibold text-[#E6EEF5] whitespace-nowrap hover:border-[#E59A38] hover:text-white transition-colors cursor-pointer"
                    >
                      <span>See All 3 Trilogy Books</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Trilogy Strip + Official ASIN & ISBNs */}
                  <div className="mt-5 flex flex-col gap-3 border-t border-[#22364A] pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="font-mono text-[11px] text-[#9DB7CE] tabular-nums space-y-0.5">
                      <p>
                        ASIN: <span className="text-[#F1F6FA]">{PORT_EYLISIA_BOOK1_ASIN}</span>
                        {' · '}
                        PB ISBN-13: <span className="text-[#F1F6FA]">{portEylisiaBook1.paperbackIsbn}</span>
                        {' · '}
                        HB ISBN-13: <span className="text-[#F1F6FA]">{portEylisiaBook1.hardbackIsbn}</span>
                      </p>
                      <p className="text-[#7E9AB3]">
                        Unbroken Press LLC · Followed by Book 2: <em>Complimentary Upgrade</em> &amp; Book 3: <em>Sovereign Class</em> (Coming Soon)
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {PORT_EYLISIA_BOOKS.map((book) => (
                        <button
                          key={book.id}
                          type="button"
                          onClick={() => onNavigate('port-eylisia', book.id)}
                          aria-label={`Open ${book.title} (${book.bookNumberLabel})`}
                          className="h-14 w-10 overflow-hidden rounded-[2px] border border-[#2B435B] bg-[#071019] p-0.5 transition-transform hover:-translate-y-0.5 hover:border-[#E59A38] cursor-pointer"
                        >
                          <img
                            src={resolveAssetUrl(book.coverUrl)}
                            alt={book.coverAlt}
                            loading="eager"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-contain"
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Featured Marquee Release: Clanker Book 3 (Streamlined with Collapsible Specs & Why Readers Love It) */}
          {showEnglish && (effectiveCatalogLang === 'all' || effectiveCatalogLang === 'en') && (
            <article className="mt-6 overflow-hidden rounded-xl border border-yellow-300/40 bg-gradient-to-br from-[#1D1B13] via-[#15161C] to-[#101218] shadow-[0_14px_36px_rgba(0,0,0,0.5)]">
              <div className="grid grid-cols-1 items-center gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:p-8">
                {/* Official Book Cover */}
                <div className="relative flex justify-center lg:col-span-4">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -m-4 rounded-full bg-[radial-gradient(circle_at_center,rgba(250,204,21,0.16),transparent_66%)]"
                  />
                  <a
                    href={localizeAmazonUrl('https://www.amazon.com/dp/B0HSKPXZR6')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="forge-cover-pedestal group relative block w-full max-w-[260px] overflow-hidden rounded-sm border border-yellow-300/40 bg-[#0C0D11] p-2 shadow-[0_16px_36px_rgba(0,0,0,0.7)]"
                    aria-label="Order Hey Clanker, How Many Acorns Does One Squirrel Need? on Amazon"
                  >
                    <img
                      src={resolveAssetUrl('/src/assets/images/cover_clanker_acorns_official.jpg')}
                      alt="Hey Clanker, How Many Acorns Does One Squirrel Need? by CJ Green & Gemini — Official Book Cover"
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-auto w-full rounded-[2px] object-contain"
                    />
                  </a>
                </div>

                {/* Tight Spotlight Copy + Progressive Disclosure */}
                <div className="flex flex-col justify-between lg:col-span-8">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                      <span className="rounded-full border border-yellow-300/40 bg-yellow-400/15 px-2.5 py-0.5 text-[11px] text-yellow-200">
                        New Release · Nov 2026
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-200">
                        The Clanker Series · Book 3
                      </span>
                      <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 text-[11px] text-zinc-300">
                        Kindle+ · Print · Hardcover
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.45rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                      Hey Clanker, How Many Acorns Does One Squirrel Need?
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                      A squirrel buries enough acorns for winter and stops, while humans build pyramids and billionaire bunkers chasing infinite growth. Putting 25 years of restaurant kitchens, middle-school science, and an unfiltered Gemini AI dialogue on one whiteboard, CJ Green exposes why hoarding is really fear in a luxury suit.
                    </p>
                  </div>

                  {/* Primary Action Buttons (Direct Format Links for Kindle+, Paperback & Hardcover) */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5">
                    <a
                      href={localizeAmazonUrl('https://www.amazon.com/dp/B0HSKPXZR6')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="forge-cta inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-yellow-300 px-4 py-2 text-xs font-bold text-zinc-950 whitespace-nowrap hover:bg-yellow-200"
                    >
                      <span>Kindle / Kindle+</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={localizeAmazonUrl('https://www.amazon.com/dp/B0HSKPXZR6')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-yellow-300/45 bg-yellow-300/12 px-4 py-2 text-xs font-semibold text-yellow-100 whitespace-nowrap hover:bg-yellow-300/22"
                    >
                      <span>Paperback</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href={localizeAmazonUrl('https://www.amazon.com/dp/B0HSKVFZ8G')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-yellow-300/45 bg-yellow-300/12 px-4 py-2 text-xs font-semibold text-yellow-100 whitespace-nowrap hover:bg-yellow-300/22"
                    >
                      <span>Hardcover</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <a
                      href="https://www.barnesandnoble.com/s/9798953160445"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-emerald-400/50 bg-emerald-500/12 px-3.5 py-2 text-xs font-semibold text-emerald-200 whitespace-nowrap hover:bg-emerald-500/22"
                    >
                      <span>{uiCopy.actions.barnesAndNoble}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      onClick={() => onNavigate('nonfiction', 'clanker-3')}
                      className="forge-cta-ghost inline-flex min-h-[42px] items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-4 py-2 text-xs font-semibold text-zinc-100 whitespace-nowrap hover:border-yellow-300/50 hover:text-yellow-100 cursor-pointer"
                    >
                      <span>Read Excerpt</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Compact Expandable Drawers for Specs/ISBNs & 3 Callout Points */}
                  <div className="mt-4 flex flex-wrap items-start gap-3 border-t border-yellow-300/15 pt-4">
                    <DisclosurePanel
                      label="Specs & ISBNs"
                      variant="pill"
                      className="min-w-[160px]"
                    >
                      <div className="rounded-md border border-white/10 bg-[#0D0F15] p-3.5 text-xs text-zinc-300 space-y-1">
                        <p>
                          <strong className="text-zinc-100">Authors:</strong> CJ Green &amp; Gemini (following the Amazon Bestseller <em>Hey Clanker?</em>)
                        </p>
                        <p className="font-mono text-[11px] text-amber-200">
                          Paperback ASIN: B0HSKPXZR6 (ISBN-13: 979-8-953160-44-5) · Hardcover ASIN: B0HSKVFZ8G (ISBN-13: 979-8-953160-45-2)
                        </p>
                        <p className="text-zinc-400">
                          Formats: Kindle eBook, Trade Paperback, Hardcover + YouTube Whiteboard companion series.
                        </p>
                      </div>
                    </DisclosurePanel>

                    <DisclosurePanel
                      label="Why Readers Love It"
                      variant="pill"
                      className="flex-1 min-w-[200px]"
                    >
                      <div className="grid grid-cols-1 gap-3 rounded-md border border-white/10 bg-[#0D0F15] p-4 sm:grid-cols-3">
                        <div className="text-xs leading-relaxed text-zinc-300">
                          <span className="block font-mono font-semibold text-yellow-300">
                            01. STANDALONE READY
                          </span>
                          <span className="mt-1 block">
                            Reads completely standalone or as Book 3 of The Clanker Series.
                          </span>
                        </div>
                        <div className="text-xs leading-relaxed text-zinc-300">
                          <span className="block font-mono font-semibold text-yellow-300">
                            02. KITCHEN-LINE CLARITY
                          </span>
                          <span className="mt-1 block">
                            Exponential math, biology, and human greed unpacked in plain English.
                          </span>
                        </div>
                        <div className="text-xs leading-relaxed text-zinc-300">
                          <span className="block font-mono font-semibold text-yellow-300">
                            03. EVERY FORMAT LIVE
                          </span>
                          <span className="mt-1 block">
                            Available in Kindle, Paperback, and Hardcover with companion whiteboard videos.
                          </span>
                        </div>
                      </div>
                    </DisclosurePanel>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Supporting Current Launches (Clean 1-Sentence Hook + Scannable Pills) */}
          {showEnglish && (effectiveCatalogLang === 'all' || effectiveCatalogLang === 'en') && (
            <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-2">
              {FEATURED_SPOTLIGHTS.filter((item) => item.id !== 'spot-acorns').map((item) => {
                const compact = SECONDARY_SPOTLIGHT_META[item.id];
                return (
                  <article
                    key={item.id}
                    className="forge-card group grid grid-cols-1 overflow-hidden rounded-lg border border-white/10 bg-[#14161B] hover:border-amber-400/35 sm:grid-cols-12"
                  >
                    <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-[#0E1016] p-3 sm:col-span-5 sm:aspect-auto">
                      <img
                        src={resolveAssetUrl(item.imageUrl)}
                        alt={item.title}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full max-h-[200px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5 sm:col-span-7">
                      <div>
                        <div className="flex flex-wrap gap-1.5">
                          {(compact?.pills ?? [item.imprint]).map((pill) => (
                            <span
                              key={pill}
                              className="rounded-full border border-amber-400/25 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-200"
                            >
                              {pill}
                            </span>
                          ))}
                        </div>
                        <h3 className="mt-2.5 font-display text-xl font-semibold leading-snug text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                          {compact?.hook ?? item.description}
                        </p>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-3.5">
                        <button
                          type="button"
                          onClick={() => onNavigate(item.targetView, item.targetItemId)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-400 hover:text-amber-300 cursor-pointer whitespace-nowrap"
                        >
                          <span>{item.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </button>

                        <a
                          href={localizeAmazonUrl(item.externalUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 hover:text-white whitespace-nowrap"
                        >
                          <span>Amazon</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <div className="kintsugi-divider" aria-hidden="true" />

      {/* 5. Merged VIP Reader Circle & Live $0.00 BookFunnel Vaults (Single Clean Split Section) */}
      <section className="py-12 sm:py-14">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-amber-500/30 bg-gradient-to-b from-[#161820] to-[#12141A] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_18px_40px_-14px_rgba(0,0,0,0.65)] sm:p-7">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* LEFT: Compact VIP Reader Circle + Free Pack Selector + Direct BookFunnel CTA */}
              <div className="lg:col-span-6">
                <p className="text-xs font-semibold tracking-wide uppercase text-amber-400">
                  VIP Reader Circle &amp; Free Starter Packs
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-white">
                  Claim the Free Prequel &amp; Classroom CER Pack
                </h2>
                <p className="mt-2 text-sm text-zinc-300">
                  Get <strong className="text-white">The Spill at the High Seam</strong> and our ready-to-print <strong className="text-white">AzSCI CER Lab Pack</strong> directly from CJ &amp; Sandra Green.
                </p>

                {submitted ? (
                  <div className="forge-success-pop forge-celebration-ring mt-4 rounded-md border border-emerald-500/35 bg-emerald-500/10 p-5">
                    <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Welcome to the Unbroken Circle</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-200">
                      Recorded <span className="font-mono text-white">{email}</span> for your{' '}
                      {track === 'fiction'
                        ? 'Fiction Prequel Novella'
                        : track === 'educator'
                          ? 'Classroom CER Sample Pack'
                          : 'Prequel Novella + CER Sample Pack'}
                      . Questions? Email{' '}
                      <a
                        href={`mailto:${STUDIO_INFO.email}?subject=VIP%20Reader%20Circle%20%26%20Sample%20Pack`}
                        className="underline text-amber-300"
                      >
                        {STUDIO_INFO.email}
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setEmail('');
                      }}
                      className="mt-3 text-xs font-medium text-zinc-400 underline hover:text-white cursor-pointer"
                    >
                      Register another email
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate className="mt-4 space-y-3">
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        [
                          { id: 'both', label: 'Both Packs' },
                          { id: 'fiction', label: 'Prequel Only' },
                          { id: 'educator', label: 'CER Educator Pack' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setTrack(opt.id)}
                          className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap cursor-pointer transition-colors ${
                            track === opt.id
                              ? 'bg-amber-500 font-semibold text-zinc-950 shadow-sm'
                              : 'border border-white/10 bg-[#0E1015] text-zinc-300 hover:border-amber-400/40 hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <label htmlFor="vip-email" className="sr-only">
                        Email address
                      </label>
                      <div className="relative flex-1">
                        <Mail
                          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
                          aria-hidden="true"
                        />
                        <input
                          id="vip-email"
                          type="email"
                          value={email}
                          onChange={(e) => {
                            setEmail(e.target.value);
                            if (formError) setFormError('');
                          }}
                          placeholder="you@domain.com"
                          className={`min-h-[42px] w-full rounded-md border bg-[#0C0D10] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-amber-400 focus:outline-none ${
                            formError ? 'border-rose-400/70' : 'border-white/15'
                          }`}
                        />
                      </div>
                      <button
                        type="submit"
                        className="forge-cta inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md bg-amber-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 whitespace-nowrap hover:bg-amber-400 cursor-pointer"
                      >
                        <span>Send Free Pack</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    {formError && (
                      <p
                        key={errorShakeKey}
                        className="forge-error-shake text-xs font-medium text-rose-400"
                        role="alert"
                      >
                        {formError}
                      </p>
                    )}
                  </form>
                )}

                <div className="mt-4 pt-3 border-t border-white/10">
                  <a
                    href="https://dl.bookfunnel.com/dpjga6zfqo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap"
                  >
                    <span>Or grab the free prequel directly on BookFunnel</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* RIGHT: 3 Ultra-Compact Live $0.00 BookFunnel Vault Tiles */}
              <div className="border-t border-white/10 pt-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase text-emerald-400">
                    <ForgedSparkIcon className="h-3.5 w-3.5 text-emerald-400" />
                    <span>{activeBookVaults.length} Verified $0.00 BookFunnel Vaults</span>
                  </p>
                  <button
                    type="button"
                    onClick={() => onNavigate('vault')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:text-amber-200 whitespace-nowrap cursor-pointer"
                  >
                    <span>View All {activeBookVaults.length} Live Vaults</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>

                {featuredHomeVaults.length > 0 && (
                  <div className="mt-3.5 space-y-2.5">
                    {featuredHomeVaults.map((vault) => {
                      const isNonFiction = vault.category === 'nonfiction';
                      return (
                        <article
                          key={vault.id}
                          className="group rounded-lg border border-white/10 bg-[#0E1015] px-4 py-3 transition-colors hover:border-amber-400/45"
                        >
                          <div className="flex items-center justify-between gap-3">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-[10px]">
                                <span
                                  className={`font-semibold ${
                                    isNonFiction ? 'text-yellow-300' : 'text-emerald-300'
                                  }`}
                                >
                                  {vault.badge}
                                </span>
                                <span className="font-mono text-zinc-500">
                                  Ends {formatVaultCloseDate(vault.expiresAt)}
                                </span>
                              </div>
                              <h3 className="mt-0.5 truncate font-display text-sm font-semibold text-white">
                                {vault.title}
                              </h3>
                            </div>

                            <a
                              href={vault.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={`inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-md px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors ${
                                isNonFiction
                                  ? 'bg-yellow-300 text-zinc-950 hover:bg-yellow-200'
                                  : 'bg-emerald-500 text-slate-950 hover:bg-emerald-400'
                              }`}
                            >
                              <span>$0.00</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          </div>

                          {/* Progressive disclosure preview on hover/focus */}
                          <p className="mt-1 hidden text-xs leading-relaxed text-zinc-400 group-hover:block group-focus-within:block">
                            {vault.description}
                          </p>
                        </article>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Sleek 4-Site Network Visual Badge Bar */}
      <section className="border-t border-amber-400/20 bg-gradient-to-b from-[#0A0B10] via-[#100E0C] to-[#08090C] py-7">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 rounded-lg border border-amber-400/30 bg-[#0D0E14]/95 px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-amber-300 uppercase">
                Unbroken Press 4-Site Network
              </p>
              <p className="mt-0.5 text-sm font-medium text-zinc-200">
                Carry your Three Engines Sanctum shards across our three live companion realms.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href="https://brainsblaster.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/40 bg-sky-500/10 px-3.5 py-2 text-xs font-bold text-sky-200 transition-colors hover:border-sky-300 hover:bg-sky-500/20"
              >
                <span>BrainsBlaster.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://evocrush.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/40 bg-emerald-500/10 px-3.5 py-2 text-xs font-bold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20"
              >
                <span>EvoCrush.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href="https://living-arch.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/45 bg-amber-500/15 px-3.5 py-2 text-xs font-bold text-amber-200 transition-colors hover:border-amber-300 hover:bg-amber-500/25"
              >
                <span>Living-Arch.com</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
