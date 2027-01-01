/* Copyright (c) 2026–2027 Unbroken Press LLC. All Rights Reserved. */
import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileCheck2,
  FileText,
  Mail,
  Package,
  Plus,
  Printer,
  ShieldCheck,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { ViewId } from '../data/catalogData';
import { STATE_BOWKER_ISBNS, US_SCIENCE_JURISDICTIONS } from '../data/usJurisdictionsData';

interface EsaStorefrontViewProps {
  onNavigate?: (view: ViewId, itemId?: string) => void;
}

type BundleCategory = 'print' | 'digital';
type GradeChoice = '6' | '7' | '8' | '6-8' | 'K-4' | '5-8' | 'K-8';

interface EsaBundle {
  id: string;
  category: BundleCategory;
  name: string;
  shortSpec: string;
  secularDescription: string;
  unitPrice: number;
  shippingPerOrder: number;
  shippingLabel: string;
  badge?: string;
  defaultGrade: GradeChoice;
  supportsStateIsbn: boolean;
  isbnRole?: 'student' | 'teacher' | 'both' | 'all6';
  fixedIsbn?: string;
  fixedJurisdictionLabel?: string;
}

const ACTIVE_ESA_STATES = ['AZ', 'CA', 'TX', 'FL', 'NY', 'GA', 'OH', 'PA', 'IL', 'NC'] as const;
type ActiveStateCode = (typeof ACTIVE_ESA_STATES)[number];

const PRINT_BUNDLES: EsaBundle[] = [
  {
    id: 'esa-single-flipbook',
    category: 'print',
    name: 'Single Student 2-in-1 Science Flip-Book',
    shortSpec: '1 Printed 8.5" × 11" Workbook · 156 Pages · Reversible CER + Flashcards',
    secularDescription:
      'Secular, state-standards-aligned reversible 2-in-1 middle school science workbook (Side A: Claim-Evidence-Reasoning inquiry labs & academic reference guides; Side B: vocabulary flashcards & mastery logs).',
    unitPrice: 16.99,
    shippingPerOrder: 4.0,
    shippingLabel: '+ $4.00 Shipping',
    defaultGrade: '8',
    supportsStateIsbn: true,
    isbnRole: 'student',
  },
  {
    id: 'esa-single-teacher',
    category: 'print',
    name: "Single Teacher's Guide (Parent Answer Key Edition)",
    shortSpec: '1 Printed 8.5" × 11" Desk Edition · Full Answer Keys & Scored CER Exemplars',
    secularDescription:
      'Secular parent/educator answer key companion with complete answer keys, scored 0–4 CER rubrics, pacing calendar, and 4-language ELL glossary.',
    unitPrice: 39.99,
    shippingPerOrder: 4.0,
    shippingLabel: '+ $4.00 Shipping',
    defaultGrade: '8',
    supportsStateIsbn: true,
    isbnRole: 'teacher',
  },
  {
    id: 'esa-grade-kit',
    category: 'print',
    name: 'Complete Grade-Level Homeschool Kit',
    shortSpec: "1 Student 2-in-1 Flip-Book + 1 Teacher's Guide (2 Printed Books)",
    secularDescription:
      'Complete 1-year open-and-go secular middle school science curriculum kit: 1 Student 2-in-1 Flip-Book paired with 1 separate Parent/Teacher Answer Key Guide.',
    unitPrice: 54.99,
    shippingPerOrder: 0,
    shippingLabel: 'FREE Shipping',
    badge: 'Most Popular',
    defaultGrade: '8',
    supportsStateIsbn: true,
    isbnRole: 'both',
  },
  {
    id: 'esa-3year-bundle',
    category: 'print',
    name: 'Complete 3-Year Middle School Science Bundle (Grades 6–8)',
    shortSpec: "All 6 Printed Books: 6th, 7th & 8th Student Flip-Books + All 3 Teacher's Guides",
    secularDescription:
      'Complete 3-year secular middle school science curriculum (Grades 6, 7, and 8): 3 Student 2-in-1 Flip-Books and 3 matching Parent/Teacher Answer Key Guides.',
    unitPrice: 149.99,
    shippingPerOrder: 0,
    shippingLabel: 'FREE Shipping',
    badge: 'Best Multi-Year Value',
    defaultGrade: '6-8',
    supportsStateIsbn: true,
    isbnRole: 'all6',
  },
  {
    id: 'esa-coop-10',
    category: 'print',
    name: "Microschool / Co-op 10-Student Pack + Free Teacher's Guide",
    shortSpec: "10 Student 2-in-1 Flip-Books + 1 Complimentary Teacher's Guide ($39.99 value)",
    secularDescription:
      'Secular microschool/co-op science curriculum bundle: 10 printed Student 2-in-1 Science Flip-Books plus 1 complimentary Teacher Answer Key Guide.',
    unitPrice: 159.99,
    shippingPerOrder: 0,
    shippingLabel: 'FREE Shipping',
    defaultGrade: '8',
    supportsStateIsbn: true,
    isbnRole: 'both',
  },
  {
    id: 'esa-coop-25',
    category: 'print',
    name: "Microschool / Co-op 25-Student Pack + Free Teacher's Guide",
    shortSpec: "25 Student 2-in-1 Flip-Books + 1 Complimentary Teacher's Guide ($39.99 value)",
    secularDescription:
      'Secular microschool/co-op full-cohort science curriculum bundle: 25 printed Student 2-in-1 Science Flip-Books plus 1 complimentary Teacher Answer Key Guide.',
    unitPrice: 374.99,
    shippingPerOrder: 0,
    shippingLabel: 'FREE Shipping',
    defaultGrade: '8',
    supportsStateIsbn: true,
    isbnRole: 'both',
  },
];

