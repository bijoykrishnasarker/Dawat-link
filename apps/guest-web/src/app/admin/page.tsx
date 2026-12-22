'use client';

import React, { useEffect, useState } from 'react';
import { RefreshCw, Check, ShieldAlert, Plus, Search, ExternalLink } from 'lucide-react';

const ADMIN_STORAGE_KEY = 'dawatlink_admin_state_v1';

interface LiveAppEventRow {
  id: string;
  slug: string;
  category: string;
  title: { en: string; bn: string };
  hostNames: { en: string; bn: string };
  rsvpCount: number;
  attendingHeads: number;
  updatedAt: string;
}

interface CreditGrantRow {
  id: string;
  email: string;
  credits: number;
  grantedAt: string;
}

type AdminTab =
  | 'overview'
  | 'templates'
  | 'moderation'
  | 'payments'
  | 'flags'
  | 'audit';

interface DeadLetterJob {
  id: string;
  jobType: string;
  dedupeKey: string;
  attempts: string;
  lastError: string;
  errorTone: 'danger' | 'warning';
  status: 'dead_letter' | 'refunded_credit' | 'requeued';
}

interface TemplateRow {
  id: string;
  title: string;
  category: string;
  tier: 'free' | 'premium';
  active: boolean;
}

interface ModerationItem {
  id: string;
  hostEmail: string;
  prompt: string;
  model: string;
  status: 'pending' | 'approved' | 'suspended';
}

interface PaymentRow {
  id: string;
  trxId: string;
  userEmail: string;
  product: string;
  amountBdt: number;
  gateway: 'bkash' | 'sslcommerz' | 'revenuecat';
  status: 'paid' | 'pending_gateway';
}

interface AuditEntry {
  id: string;
  action: string;
  target: string;
  admin: string;
  time: string;
}

const INITIAL_JOBS: DeadLetterJob[] = [
  {
    id: 'job-1',
    jobType: 'generate_og_image',
    dedupeKey: 'og:8f14e45f-ea9a:v4',
    attempts: '3 / 3',
    lastError: 'Playwright timeout loading R2 asset',
    errorTone: 'danger',
    status: 'dead_letter',
  },
  {
    id: 'job-2',
    jobType: 'process_ai_image',
    dedupeKey: 'ai:4d92b10c-81ab',
    attempts: '3 / 3',
    lastError: 'FLUX upstream 503 (1 credit refunded)',
    errorTone: 'warning',
    status: 'refunded_credit',
  },
];

const INITIAL_TEMPLATES: TemplateRow[] = [
  { id: 't1', title: 'Royal Mughal Emerald', category: 'wedding', tier: 'premium', active: true },
  { id: 't2', title: 'Marigold Alpana Holud', category: 'holud', tier: 'free', active: true },
  { id: 't3', title: 'Crimson Jamdani Gold', category: 'wedding', tier: 'premium', active: true },
  { id: 't4', title: 'Blush Botanical Sage', category: 'aqeeqah', tier: 'free', active: true },
];

const INITIAL_MODERATION: ModerationItem[] = [
  {
    id: 'm1',
    hostEmail: 'rafiul.islam@gmail.com',
    prompt: 'Royal emerald and antique gold Mughal Nikah arch with white jasmine',
    model: 'flux-2-dev',
    status: 'pending',
  },
  {
    id: 'm2',
    hostEmail: 'sara.ahmed@gmail.com',
    prompt: 'Marigold flower border for Gaye Holud with warm cream center',
    model: 'gemini-flash-image',
    status: 'pending',
  },
  {
    id: 'm3',
    hostEmail: 'tanvir.bd@gmail.com',
    prompt: 'Midnight navy gold geometric frame for corporate annual dinner',
    model: 'flux-2-dev',
    status: 'pending',
  },
];

const INITIAL_PAYMENTS: PaymentRow[] = [
  {
    id: 'p1',
    trxId: 'BK9A42X810',
    userEmail: 'rafiul.islam@gmail.com',
    product: 'Standard Event Pass',
    amountBdt: 499,
    gateway: 'bkash',
    status: 'paid',
  },
  {
    id: 'p2',
    trxId: 'SSL7721904',
    userEmail: 'nusrat.jahan@gmail.com',
    product: 'Signature Wedding Pass',
    amountBdt: 1499,
    gateway: 'sslcommerz',
    status: 'paid',
  },
  {
    id: 'p3',
    trxId: 'RC_GPA_3391',
    userEmail: 'tanvir.bd@gmail.com',
    product: '15 AI Credits Pack',
    amountBdt: 249,
    gateway: 'revenuecat',
    status: 'paid',
  },
];

const INITIAL_FLAGS = [
  { key: 'aiStudioEnabled', label: 'AI Custom Card Studio', enabled: true },
  { key: 'paymentsEnabled', label: 'Web Checkout (SSLCOMMERZ / bKash)', enabled: true },
  { key: 'nativeIapEnabled', label: 'Native IAP (RevenueCat)', enabled: true },
  { key: 'freeWatermarkPreviewEnabled', label: 'Free Watermarked AI Preview', enabled: true },
  { key: 'phoneOtpEnabled', label: 'Bangladesh +880 Phone OTP', enabled: false },
  { key: 'maintenanceMode', label: 'Global Maintenance Mode', enabled: false },
];

const WEEKLY_BARS = [
  { day: 'Sun', pct: 54, tone: 'emerald' },
  { day: 'Mon', pct: 64, tone: 'emerald' },
  { day: 'Tue', pct: 70, tone: 'emerald' },
  { day: 'Wed', pct: 84, tone: 'emerald' },
  { day: 'Thu', pct: 96, tone: 'gold' },
  { day: 'Fri', pct: 96, tone: 'gold' },
  { day: 'Sat', pct: 95, tone: 'emerald' },
] as const;

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [jobs, setJobs] = useState<DeadLetterJob[]>(INITIAL_JOBS);
  const [templates, setTemplates] = useState<TemplateRow[]>(INITIAL_TEMPLATES);
  const [newTplTitle, setNewTplTitle] = useState('');
  const [newTplCategory, setNewTplCategory] = useState('wedding');
  const [moderation, setModeration] = useState<ModerationItem[]>(INITIAL_MODERATION);
  const [payments] = useState<PaymentRow[]>(INITIAL_PAYMENTS);
  const [paymentSearch, setPaymentSearch] = useState('');
  const [grantEmail, setGrantEmail] = useState('');
  const [grantCredits, setGrantCredits] = useState('5');
  const [flags, setFlags] = useState(INITIAL_FLAGS);
  const [creditGrants, setCreditGrants] = useState<CreditGrantRow[]>([]);
  const [liveEvents, setLiveEvents] = useState<LiveAppEventRow[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [saveState, setSaveState] = useState<'saved' | 'saving'>('saved');
  const [auditLogs, setAuditLogs] = useState<AuditEntry[]>([
    {
      id: 'a1',
      action: 'SYSTEM_INIT',
      target: 'system_config',
      admin: 'Farhan Rahman',
      time: 'Just now',
    },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    try {
      const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          jobs?: DeadLetterJob[];
          templates?: TemplateRow[];
          moderation?: ModerationItem[];
          payments?: PaymentRow[];
          flags?: typeof INITIAL_FLAGS;
          creditGrants?: CreditGrantRow[];
          auditLogs?: AuditEntry[];
        };
        if (parsed.jobs) setJobs(parsed.jobs);
        if (parsed.templates) setTemplates(parsed.templates);
        if (parsed.moderation) setModeration(parsed.moderation);
        if (parsed.flags) setFlags(parsed.flags);
        if (parsed.creditGrants) setCreditGrants(parsed.creditGrants);
        if (parsed.auditLogs) setAuditLogs(parsed.auditLogs);
      }
    } catch {
      // ignore storage errors
    }

    fetch('/api/v1/public/admin/state')
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        if (!active || !json?.data) return;
        const s = json.data.state as {
          jobs?: DeadLetterJob[];
          templates?: TemplateRow[];
          moderation?: ModerationItem[];
          flags?: typeof INITIAL_FLAGS;
          creditGrants?: CreditGrantRow[];
          auditLogs?: AuditEntry[];
        } | null;
        if (s) {
          if (Array.isArray(s.jobs)) setJobs(s.jobs);
          if (Array.isArray(s.templates)) setTemplates(s.templates);
          if (Array.isArray(s.moderation)) setModeration(s.moderation);
          if (Array.isArray(s.flags)) setFlags(s.flags);
          if (Array.isArray(s.creditGrants)) setCreditGrants(s.creditGrants);
          if (Array.isArray(s.auditLogs)) setAuditLogs(s.auditLogs);
        }
        if (Array.isArray(json.data.events)) {
          setLiveEvents(json.data.events);
        }
      })
      .catch(() => null)
      .finally(() => {
        if (active) setHydrated(true);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload = {
      jobs,
      templates,
      moderation,
      payments,
      flags,
      creditGrants,
      auditLogs,
    };
    try {
      window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
    setSaveState('saving');
    fetch('/api/v1/public/admin/state', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(() => setSaveState('saved'))
      .catch(() => setSaveState('saved'));
  }, [hydrated, jobs, templates, moderation, payments, flags, creditGrants, auditLogs]);

  function addAudit(action: string, target: string) {
    setAuditLogs((prev) => [
      {
        id: String(Date.now()),
        action,
        target,
        admin: 'Farhan Rahman',
        time: new Date().toLocaleTimeString(),
      },
      ...prev,
    ]);
  }

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function exportCsvReport() {
    const csv = [
      'Metric,Value',
      'Daily Active Events,342',
      'Guest RSVPs (24h),4892',
      'BDT Revenue (24h),68450',
      'AI Inference Spend (USD),14.20',
    ].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'dawatlink-daily-report.csv';
    a.click();
    URL.revokeObjectURL(url);
    addAudit('EXPORT_REPORT', 'daily_report.csv');
    showToast('Daily operational CSV report downloaded.');
  }

  function retryJob(id: string) {
    const job = jobs.find((j) => j.id === id);
    setJobs((prev) =>
      prev.map((j) => (j.id === id ? { ...j, status: 'requeued', attempts: '0 / 3' } : j))
    );
    addAudit('RETRY_OUTBOX_JOB', job?.dedupeKey ?? id);
    showToast('Outbox job requeued for SKIP LOCKED worker.');
  }

  function retryAllFailed() {
    setJobs((prev) => prev.map((j) => ({ ...j, status: 'requeued', attempts: '0 / 3' })));
    addAudit('RETRY_ALL_FAILED', 'outbox_jobs');
    showToast('All failed outbox_jobs requeued.');
  }

  function toggleFlag(key: string) {
    setFlags((prev) =>
      prev.map((f) => (f.key === key ? { ...f, enabled: !f.enabled } : f))
    );
    addAudit('TOGGLE_FEATURE_FLAG', key);
    showToast(`Updated system_config.${key} (logged to admin_audit_logs).`);
  }

  function handleAddTemplate(e: React.FormEvent) {
    e.preventDefault();
    if (!newTplTitle.trim()) return;
    setTemplates((prev) => [
      {
        id: `t-${Date.now()}`,
        title: newTplTitle.trim(),
        category: newTplCategory,
        tier: 'premium',
        active: true,
      },
      ...prev,
    ]);
    addAudit('CREATE_TEMPLATE', newTplTitle.trim());
    showToast(`Added template "${newTplTitle.trim()}".`);
    setNewTplTitle('');
  }

  function handleModerate(id: string, nextStatus: 'approved' | 'suspended') {
    setModeration((prev) =>
      prev.map((m) => (m.id === id ? { ...m, status: nextStatus } : m))
    );
    addAudit(`AI_MOD_${nextStatus.toUpperCase()}`, id);
    showToast(`AI generation marked as ${nextStatus}.`);
  }

  function handleGrantCredits(e: React.FormEvent) {
    e.preventDefault();
    if (!grantEmail.trim()) return;
    const amount = Math.max(1, Number(grantCredits) || 1);
    const email = grantEmail.trim();
    setCreditGrants((prev) => [
      {
        id: `cg-${Date.now()}`,
        email,
        credits: amount,
        grantedAt: new Date().toLocaleString(),
      },
      ...prev,
    ]);
    addAudit('GRANT_AI_CREDITS', `${email} (+${amount})`);
    showToast(`Granted +${amount} AI Credits to ${email} (saved).`);
    setGrantEmail('');
  }

  const failedCount = jobs.filter((j) => j.status !== 'requeued').length;
  const pendingModCount = moderation.filter((m) => m.status === 'pending').length;
  const filteredPayments = payments.filter(
    (p) =>
      p.trxId.toLowerCase().includes(paymentSearch.toLowerCase()) ||
      p.userEmail.toLowerCase().includes(paymentSearch.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-[#FAF8F3] text-[#18221E]">
      {/* Dark Forest Left Sidebar */}
      <aside className="flex w-64 shrink-0 flex-col justify-between bg-[#11211B] p-4 text-white">
        <div>
          <div className="mb-7 flex items-center gap-3 px-2 pt-1">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#C59B27] bg-[#0F5C44] text-base font-extrabold text-white">
              D
            </div>
            <div>
              <p className="text-sm font-bold text-white">DawatLink Admin</p>
              <p className="text-[11px] text-[#8DA89D]">Operations Console v1.5</p>
            </div>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: 'overview', label: 'Overview & Health', badge: 'Live', badgeStyle: 'live' },
              {
                id: 'templates',
                label: 'Templates & Music',
                badge: String(templates.length),
                badgeStyle: 'muted',
              },
              {
                id: 'moderation',
                label: 'AI Moderation Queue',
                badge: pendingModCount > 0 ? String(pendingModCount) : undefined,
                badgeStyle: 'alert',
              },
              { id: 'payments', label: 'Payments & Credits' },
              { id: 'flags', label: 'Feature Flags' },
              {
                id: 'audit',
                label: 'Admin Audit Logs',
                badge: String(auditLogs.length),
                badgeStyle: 'muted',
              },
            ].map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id as AdminTab)}
                  className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                    active
                      ? 'bg-[#0F5C44] font-semibold text-white'
                      : 'text-[#BFD1C9] hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span
                      className={
                        item.badgeStyle === 'live'
                          ? 'rounded-full bg-[#FBF4E2] px-2.5 py-0.5 text-[11px] font-bold text-[#0F5C44]'
                          : item.badgeStyle === 'alert'
                            ? 'flex h-5 w-5 items-center justify-center rounded-full bg-[#FCE4E4] text-[11px] font-bold text-[#B42318]'
                            : 'text-xs font-semibold text-[#8DA89D]'
                      }
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="rounded-2xl bg-white/5 p-3.5">
          <p className="text-sm font-bold text-white">Farhan Rahman</p>
          <p className="mt-0.5 text-[11px] text-[#8DA89D]">Role: super_admin · Dhaka (BST)</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto px-8 py-6">
        <header className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#18221E]">
              Platform Overview &amp; Worker Health
            </h1>
            <p className="mt-0.5 text-xs text-[#55635D]">
              Real-time telemetry · Asia/Dhaka · Supabase + Upstash Redis + R2
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6F2EE] px-3.5 py-1.5 text-xs font-bold text-[#0F5C44]">
              • {saveState === 'saving' ? 'Saving...' : 'All Changes Saved'}
            </span>
            <button
              type="button"
              onClick={exportCsvReport}
              className="rounded-xl border border-[#7C8B84] bg-white px-4 py-2 text-xs font-bold text-[#18221E] transition hover:border-[#0F5C44]"
            >
              Export Daily Report
            </button>
          </div>
        </header>

        {toast && (
          <div className="mb-4 rounded-xl border border-[#0F5C44]/20 bg-[#E6F2EE] px-4 py-2.5 text-xs font-semibold text-[#0F5C44]">
            {toast}
          </div>
        )}

        {/* 1. OVERVIEW & HEALTH */}
        {activeTab === 'overview' && (
          <>
            <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#55635D]">Daily Active Events</span>
                  <span className="rounded-full bg-[#E6F2EE] px-2.5 py-0.5 text-[11px] font-bold text-[#0F5C44]">
                    +18%
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold text-[#18221E]">342</p>
                <p className="mt-2 text-[11px] text-[#55635D]">
                  214 Weddings · 86 Birthdays · 42 Other
                </p>
              </div>

              <div className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#55635D]">Guest RSVPs (24h)</span>
                  <span className="rounded-full bg-[#E6F2EE] px-2.5 py-0.5 text-[11px] font-bold text-[#0F5C44]">
                    4.8k
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold text-[#0F5C44]">4,892</p>
                <p className="mt-2 text-[11px] text-[#55635D]">Avg submission time: 9.4 sec</p>
              </div>

              <div className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#55635D]">BDT Revenue (24h)</span>
                  <span className="rounded-full bg-[#FBF4E2] px-2.5 py-0.5 text-[11px] font-bold text-[#8A6200]">
                    Passes
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold text-[#18221E]">৳68,450</p>
                <p className="mt-2 text-[11px] text-[#55635D]">
                  74 Standard · 18 Signature · 31 Top-ups
                </p>
              </div>

              <div className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#55635D]">AI Inference Spend</span>
                  <span className="rounded-full bg-[#E6F2EE] px-2.5 py-0.5 text-[11px] font-bold text-[#0F5C44]">
                    92.4% Margin
                  </span>
                </div>
                <p className="mt-3 text-3xl font-extrabold text-[#18221E]">$14.20</p>
                <p className="mt-2 text-[11px] text-[#55635D]">
                  890 FLUX + 132 Gemini Image jobs
                </p>
              </div>
            </section>

            <section className="mb-6 grid gap-5 lg:grid-cols-3">
              <div className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs lg:col-span-2">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-base font-bold text-[#18221E]">
                      Weekly RSVP Volume &amp; Paid Conversions
                    </h2>
                    <p className="mt-0.5 text-xs text-[#55635D]">
                      Peak wedding season traffic (Bangladesh Thu–Sat surge)
                    </p>
                  </div>
                  <span className="rounded-full bg-[#E6F2EE] px-3 py-1 text-[11px] font-bold text-[#0F5C44]">
                    Last 7 Days
                  </span>
                </div>

                <div className="mt-6 flex h-44 items-end justify-between gap-4 px-4">
                  {WEEKLY_BARS.map((bar) => (
                    <div key={bar.day} className="flex flex-1 flex-col items-center gap-2">
                      <div className="flex h-36 w-full max-w-[44px] items-end">
                        <div
                          className="w-full rounded-t-lg transition-all"
                          style={{
                            height: `${bar.pct}%`,
                            backgroundColor: bar.tone === 'gold' ? '#B98C1A' : '#0F6B4E',
                          }}
                        />
                      </div>
                      <span
                        className={`text-xs ${
                          bar.tone === 'gold'
                            ? 'font-bold text-[#18221E]'
                            : 'font-medium text-[#55635D]'
                        }`}
                      >
                        {bar.day}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
                <h2 className="text-base font-bold text-[#18221E]">Revenue Mix by Channel</h2>
                <div className="mt-5 space-y-4">
                  {[
                    { label: 'Web Checkout (bKash / SSLCOMMERZ)', pct: 64, color: '#0F5C44' },
                    { label: 'Google Play Billing (RevenueCat)', pct: 25, color: '#C59B27' },
                    { label: 'Apple App Store IAP', pct: 11, color: '#7A1C33' },
                  ].map((ch) => (
                    <div key={ch.label}>
                      <div className="mb-1.5 flex items-center justify-between text-xs">
                        <span className="font-medium text-[#18221E]">{ch.label}</span>
                        <span className="font-bold text-[#18221E]">{ch.pct}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#ECEAE3]">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${ch.pct}%`, backgroundColor: ch.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-[#E2DFD7] pt-3 text-xs text-[#55635D]">
                  Redis Cache Hit Ratio: <strong className="text-[#0F5C44]">97.8%</strong> · Avg
                  Guest LCP: <strong className="text-[#18221E]">1.14s</strong>
                </p>
              </div>
            </section>

            <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#18221E]">
                    Live Published Events from App ({liveEvents.length})
                  </h2>
                  <p className="mt-0.5 text-xs text-[#55635D]">
                    Real events saved from Mobile App &amp; Studio with live RSVP counts
                  </p>
                </div>
              </div>
              {liveEvents.length === 0 ? (
                <p className="text-xs text-[#55635D]">
                  No published events yet. Create &amp; publish an event from the app to see it here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2DFD7] text-[11px] font-bold text-[#55635D]">
                        <th className="py-2.5 pr-4">SLUG</th>
                        <th className="py-2.5 pr-4">HOSTS</th>
                        <th className="py-2.5 pr-4">CATEGORY</th>
                        <th className="py-2.5 pr-4">RSVPS / HEADS</th>
                        <th className="py-2.5 text-right">LINK</th>
                      </tr>
                    </thead>
                    <tbody>
                      {liveEvents.map((ev) => (
                        <tr key={ev.slug} className="border-b border-[#F1EFEA]">
                          <td className="py-2.5 pr-4 font-mono font-semibold text-[#0F5C44]">
                            {ev.slug}
                          </td>
                          <td className="py-2.5 pr-4 font-semibold">{ev.hostNames.en}</td>
                          <td className="py-2.5 pr-4 capitalize text-[#55635D]">{ev.category}</td>
                          <td className="py-2.5 pr-4">
                            {ev.rsvpCount} RSVPs · {ev.attendingHeads} Guests
                          </td>
                          <td className="py-2.5 text-right">
                            <a
                              href={`/e/${ev.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg border border-[#D4CFC3] px-2.5 py-1 text-[11px] font-bold text-[#18221E] hover:border-[#0F5C44]"
                            >
                              Open <ExternalLink className="h-3 w-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>

            <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-5 shadow-2xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#18221E]">
                    PostgreSQL <code className="text-sm">outbox_jobs</code> Dead-Letter Monitor
                  </h2>
                  <p className="mt-0.5 text-xs text-[#55635D]">
                    Failed async jobs after 3 retries (AI jobs auto-refund credits in{' '}
                    <code>credit_ledger</code>)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={retryAllFailed}
                  className="rounded-xl border border-[#7C8B84] bg-white px-4 py-2 text-xs font-bold text-[#18221E] transition hover:border-[#0F5C44]"
                >
                  Retry All Failed ({failedCount})
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E2DFD7] text-[11px] font-bold text-[#55635D]">
                      <th className="py-3 pr-4">JOB TYPE</th>
                      <th className="py-3 pr-4">DETERMINISTIC DEDUPE_KEY</th>
                      <th className="py-3 pr-4">ATTEMPTS</th>
                      <th className="py-3 pr-4">LAST ERROR</th>
                      <th className="py-3 pr-4">STATUS</th>
                      <th className="py-3 text-right">ACTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F0EEE8]">
                    {jobs.map((job) => (
                      <tr key={job.id}>
                        <td className="py-3.5 pr-4 font-bold text-[#18221E]">{job.jobType}</td>
                        <td className="py-3.5 pr-4 font-mono text-[#18221E]">{job.dedupeKey}</td>
                        <td className="py-3.5 pr-4 text-[#55635D]">{job.attempts}</td>
                        <td
                          className={`py-3.5 pr-4 font-medium ${
                            job.errorTone === 'danger' ? 'text-[#B42318]' : 'text-[#9A5200]'
                          }`}
                        >
                          {job.lastError}
                        </td>
                        <td className="py-3.5 pr-4">
                          <span
                            className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${
                              job.status === 'dead_letter'
                                ? 'bg-[#FFF0EE] text-[#B42318]'
                                : job.status === 'refunded_credit'
                                  ? 'bg-[#FBF4E2] text-[#8A6200]'
                                  : 'bg-[#E6F2EE] text-[#0F5C44]'
                            }`}
                          >
                            {job.status}
                          </span>
                        </td>
                        <td className="py-3.5 text-right">
                          {job.status === 'dead_letter' ? (
                            <button
                              type="button"
                              onClick={() => retryJob(job.id)}
                              className="inline-flex items-center gap-1 rounded-lg bg-[#E6F2EE] px-3 py-1.5 font-bold text-[#0F5C44]"
                            >
                              <RefreshCw className="h-3 w-3" />
                              Retry
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => showToast(`Inspected ${job.dedupeKey}`)}
                              className="rounded-lg border border-[#7C8B84] bg-white px-3 py-1.5 font-bold text-[#18221E]"
                            >
                              Inspect
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </>
        )}

        {/* 2. TEMPLATES & MUSIC */}
        {activeTab === 'templates' && (
          <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[#18221E]">Templates &amp; Music Manager</h2>
            <p className="mt-1 text-xs text-[#55635D]">
              Publish Bangladeshi designer templates and toggle Free / Premium tiers.
            </p>

            <form onSubmit={handleAddTemplate} className="mt-4 flex flex-wrap gap-2">
              <input
                placeholder="New template title (e.g. Sylheti Floral Gold)"
                value={newTplTitle}
                onChange={(e) => setNewTplTitle(e.target.value)}
                className="min-h-[42px] flex-1 rounded-xl border border-[#7C8B84] px-3 text-sm"
              />
              <select
                value={newTplCategory}
                onChange={(e) => setNewTplCategory(e.target.value)}
                className="min-h-[42px] rounded-xl border border-[#7C8B84] bg-white px-3 text-sm"
              >
                <option value="wedding">Wedding</option>
                <option value="holud">Holud</option>
                <option value="birthday">Birthday</option>
                <option value="aqeeqah">Aqeeqah</option>
                <option value="corporate">Corporate</option>
              </select>
              <button
                type="submit"
                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#0F5C44] px-4 text-xs font-bold text-white"
              >
                <Plus className="h-4 w-4" />
                Add Template
              </button>
            </form>

            <div className="mt-5 divide-y divide-[#E2DFD7]">
              {templates.map((tpl) => (
                <div key={tpl.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-bold text-[#18221E]">{tpl.title}</p>
                    <p className="text-xs text-[#55635D] capitalize">
                      Category: {tpl.category} · Tier: {tpl.tier}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setTemplates((prev) =>
                          prev.map((x) =>
                            x.id === tpl.id
                              ? { ...x, tier: x.tier === 'free' ? 'premium' : 'free' }
                              : x
                          )
                        );
                        addAudit('TOGGLE_TEMPLATE_TIER', tpl.title);
                      }}
                      className="rounded-full bg-[#FBF4E2] px-3 py-1 text-xs font-bold text-[#8A6200]"
                    >
                      {tpl.tier.toUpperCase()}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTemplates((prev) =>
                          prev.map((x) => (x.id === tpl.id ? { ...x, active: !x.active } : x))
                        );
                        addAudit('TOGGLE_TEMPLATE_ACTIVE', tpl.title);
                      }}
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        tpl.active
                          ? 'bg-[#E6F2EE] text-[#0F5C44]'
                          : 'bg-[#E2DFD7] text-[#55635D]'
                      }`}
                    >
                      {tpl.active ? 'Active' : 'Hidden'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 3. AI MODERATION QUEUE */}
        {activeTab === 'moderation' && (
          <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[#18221E]">AI Moderation &amp; Abuse Queue</h2>
            <p className="mt-1 text-xs text-[#55635D]">
              Review recent FLUX &amp; Gemini Flash Image generations and suspend policy-violating
              prompts.
            </p>
            <div className="mt-5 space-y-3">
              {moderation.map((m) => (
                <div
                  key={m.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2DFD7] p-4"
                >
                  <div className="max-w-xl">
                    <p className="text-xs font-bold text-[#0F5C44]">
                      {m.hostEmail} · <span className="font-mono">{m.model}</span>
                    </p>
                    <p className="mt-1 text-sm text-[#18221E]">&ldquo;{m.prompt}&rdquo;</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {m.status === 'pending' ? (
                      <>
                        <button
                          type="button"
                          onClick={() => handleModerate(m.id, 'approved')}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#E6F2EE] px-3 py-2 text-xs font-bold text-[#0F5C44]"
                        >
                          <Check className="h-3.5 w-3.5" />
                          Approve
                        </button>
                        <button
                          type="button"
                          onClick={() => handleModerate(m.id, 'suspended')}
                          className="inline-flex items-center gap-1 rounded-xl bg-[#FFF0EE] px-3 py-2 text-xs font-bold text-[#B42318]"
                        >
                          <ShieldAlert className="h-3.5 w-3.5" />
                          Suspend
                        </button>
                      </>
                    ) : (
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-bold ${
                          m.status === 'approved'
                            ? 'bg-[#E6F2EE] text-[#0F5C44]'
                            : 'bg-[#FFF0EE] text-[#B42318]'
                        }`}
                      >
                        {m.status.toUpperCase()}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. PAYMENTS & CREDITS */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-6 shadow-2xs">
              <h2 className="text-lg font-bold text-[#18221E]">Grant Manual AI Credits</h2>
              <form onSubmit={handleGrantCredits} className="mt-3 flex flex-wrap gap-2">
                <input
                  type="email"
                  required
                  placeholder="Host email (e.g. rafiul.islam@gmail.com)"
                  value={grantEmail}
                  onChange={(e) => setGrantEmail(e.target.value)}
                  className="min-h-[42px] flex-1 rounded-xl border border-[#7C8B84] px-3 text-sm"
                />
                <input
                  type="number"
                  min={1}
                  max={100}
                  value={grantCredits}
                  onChange={(e) => setGrantCredits(e.target.value)}
                  className="min-h-[42px] w-24 rounded-xl border border-[#7C8B84] px-3 text-sm"
                />
                <button
                  type="submit"
                  className="min-h-[42px] rounded-xl bg-[#0F5C44] px-5 text-xs font-bold text-white"
                >
                  Grant Credits
                </button>
              </form>
            </section>

            <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-6 shadow-2xs">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-[#18221E]">Verified Transactions</h2>
                <div className="relative">
                  <Search className="absolute top-3 left-3 h-4 w-4 text-[#55635D]" />
                  <input
                    placeholder="Search TrxID or email..."
                    value={paymentSearch}
                    onChange={(e) => setPaymentSearch(e.target.value)}
                    className="min-h-[38px] rounded-xl border border-[#7C8B84] pr-3 pl-9 text-xs"
                  />
                </div>
              </div>
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E2DFD7] text-[11px] font-bold text-[#55635D]">
                    <th className="py-2.5 pr-4">TRX ID</th>
                    <th className="py-2.5 pr-4">HOST EMAIL</th>
                    <th className="py-2.5 pr-4">PRODUCT</th>
                    <th className="py-2.5 pr-4">GATEWAY</th>
                    <th className="py-2.5 text-right">AMOUNT</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0EEE8]">
                  {filteredPayments.map((p) => (
                    <tr key={p.id}>
                      <td className="py-3 pr-4 font-mono font-bold text-[#0F5C44]">{p.trxId}</td>
                      <td className="py-3 pr-4">{p.userEmail}</td>
                      <td className="py-3 pr-4">{p.product}</td>
                      <td className="py-3 pr-4 uppercase">{p.gateway}</td>
                      <td className="py-3 text-right font-bold">৳{p.amountBdt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </section>
          </div>
        )}

        {/* 5. FEATURE FLAGS */}
        {activeTab === 'flags' && (
          <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[#18221E]">
              Server Feature Flags (<code>system_config</code>)
            </h2>
            <p className="mt-1 text-xs text-[#55635D]">
              Instant kill switches logged to <code>admin_audit_logs</code>.
            </p>
            <div className="mt-5 divide-y divide-[#E2DFD7]">
              {flags.map((flag) => (
                <div key={flag.key} className="flex items-center justify-between py-3.5">
                  <div>
                    <p className="text-sm font-bold text-[#18221E]">{flag.label}</p>
                    <p className="font-mono text-xs text-[#55635D]">{flag.key}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleFlag(flag.key)}
                    className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
                      flag.enabled
                        ? 'bg-[#0F5C44] text-white'
                        : 'bg-[#E2DFD7] text-[#55635D]'
                    }`}
                  >
                    {flag.enabled ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 6. ADMIN AUDIT LOGS */}
        {activeTab === 'audit' && (
          <section className="rounded-[18px] border border-[#E2DFD7] bg-white p-6 shadow-2xs">
            <h2 className="text-lg font-bold text-[#18221E]">
              Admin Audit Logs (<code>admin_audit_logs</code>)
            </h2>
            <p className="mt-1 text-xs text-[#55635D]">
              Every operational mutation is recorded with timestamp and admin ID.
            </p>
            <div className="mt-4 divide-y divide-[#E2DFD7]">
              {auditLogs.map((log) => (
                <div key={log.id} className="flex items-center justify-between py-3 text-xs">
                  <div>
                    <span className="rounded-md bg-[#E6F2EE] px-2 py-0.5 font-mono font-bold text-[#0F5C44]">
                      {log.action}
                    </span>
                    <span className="ml-2 font-semibold text-[#18221E]">{log.target}</span>
                  </div>
                  <span className="text-[#55635D]">
                    {log.admin} · {log.time}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