const DIGITAL_BUNDLES: EsaBundle[] = [
  {
    id: 'esa-digital-az-ms-sci',
    category: 'digital',
    name: 'Arizona Middle School Science Digital Mega-Bundle (Grades 6–8)',
    shortSpec: 'Phenomenon Coloring & CER Packs · Full-Color + B&W Printable PDFs + Answer Keys',
    secularDescription:
      'Secular Arizona Science Standards (AzSCI) Grades 6–8 digital curriculum bundle: Phenomenon Coloring & Claim-Evidence-Reasoning (CER) inquiry labs with complete answer keys.',
    unitPrice: 24.99,
    shippingPerOrder: 0,
    shippingLabel: 'Instant Digital Delivery',
    badge: 'Zero Out-of-Pocket ESA',
    defaultGrade: '6-8',
    supportsStateIsbn: false,
  },
  {
    id: 'esa-digital-az-g6-math',
    category: 'digital',
    name: 'Arizona 6th Grade Math Brain-Breaks Digital Mega-Bundle',
    shortSpec: '29 Arizona Math Standards · 184 Printable Pages · Complete Answer Keys',
    secularDescription:
      'Secular Arizona 6th Grade Mathematics standards-aligned digital practice bundle covering 29 standards across 184 structured pages with parent answer keys.',
    unitPrice: 14.99,
    shippingPerOrder: 0,
    shippingLabel: 'Instant Digital Delivery',
    defaultGrade: '6',
    supportsStateIsbn: false,
  },
  {
    id: 'esa-digital-az-k5-sci',
    category: 'digital',
    name: 'Arizona K–5 Elementary Science Phenomenon Coloring & CER Complete Pack',
    shortSpec: 'Grades K–5 Complete Digital Curriculum · Secular AzSS Alignment + Keys',
    secularDescription:
      'Secular Arizona K–5 Elementary Science digital curriculum pack combining hands-on phenomenon coloring models, structured CER prompts, and parent answer keys.',
    unitPrice: 29.99,
    shippingPerOrder: 0,
    shippingLabel: 'Instant Digital Delivery',
    defaultGrade: '6-8',
    supportsStateIsbn: false,
  },
];

const PBIS_PLAYBOOK_BUNDLES: EsaBundle[] = [
  {
    id: 'pbis-vol1-k4',
    category: 'print',
    name: 'The Turnkey Elementary PBIS Playbook (Grades K–4) — Vol. I',
    shortSpec: '200 Pages · 8.5" × 11" · English US + Reproducible Bilingual ES Forms',
    secularDescription:
      'Secular K–4 small-school & microschool PBIS implementation guide by UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN with 10 visual matrices, 12 story lessons, Calm-Down Corner kits, Tier 2 CICO, and bilingual EN/ES forms.',
    unitPrice: 29.99,
    shippingPerOrder: 4.0,
    shippingLabel: '+ $4.00 Shipping',
    badge: 'Vol. I · Grades K–4',
    defaultGrade: 'K-4',
    supportsStateIsbn: false,
    fixedIsbn: 'Paperback ISBN-13: 979-8-94602-413-6',
    fixedJurisdictionLabel: 'US English Edition + Bilingual EN/ES Forms',
  },
  {
    id: 'pbis-vol2-58',
    category: 'print',
    name: 'The Turnkey Middle School PBIS Playbook (Grades 5–8) — Vol. II',
    shortSpec: '204 Pages · 8.5" × 11" · English US + Reproducible Bilingual ES Forms',
    secularDescription:
      'Secular Grades 5–8 small-school & microschool PBIS implementation guide by UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN with 9 matrices, 12 launch lessons, Minor/Major flowcharts, Tier 2 CICO, restorative forms, and bilingual EN/ES forms.',
    unitPrice: 29.99,
    shippingPerOrder: 4.0,
    shippingLabel: '+ $4.00 Shipping',
    badge: 'Vol. II · Grades 5–8',
    defaultGrade: '5-8',
    supportsStateIsbn: false,
    fixedIsbn: 'Paperback ISBN-13: 979-8-94602-412-9',
    fixedJurisdictionLabel: 'US English Edition + Bilingual EN/ES Forms',
  },
  {
    id: 'pbis-vol3-k8',
    category: 'print',
    name: 'The Turnkey K–8 Small-School PBIS Campus Playbook (Unified Edition) — Vol. III',
    shortSpec: '408 Pages · 8.5" × 11" · Vol. I + Vol. II + Vertical K–8 Bridge + Bilingual ES Forms',
    secularDescription:
      'Complete 408-page Master Campus Edition by UNBROKEN LEARNING • CJ GREEN & SANDRA GREEN combining Vol. I (K–4), Vol. II (5–8), Vertical K–8 Alignment Bridge, 30-min staff PD, and reproducible bilingual EN/ES forms.',
    unitPrice: 44.99,
    shippingPerOrder: 0,
    shippingLabel: 'FREE Shipping',
    badge: 'Master Campus Edition',
    defaultGrade: 'K-8',
    supportsStateIsbn: false,
    fixedIsbn: 'Paperback ISBN-13: 979-8-94602-414-3',
    fixedJurisdictionLabel: 'US English Edition + Bilingual EN/ES Forms',
  },
];

const ALL_ESA_BUNDLES: EsaBundle[] = [...PRINT_BUNDLES, ...PBIS_PLAYBOOK_BUNDLES, ...DIGITAL_BUNDLES];

interface InvoiceLineItem {
  rowId: string;
  bundleId: string;
  quantity: number;
  stateCode: ActiveStateCode;
  grade: GradeChoice;
}

function resolveBundleIsbnSummary(
  bundle: EsaBundle,
  stateCode: ActiveStateCode,
  grade: GradeChoice
): string {
  if (bundle.fixedIsbn) return bundle.fixedIsbn;
  if (!bundle.supportsStateIsbn) return 'Digital Curriculum License (PDF)';
  const set = STATE_BOWKER_ISBNS[stateCode];
  if (!set) return 'Bowker ISBN-13 Verified';

  if (bundle.isbnRole === 'all6' || grade === '6-8') {
    return `Student ISBNs: ${set.student[6]}, ${set.student[7]}, ${set.student[8]} | Teacher ISBNs: ${set.teacher[6]}, ${set.teacher[7]}, ${set.teacher[8]}`;
  }
  const gNum: 6 | 7 | 8 = grade === '6' ? 6 : grade === '7' ? 7 : 8;
  if (bundle.isbnRole === 'student') {
    return `Paperback ISBN-13: ${set.student[gNum]}`;
  }
  if (bundle.isbnRole === 'teacher') {
    return `Teacher Edition ISBN-13: ${set.teacher[gNum]}`;
  }
  return `Student ISBN-13: ${set.student[gNum]} | Teacher ISBN-13: ${set.teacher[gNum]}`;
}

function escapeHtml(raw: string): string {
  return raw
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const EsaStorefrontView: React.FC<EsaStorefrontViewProps> = ({ onNavigate }) => {
  const [lineItems, setLineItems] = useState<InvoiceLineItem[]>([
    {
      rowId: 'row-1',
      bundleId: 'esa-grade-kit',
      quantity: 1,
      stateCode: 'AZ',
      grade: '8',
    },
  ]);
  const [parentName, setParentName] = useState('');
  const [parentEmail, setParentEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [invoiceNumber] = useState(
    () => `UP-ESA-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`
  );
  const [showInvoicePreview, setShowInvoicePreview] = useState(false);

  const invoiceDate = useMemo(
    () =>
      new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    []
  );

  const stateMetaByCode = useMemo(() => {
    const map = new Map<string, { name: string; examName: string; standardsName: string }>();
    for (const j of US_SCIENCE_JURISDICTIONS) {
      map.set(j.code, {
        name: j.name,
        examName: j.examName,
        standardsName: j.standardsName,
      });
    }
    return map;
  }, []);

  const computedRows = useMemo(() => {
    return lineItems.map((item) => {
      const bundle = ALL_ESA_BUNDLES.find((b) => b.id === item.bundleId) || ALL_ESA_BUNDLES[0];
      const stInfo = stateMetaByCode.get(item.stateCode);
      const qty = Math.max(1, item.quantity);
      const lineTotal = Math.round(bundle.unitPrice * qty * 100) / 100;
      const isbnText = resolveBundleIsbnSummary(bundle, item.stateCode, item.grade);
      return {
        ...item,
        bundle,
        stInfo,
        qty,
        lineTotal,
        isbnText,
      };
    });
  }, [lineItems, stateMetaByCode]);

  const subtotal = useMemo(
    () => Math.round(computedRows.reduce((sum, r) => sum + r.lineTotal, 0) * 100) / 100,
    [computedRows]
  );

  const shippingTotal = useMemo(() => {
    const hasFreeShipQualifyingBundle = computedRows.some(
      (r) => r.bundle.category === 'print' && r.bundle.shippingPerOrder === 0
    );
    if (hasFreeShipQualifyingBundle) return 0;
    const printSingleShipping = computedRows.reduce(
      (sum, r) => sum + (r.bundle.shippingPerOrder > 0 ? r.bundle.shippingPerOrder : 0),
      0
    );
    return printSingleShipping > 0 ? 4.0 : 0;
  }, [computedRows]);

  const grandTotal = useMemo(
    () => Math.round((subtotal + shippingTotal) * 100) / 100,
    [subtotal, shippingTotal]
  );

  const handleQuickSelectBundle = (bundle: EsaBundle) => {
    setLineItems((prev) => {
      const existing = prev.find((r) => r.bundleId === bundle.id);
      if (existing) {
        return prev.map((r) =>
          r.rowId === existing.rowId ? { ...r, quantity: r.quantity + 1 } : r
        );
      }
      return [
        ...prev,
        {
          rowId: `row-${Date.now()}`,
          bundleId: bundle.id,
          quantity: 1,
          stateCode: 'AZ',
          grade: bundle.defaultGrade,
        },
      ];
    });
    setShowInvoicePreview(true);
    window.setTimeout(() => {
      document.getElementById('esa-invoice-generator')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const handleAddRow = () => {
    setLineItems((prev) => [
      ...prev,
      {
        rowId: `row-${Date.now()}`,
        bundleId: 'esa-single-flipbook',
        quantity: 1,
        stateCode: 'AZ',
        grade: '8',
      },
    ]);
  };

  const handleUpdateRow = (rowId: string, patch: Partial<InvoiceLineItem>) => {
    setLineItems((prev) =>
      prev.map((r) => (r.rowId === rowId ? { ...r, ...patch } : r))
    );
  };

  const handleRemoveRow = (rowId: string) => {
    setLineItems((prev) => (prev.length > 1 ? prev.filter((r) => r.rowId !== rowId) : prev));
  };

  const handlePrintPdfInvoice = () => {
    setShowInvoicePreview(true);
    const rowsHtml = computedRows
      .map((r) => {
        const gradeLabel =
          r.grade === '6-8'
            ? 'Grades 6–8'
            : r.grade === 'K-4'
              ? 'Grades K–4'
              : r.grade === '5-8'
                ? 'Grades 5–8'
                : r.grade === 'K-8'
                  ? 'Grades K–8'
                  : `${r.grade}th Grade`;
        const stateLabel = r.bundle.fixedJurisdictionLabel
          ? r.bundle.fixedJurisdictionLabel
          : r.bundle.supportsStateIsbn
            ? `${r.stInfo?.name || r.stateCode} (${r.stInfo?.examName || r.stateCode})`
            : 'Arizona Standards (AzSS / AzSCI)';
        return `
          <tr>
            <td style="padding:10px 8px;border-bottom:1px solid #e2e8f0;vertical-align:top;">
              <div style="font-weight:700;color:#0f172a;">${escapeHtml(r.bundle.name)}</div>
              <div style="font-size:11px;color:#334155;margin-top:2px;">${escapeHtml(stateLabel)} · ${escapeHtml(gradeLabel)}</div>
              <div style="font-size:11px;color:#475569;margin-top:3px;">${escapeHtml(r.bundle.secularDescription)}</div>
              <div style="font-family:monospace;font-size:10px;color:#0f766e;margin-top:4px;">${escapeHtml(r.isbnText)}</div>
            </td>
            <td style="padding:10px 8px;border-bottom:1px solid #e2e8f0;text-align:center;vertical-align:top;">${r.qty}</td>
            <td style="padding:10px 8px;border-bottom:1px solid #e2e8f0;text-align:right;vertical-align:top;">$${r.bundle.unitPrice.toFixed(2)}</td>
            <td style="padding:10px 8px;border-bottom:1px solid #e2e8f0;text-align:right;font-weight:700;vertical-align:top;">$${r.lineTotal.toFixed(2)}</td>
          </tr>
        `;
      })
      .join('');

    const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>ESA Invoice ${escapeHtml(invoiceNumber)} — Unbroken Press LLC</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #0f172a; margin: 0; padding: 32px; background: #fff; }
    .sheet { max-width: 780px; margin: 0 auto; border: 1px solid #cbd5e1; border-radius: 8px; padding: 28px 32px; }
    .header { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 2px solid #0f1e3a; padding-bottom: 16px; }
    .badge { display: inline-block; background: #ecfdf5; color: #065f46; border: 1px solid #6ee7b7; border-radius: 999px; font-size: 11px; font-weight: 700; padding: 3px 10px; margin-bottom: 8px; }
    h1 { margin: 0; font-size: 22px; color: #0f1e3a; }
    .meta { text-align: right; font-size: 12px; color: #334155; }
    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 18px 0; font-size: 12px; }
    .box { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 6px; padding: 12px; }
    .box h3 { margin: 0 0 6px 0; font-size: 11px; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; }
    table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 12px; }
    th { background: #0f1e3a; color: #fff; text-align: left; padding: 8px; font-size: 11px; text-transform: uppercase; letter-spacing: 0.06em; }
    .totals { margin-top: 16px; margin-left: auto; width: 280px; font-size: 13px; }
    .totals-row { display: flex; justify-content: space-between; padding: 4px 0; }
    .totals-grand { border-top: 2px solid #0f1e3a; margin-top: 6px; padding-top: 8px; font-size: 16px; font-weight: 800; color: #0f1e3a; }
    .footer-note { margin-top: 24px; padding: 12px; background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 6px; font-size: 11px; color: #166534; }
    @media print { body { padding: 0; } .sheet { border: none; padding: 0; } }
  </style>
</head>
<body>
  <div class="sheet">
    <div class="header">
      <div>
        <div class="badge">ClassWallet Verified Direct Pay Vendor · 100% Secular Curriculum</div>
        <h1>Unbroken Press LLC</h1>
        <div style="font-size:12px;color:#475569;margin-top:4px;">Unbroken Learning · K–8 &amp; Homeschool Science &amp; Math Curriculum</div>
        <div style="font-size:12px;color:#475569;">Authors: CJ GREEN &amp; SANDRA GREEN · Phoenix, Arizona</div>
      </div>
      <div class="meta">
        <div style="font-size:16px;font-weight:800;color:#0f1e3a;">ESA ITEMIZED INVOICE</div>
        <div style="margin-top:4px;"><strong>Invoice #:</strong> ${escapeHtml(invoiceNumber)}</div>
        <div><strong>Date:</strong> ${escapeHtml(invoiceDate)}</div>
        <div><strong>Payment Method:</strong> ClassWallet Direct Pay</div>
      </div>
    </div>

    <div class="grid">
      <div class="box">
        <h3>Vendor Information</h3>
        <div><strong>Unbroken Press LLC</strong></div>
        <div>ClassWallet Verified Direct Pay Vendor</div>
        <div>Email: cjgreen@unbrokenpress.com</div>
        <div>Website: https://unbrokenpress.com/esa</div>
      </div>
      <div class="box">
        <h3>Bill To / Ship To (ESA Family or Microschool)</h3>
        <div><strong>${escapeHtml(parentName.trim() || 'ESA Parent / Microschool Account Holder')}</strong></div>
        <div>${escapeHtml(parentEmail.trim() || 'Email not provided')}</div>
        <div style="white-space:pre-line;">${escapeHtml(shippingAddress.trim() || 'Shipping address to be confirmed via email / ClassWallet')}</div>
      </div>
    </div>

    <table>
      <thead>
        <tr>
          <th>Secular Curriculum Item &amp; Verified Bowker ISBN-13</th>
          <th style="text-align:center;width:54px;">Qty</th>
          <th style="text-align:right;width:84px;">Unit</th>
          <th style="text-align:right;width:90px;">Total</th>
        </tr>
      </thead>
      <tbody>
        ${rowsHtml}
      </tbody>
    </table>

    <div class="totals">
      <div class="totals-row"><span>Subtotal:</span><span>$${subtotal.toFixed(2)}</span></div>
      <div class="totals-row"><span>Shipping &amp; Handling:</span><span>${shippingTotal === 0 ? '$0.00 (FREE)' : `$${shippingTotal.toFixed(2)}`}</span></div>
      <div class="totals-row totals-grand"><span>Total Due (USD):</span><span>$${grandTotal.toFixed(2)}</span></div>
    </div>

    <div class="footer-note">
      <strong>Payable via ClassWallet Direct Pay:</strong> Search vendor <strong>Unbroken Press LLC</strong> in ClassWallet Direct Pay, upload this itemized invoice PDF, and enter total amount <strong>$${grandTotal.toFixed(2)}</strong>. All items listed are 100% secular, state-standards-aligned educational curriculum materials eligible for ESA funding. Questions: cjgreen@unbrokenpress.com.
    </div>
  </div>
</body>
</html>`;

    const popup = window.open('', '_blank', 'width=900,height=900');
    if (popup) {
      popup.document.open();
      popup.document.write(html);
      popup.document.close();
      popup.focus();
      window.setTimeout(() => popup.print(), 250);
    } else {
      window.print();
    }
  };

  const [copiedOrder, setCopiedOrder] = useState(false);

  const orderEmailPayload = useMemo(() => {
    const lines = computedRows.map((r, i) => {
      const gradeLabel =
        r.grade === '6-8'
          ? 'Grades 6–8'
          : r.grade === 'K-4'
            ? 'Grades K–4'
            : r.grade === '5-8'
              ? 'Grades 5–8'
              : r.grade === 'K-8'
                ? 'Grades K–8'
                : `${r.grade}th Grade`;
      const editionLabel = r.bundle.fixedJurisdictionLabel
        ? r.bundle.fixedJurisdictionLabel
        : `${r.stateCode} · ${gradeLabel}`;
      return `${i + 1}. ${r.bundle.name} (${editionLabel}) x${r.qty} — $${r.lineTotal.toFixed(2)}\n   ${r.isbnText}`;
    });
    const subject = `ClassWallet ESA Direct Pay Order — ${invoiceNumber} (${parentName.trim() || 'ESA Family'})`;
    const body = [
      'Hello Unbroken Press LLC (CJ GREEN & SANDRA GREEN),',
      '',
      `I generated ESA Invoice #${invoiceNumber} on ${invoiceDate} for ClassWallet Direct Pay:`,
      '',
      ...lines,
      '',
      `Subtotal: $${subtotal.toFixed(2)}`,
      `Shipping: ${shippingTotal === 0 ? '$0.00 (FREE)' : `$${shippingTotal.toFixed(2)}`}`,
      `TOTAL DUE (ClassWallet Direct Pay): $${grandTotal.toFixed(2)}`,
      '',
      `Parent / Microschool Name: ${parentName.trim() || '[Please fill in]'}`,
      `Email: ${parentEmail.trim() || '[Please fill in]'}`,
      `Shipping Address: ${shippingAddress.trim() || '[Please fill in]'}`,
      '',
      'Thank you!',
    ].join('\n');
    return {
      subject,
      body,
      mailtoHref: `mailto:cjgreen@unbrokenpress.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
      gmailHref: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent('cjgreen@unbrokenpress.com')}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    };
  }, [computedRows, invoiceNumber, invoiceDate, subtotal, shippingTotal, grandTotal, parentName, parentEmail, shippingAddress]);

  const handleCopyOrderDetails = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: cjgreen@unbrokenpress.com\nSubject: ${orderEmailPayload.subject}\n\n${orderEmailPayload.body}`
      );
      setCopiedOrder(true);
      window.setTimeout(() => setCopiedOrder(false), 2600);
    } catch {
      setCopiedOrder(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900">
      {/* Top Hero Banner — Distraction-Free ESA & Homeschool Storefront */}
      <section className="border-b border-slate-200 bg-[#0B1426] text-white">
        <div className="mx-auto max-w-[1240px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/50 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-xs font-bold tracking-wide text-emerald-200">
              <ShieldCheck className="h-4 w-4 text-emerald-300" aria-hidden="true" />
              <span>ClassWallet Verified Direct Pay Vendor • Unbroken Press LLC</span>
            </span>

            {onNavigate && (
              <button
                type="button"
                onClick={() => onNavigate('learning')}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-[#F5C451] hover:text-white cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Full Unbroken Learning Catalog &amp; 56-State Map</span>
              </button>
            )}
          </div>

          <div className="mt-6 max-w-4xl">
            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              ESA &amp; Homeschool Curriculum Storefront
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-200 sm:text-lg">
              Open-and-go secular K–8 science and math workbooks, parent answer key guides, and zero-out-of-pocket digital curriculum bundles by{' '}
              <strong className="text-[#F5C451]">CJ GREEN &amp; SANDRA GREEN</strong> — with instant 10-second ClassWallet Direct Pay invoices.
            </p>
          </div>

          {/* Value Banner */}
          <div className="mt-6 rounded-lg border border-emerald-400/35 bg-emerald-950/50 px-4 py-3 text-xs font-semibold tracking-wide text-emerald-100 sm:text-sm">
            100% Secular • State-Standards-Aligned • Open-and-Go • Separate Parent Answer Key • ESA-Audit-Ready Invoices
          </div>

          {/* Primary Quick Actions */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#esa-invoice-generator"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg transition-colors hover:bg-amber-300"
            >
              <FileCheck2 className="h-4 w-4" aria-hidden="true" />
              <span>Build Instant ClassWallet Invoice (10 Seconds)</span>
            </a>
            <a
              href="/downloads/Unbroken_Learning_ClassWallet_ESA_Catalog_2027.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-emerald-400/60 bg-emerald-500/15 px-5 py-2.5 text-sm font-semibold text-emerald-100 transition-colors hover:bg-emerald-500/25"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download 2027 ClassWallet ESA Catalog (PDF)</span>
            </a>
          </div>
        </div>
      </section>

      {/* Section 1: Printed Flip-Books & Microschool Packs */}
      <section className="border-b border-slate-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
                <Package className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Printed Curriculum · 10 Active IngramSpark States Ready</span>
              </p>
              <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1E3A] sm:text-3xl">
                Printed 2-in-1 Science Flip-Books &amp; Microschool Packs
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                Available in <strong>Arizona (AzSCI)</strong> plus <strong>CA, TX, FL, NY, GA, OH, PA, IL, and NC</strong> editions with verified Bowker ISBN-13s for instant ESA approval.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRINT_BUNDLES.map((bundle) => (
              <article
                key={bundle.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-6 shadow-xs transition-all hover:border-emerald-500/60 hover:bg-white hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-800">
                      {bundle.shippingLabel}
                    </span>
                    {bundle.badge && (
                      <span className="rounded-full bg-amber-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-amber-900">
                        {bundle.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold text-[#0F1E3A]">
                    {bundle.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-teal-800">{bundle.shortSpec}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {bundle.secularDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <div>
                    <p className="font-mono text-2xl font-extrabold text-[#0F1E3A]">
                      ${bundle.unitPrice.toFixed(2)}
                    </p>
                    <p className="text-[11px] font-medium text-slate-500">{bundle.shippingLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectBundle(bundle)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#0F1E3A] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-emerald-700 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to ESA Invoice</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
          {/* Microschool & School PO Callout: Turnkey Small-School PBIS Playbook Series (Grades K–8) */}
          <div className="mt-10 rounded-xl border border-[#0F766E]/30 bg-gradient-to-r from-[#F4F8F9] via-white to-amber-50/40 p-6 shadow-xs">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#0F766E]">
                  Microschool &amp; Small-School PO Ready · UNBROKEN LEARNING • CJ GREEN &amp; SANDRA GREEN
                </p>
                <h3 className="mt-1 font-display text-xl font-bold text-[#0F1E3A]">
                  Turnkey Small-School PBIS Playbook Series (Grades K–8)
                </h3>
                <p className="mt-1 max-w-3xl text-xs leading-relaxed text-slate-600">
                  All 3 production-ready US English volumes include reproducible bilingual English &amp; Spanish student and family forms plus verified Bowker ISBN-13s for instant School PO or ClassWallet invoicing.
                </p>
              </div>
              <a
                href="/learning#pbis-playbooks"
                onClick={(e) => {
                  if (onNavigate) {
                    e.preventDefault();
                    onNavigate('learning', 'pbis-playbooks');
                  }
                }}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-[#0F766E]/35 bg-white px-3.5 py-2 text-xs font-bold text-[#0F766E] transition-colors hover:bg-[#0F766E] hover:text-white whitespace-nowrap"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View All 3 PBIS Covers &amp; Specs</span>
              </a>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              {PBIS_PLAYBOOK_BUNDLES.map((pbis) => (
                <div
                  key={pbis.id}
                  className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                        {pbis.badge}
                      </span>
                      <span className="font-mono text-sm font-extrabold text-[#0F1E3A]">
                        ${pbis.unitPrice.toFixed(2)}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs font-bold text-[#0F1E3A]">{pbis.name}</p>
                    <p className="mt-1 font-mono text-[10px] text-slate-500">{pbis.fixedIsbn}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectBundle(pbis)}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#0F1E3A] px-3 py-2 text-[11px] font-bold text-white transition-colors hover:bg-[#0F766E] cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to PO / ESA Invoice</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Direct ESA Digital Curriculum Bundles */}
      <section className="border-b border-slate-200 bg-slate-50 py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-teal-700">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Zero Out-of-Pocket via ClassWallet Direct Pay</span>
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1E3A] sm:text-3xl">
              Direct ESA Digital Curriculum Bundles
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Instant PDF delivery directly from Unbroken Press LLC — Full-Color projection editions plus ink-saving B&amp;W printable pages and complete parent answer keys.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {DIGITAL_BUNDLES.map((bundle) => (
              <article
                key={bundle.id}
                className="flex flex-col justify-between rounded-xl border border-teal-200/80 bg-white p-6 shadow-xs transition-all hover:border-teal-500 hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-teal-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-teal-900">
                      {bundle.shippingLabel}
                    </span>
                    {bundle.badge && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-900">
                        {bundle.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-[#0F1E3A]">
                    {bundle.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-teal-800">{bundle.shortSpec}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {bundle.secularDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4">
                  <div>
                    <p className="font-mono text-2xl font-extrabold text-[#0F1E3A]">
                      ${bundle.unitPrice.toFixed(2)}
                    </p>
                    <p className="text-[11px] font-medium text-emerald-700">No Shipping Fee</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleQuickSelectBundle(bundle)}
                    className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-teal-700 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-teal-800 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add to ESA Invoice</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Instant 10-Second Self-Serve ClassWallet Invoice Generator */}
      <div id="invoice-generator" className="scroll-mt-24" />
      <section
        id="esa-invoice-generator"
        className="scroll-mt-24 border-b border-slate-200 bg-white py-12 sm:py-16"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-emerald-700">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Instant 10-Second Self-Serve Generator · Client-Side · Audit-Ready</span>
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0F1E3A] sm:text-3xl">
              Generate Your ClassWallet Direct Pay Invoice (PDF)
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Select your curriculum bundle(s), state edition, and grade level below. Your itemized, ESA-audit-ready invoice includes verified Bowker ISBN-13s and prints/saves to PDF immediately for ClassWallet upload.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Interactive Builder Form */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 sm:p-6 lg:col-span-7">
              <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-3">
                <h3 className="font-display text-lg font-bold text-[#0F1E3A]">
                  1. Select Curriculum Bundle(s)
                </h3>
                <button
                  type="button"
                  onClick={handleAddRow}
                  className="inline-flex items-center gap-1 rounded-md border border-emerald-600/40 bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Another Item</span>
                </button>
              </div>

              <div className="mt-4 space-y-4">
                {lineItems.map((row, idx) => {
                  const bundle =
                    ALL_ESA_BUNDLES.find((b) => b.id === row.bundleId) || ALL_ESA_BUNDLES[0];
                  return (
                    <div
                      key={row.rowId}
                      className="rounded-lg border border-slate-200 bg-white p-4 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
                          Item #{idx + 1}
                        </span>
                        {lineItems.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveRow(row.rowId)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-800 cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>

                      <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
                        <div className="sm:col-span-12">
                          <label className="block text-xs font-semibold text-slate-700">
                            Bundle / Curriculum Item
                          </label>
                          <select
                            value={row.bundleId}
                            onChange={(e) => {
                              const nextBundle = ALL_ESA_BUNDLES.find(
                                (b) => b.id === e.target.value
                              );
                              handleUpdateRow(row.rowId, {
                                bundleId: e.target.value,
                                grade: nextBundle?.defaultGrade || row.grade,
                              });
                            }}
                            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                          >
                            <optgroup label="Printed Flip-Books & Microschool Packs">
                              {PRINT_BUNDLES.map((b) => (
                                <option key={b.id} value={b.id}>
                                  {b.name} — ${b.unitPrice.toFixed(2)} ({b.shippingLabel})
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="Turnkey Small-School PBIS Playbooks (Grades K–8)">
                              {PBIS_PLAYBOOK_BUNDLES.map((b) => (
                                <option key={b.id} value={b.id}>
                                  {b.name} — ${b.unitPrice.toFixed(2)} ({b.shippingLabel})
                                </option>
                              ))}
                            </optgroup>
                            <optgroup label="Direct ESA Digital Curriculum Bundles">
                              {DIGITAL_BUNDLES.map((b) => (
                                <option key={b.id} value={b.id}>
                                  {b.name} — ${b.unitPrice.toFixed(2)} ({b.shippingLabel})
                                </option>
                              ))}
                            </optgroup>
                          </select>
                        </div>

                        <div className="sm:col-span-5">
                          <label className="block text-xs font-semibold text-slate-700">
                            State Edition (10 Live States)
                          </label>
                          <select
                            value={row.stateCode}
                            disabled={!bundle.supportsStateIsbn}
                            onChange={(e) =>
                              handleUpdateRow(row.rowId, {
                                stateCode: e.target.value as ActiveStateCode,
                              })
                            }
                            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 disabled:bg-slate-100 disabled:text-slate-500 focus:border-emerald-600 focus:outline-none"
                          >
                            {ACTIVE_ESA_STATES.map((code) => {
                              const info = stateMetaByCode.get(code);
                              return (
                                <option key={code} value={code}>
                                  {code} — {info?.name} ({info?.examName})
                                </option>
                              );
                            })}
                          </select>
                        </div>

                        <div className="sm:col-span-4">
                          <label className="block text-xs font-semibold text-slate-700">
                            Grade Level
                          </label>
                          <select
                            value={row.grade}
                            onChange={(e) =>
                              handleUpdateRow(row.rowId, {
                                grade: e.target.value as GradeChoice,
                              })
                            }
                            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-emerald-600 focus:outline-none"
                          >
                            <option value="6">6th Grade</option>
                            <option value="7">7th Grade</option>
                            <option value="8">8th Grade</option>
                            <option value="6-8">All Grades 6–8</option>
                            <option value="K-4">Grades K–4 (PBIS Vol. I)</option>
                            <option value="5-8">Grades 5–8 (PBIS Vol. II)</option>
                            <option value="K-8">Complete K–8 (PBIS Vol. III)</option>
                          </select>
                        </div>

                        <div className="sm:col-span-3">
                          <label className="block text-xs font-semibold text-slate-700">
                            Quantity
                          </label>
                          <input
                            type="number"
                            min={1}
                            max={100}
                            value={row.quantity}
                            onChange={(e) =>
                              handleUpdateRow(row.rowId, {
                                quantity: Math.max(1, Number.parseInt(e.target.value, 10) || 1),
                              })
                            }
                            className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-900 focus:border-emerald-600 focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Family / Microschool Contact Fields */}
              <div className="mt-6 border-t border-slate-200 pt-5">
                <h3 className="font-display text-lg font-bold text-[#0F1E3A]">
                  2. Parent / Microschool Details
                </h3>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Parent / Microschool Name
                    </label>
                    <input
                      type="text"
                      value={parentName}
                      onChange={(e) => setParentName(e.target.value)}
                      placeholder="e.g., Jordan Alvarez / Desert Oak Microschool"
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Parent / Account Email
                    </label>
                    <input
                      type="email"
                      value={parentEmail}
                      onChange={(e) => setParentEmail(e.target.value)}
                      placeholder="parent@example.com"
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-slate-700">
                      Shipping Address (for Printed Books)
                    </label>
                    <textarea
                      rows={2}
                      value={shippingAddress}
                      onChange={(e) => setShippingAddress(e.target.value)}
                      placeholder="Street Address, City, State, ZIP"
                      className="mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900 focus:border-emerald-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handlePrintPdfInvoice}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md bg-emerald-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-emerald-800 cursor-pointer"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Generate &amp; Print / Save ESA Invoice (PDF)</span>
                </button>
                <a
                  href={orderEmailPayload.gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-emerald-600/50 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Open Order in Gmail</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyOrderDetails}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F1E3A] transition-colors hover:border-emerald-600 hover:text-emerald-800 cursor-pointer"
                >
                  {copiedOrder ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-700" aria-hidden="true" />
                      <span className="text-emerald-800">Copied Order &amp; Email!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Order Details</span>
                    </>
                  )}
                </button>
                <a
                  href={orderEmailPayload.mailtoHref}
                  className="inline-flex min-h-[46px] items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Default Mail App</span>
                </a>
              </div>
            </div>

            {/* Right 5 Cols: Live Itemized ESA Invoice Preview */}
            <div className="rounded-xl border-2 border-[#0F1E3A]/15 bg-white p-5 sm:p-6 shadow-sm lg:col-span-5">
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-800">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    <span>ESA-Audit-Ready Preview</span>
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#0F1E3A]">
                    Unbroken Press LLC
                  </h3>
                  <p className="text-xs text-slate-500">
                    ClassWallet Verified Direct Pay · cjgreen@unbrokenpress.com
                  </p>
                </div>
                <div className="text-right font-mono text-[11px] text-slate-600">
                  <p className="font-bold text-[#0F1E3A]">{invoiceNumber}</p>
                  <p>{invoiceDate}</p>
                </div>
              </div>

              {(showInvoicePreview || parentName || parentEmail || shippingAddress) && (
                <div className="mt-3 rounded-md bg-slate-50 p-3 text-xs text-slate-700">
                  <p className="font-semibold text-[#0F1E3A]">
                    {parentName.trim() || 'ESA Parent / Microschool Account Holder'}
                  </p>
                  {parentEmail.trim() && <p>{parentEmail.trim()}</p>}
                  {shippingAddress.trim() && (
                    <p className="whitespace-pre-line text-slate-600">{shippingAddress.trim()}</p>
                  )}
                </div>
              )}

              <div className="mt-4 divide-y divide-slate-200">
                {computedRows.map((r) => (
                  <div key={r.rowId} className="py-3 text-xs">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#0F1E3A]">{r.bundle.name}</p>
                        <p className="mt-0.5 text-[11px] text-slate-600">
                          {r.bundle.supportsStateIsbn
                            ? `${r.stateCode} Edition · ${r.grade === '6-8' ? 'Grades 6–8' : `${r.grade}th Grade`}`
                            : 'Arizona Secular Digital Curriculum'}
                          {' · '}Qty {r.qty}
                        </p>
                        <p className="mt-1 font-mono text-[10px] text-teal-800 break-all">
                          {r.isbnText}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-sm font-bold text-[#0F1E3A]">
                        ${r.lineTotal.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 space-y-1.5 border-t border-slate-200 pt-4 text-xs">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-mono font-semibold">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping &amp; Handling</span>
                  <span className="font-mono font-semibold">
                    {shippingTotal === 0 ? '$0.00 (FREE)' : `$${shippingTotal.toFixed(2)}`}
                  </span>
                </div>
                <div className="flex justify-between border-t border-slate-300 pt-2.5 text-base font-extrabold text-[#0F1E3A]">
                  <span>Total Due (ClassWallet)</span>
                  <span className="font-mono">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-emerald-200 bg-emerald-50 p-3.5 text-xs leading-relaxed text-emerald-900">
                <p className="font-bold">How to Pay in ClassWallet (30 Seconds):</p>
                <ol className="mt-1.5 list-decimal space-y-1 pl-4">
                  <li>Click <strong>Generate &amp; Print / Save ESA Invoice (PDF)</strong>.</li>
                  <li>In ClassWallet, open <strong>Direct Pay</strong> and select <strong>Unbroken Press LLC</strong>.</li>
                  <li>Upload the saved PDF invoice and enter <strong>${grandTotal.toFixed(2)}</strong>.</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Catalog Download Bar */}
      <section className="bg-[#0F1E3A] py-10 text-white">
        <div className="mx-auto flex max-w-[1240px] flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-start gap-3">
            <BookOpen className="mt-0.5 h-6 w-6 shrink-0 text-[#F5C451]" aria-hidden="true" />
            <div>
              <h2 className="font-display text-xl font-bold">
                Need the Printable 2027 ClassWallet ESA Catalog?
              </h2>
              <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                Share with your homeschool co-op, microschool director, or ESA parent group — all secular curriculum bundles &amp; Bowker ISBNs in one PDF.
              </p>
            </div>
          </div>
          <a
            href="/downloads/Unbroken_Learning_ClassWallet_ESA_Catalog_2027.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-[#F5C451] px-5 py-2.5 text-xs font-bold text-slate-950 transition-colors hover:bg-amber-300"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download 2027 ESA Catalog PDF</span>
          </a>
        </div>
      </section>
    </div>
  );
};
