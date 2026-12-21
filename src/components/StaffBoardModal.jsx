import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Lock,
  LogOut,
  RefreshCw,
  Check,
  Loader2,
  AlertCircle,
  Search,
} from 'lucide-react';
import { BOOKING_STAGES } from '../lib/repairLogic';

export default function StaffBoardModal({ open, t, onClose }) {
  const [token, setToken] = useState(null);
  const [configured, setConfigured] = useState(null);
  const [source, setSource] = useState('none');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [bookings, setBookings] = useState([]);
  const [loadingQueue, setLoadingQueue] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [drafts, setDrafts] = useState({});

  useEffect(() => {
    if (!open) return;
    let active = true;
    fetch('/api/admin/status')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setConfigured(Boolean(data.configured));
        setSource(data.source ?? 'none');
      })
      .catch(() => {
        if (active) setConfigured(true);
      });
    return () => {
      active = false;
    };
  }, [open]);

  const loadBookings = async (bearerToken) => {
    setLoadingQueue(true);
    try {
      const res = await fetch('/api/admin/bookings', {
        headers: { Authorization: `Bearer ${bearerToken}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      const list = data.bookings ?? [];
      setBookings(list);
      setDrafts((prev) => {
        const next = { ...prev };
        for (const b of list) {
          if (!next[b.code]) {
            next[b.code] = { status: b.status, note: b.technicianNote ?? '' };
          }
        }
        return next;
      });
    } finally {
      setLoadingQueue(false);
    }
  };

  useEffect(() => {
    if (open && token) {
      void loadBookings(token);
    }
  }, [open, token]);

  const handleSetup = async (e) => {
    e.preventDefault();
    setAuthError('');
    if (password.length < 8) {
      setAuthError('Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setAuthError('Passwords do not match.');
      return;
    }
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Could not complete setup.');
        return;
      }
      setConfigured(true);
      setSource('setup');
      setToken(data.token);
      setPassword('');
      setConfirmPassword('');
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Sign-in failed.');
        return;
      }
      setToken(data.token);
      setPassword('');
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthLoading(false);
    }
  };

  const handleSaveTicket = async (code) => {
    if (!token) return;
    const draft = drafts[code];
    if (!draft) return;

    setDrafts((prev) => ({ ...prev, [code]: { ...prev[code], saving: true, saved: false } }));
    try {
      const res = await fetch(`/api/admin/bookings/${encodeURIComponent(code)}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          status: draft.status,
          technicianNote: draft.note,
        }),
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      if (res.ok && data.booking) {
        setBookings((prev) =>
          prev.map((b) => (b.code === code ? data.booking : b))
        );
        setDrafts((prev) => ({
          ...prev,
          [code]: {
            status: data.booking.status,
            note: data.booking.technicianNote ?? '',
            saving: false,
            saved: true,
          },
        }));
        window.setTimeout(() => {
          setDrafts((prev) =>
            prev[code] ? { ...prev, [code]: { ...prev[code], saved: false } } : prev
          );
        }, 1800);
      } else {
        setDrafts((prev) => ({ ...prev, [code]: { ...prev[code], saving: false } }));
      }
    } catch {
      setDrafts((prev) => ({ ...prev, [code]: { ...prev[code], saving: false } }));
    }
  };

  const filteredBookings = bookings.filter((b) => {
    if (filterStatus !== 'all' && b.status !== filterStatus) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      b.code.toLowerCase().includes(q) ||
      b.customerName.toLowerCase().includes(q) ||
      b.deviceModel.toLowerCase().includes(q) ||
      b.serviceTitle.toLowerCase().includes(q)
    );
  });

  const activeCount = bookings.filter((b) => b.status !== 'ready').length;
  const readyCount = bookings.filter((b) => b.status === 'ready').length;

  return (
    <AnimatePresence>
      {open && (
        <div
          className="no-print fixed inset-0 z-[80] flex items-center justify-center bg-[#111814]/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={t.staff.title}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.98, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.18 }}
            className="flex max-h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] shadow-xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#e2e4e0] bg-white px-6 py-5">
              <div>
                <h2 className="font-display flex items-center gap-2 text-[22px] text-[#111312]">
                  <Lock className="h-4 w-4 text-[#1b4332]" strokeWidth={1.5} />
                  {t.staff.title}
                </h2>
                <p className="mt-0.5 text-[12px] text-[#5a605c]">{t.staff.subtitle}</p>
              </div>
              <div className="flex items-center gap-2">
                {token && (
                  <>
                    <button
                      type="button"
                      onClick={() => void loadBookings(token)}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d5d9d3] bg-white px-3 py-1.5 text-[12px] font-medium text-[#111312] hover:border-[#111312] cursor-pointer"
                    >
                      <RefreshCw className={`h-3.5 w-3.5 ${loadingQueue ? 'animate-spin' : ''}`} strokeWidth={1.5} />
                      {t.staff.refreshBtn}
                    </button>
                    <button
                      type="button"
                      onClick={() => setToken(null)}
                      className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d5d9d3] bg-white px-3 py-1.5 text-[12px] font-medium text-[#5a605c] hover:text-[#111312] cursor-pointer"
                    >
                      <LogOut className="h-3.5 w-3.5" strokeWidth={1.5} />
                      {t.staff.signOutBtn}
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close staff board"
                  className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#d5d9d3] text-[#111312] hover:bg-[#f1f2f0] cursor-pointer"
                >
                  <X className="h-4 w-4" strokeWidth={1.5} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {!token ? (
                <div className="mx-auto max-w-sm py-8">
                  {configured === null ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-5 w-5 animate-spin text-[#1b4332]" />
                    </div>
                  ) : !configured && source === 'none' ? (
                    <form onSubmit={handleSetup} className="space-y-4">
                      <div>
                        <h3 className="font-display text-[22px] text-[#111312]">
                          {t.staff.setupTitle}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-relaxed text-[#5a605c]">
                          {t.staff.setupDesc}
                        </p>
                      </div>
                      <div>
                        <label htmlFor="staff-new-pass" className="mb-1.5 block text-[12px] text-[#5a605c]">
                          {t.staff.passwordLabel}
                        </label>
                        <input
                          id="staff-new-pass"
                          type="password"
                          required
                          minLength={8}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Minimum 8 characters"
                          className="w-full rounded-[2px] border border-[#d5d9d3] bg-white px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                        />
                      </div>
                      <div>
                        <label htmlFor="staff-confirm-pass" className="mb-1.5 block text-[12px] text-[#5a605c]">
                          {t.staff.confirmLabel}
                        </label>
                        <input
                          id="staff-confirm-pass"
                          type="password"
                          required
                          minLength={8}
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          className="w-full rounded-[2px] border border-[#d5d9d3] bg-white px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                        />
                      </div>
                      {authError && (
                        <p role="alert" className="flex items-center gap-2 text-[12px] font-medium text-[#991b1b]">
                          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                          {authError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full rounded-[2px] bg-[#1b4332] py-3 text-[13px] font-medium text-white hover:bg-[#133124] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {authLoading ? '...' : t.staff.createBtn}
                      </button>
                    </form>
                  ) : (
                    <form onSubmit={handleLogin} className="space-y-4">
                      <h3 className="font-display text-[22px] text-[#111312]">
                        {t.staff.signInBtn}
                      </h3>
                      <div>
                        <label htmlFor="staff-login-pass" className="mb-1.5 block text-[12px] text-[#5a605c]">
                          {t.staff.passwordLabel}
                        </label>
                        <input
                          id="staff-login-pass"
                          type="password"
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          className="w-full rounded-[2px] border border-[#d5d9d3] bg-white px-3.5 py-2.5 text-[14px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                        />
                      </div>
                      {authError && (
                        <p role="alert" className="flex items-center gap-2 text-[12px] font-medium text-[#991b1b]">
                          <AlertCircle className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                          {authError}
                        </p>
                      )}
                      <button
                        type="submit"
                        disabled={authLoading}
                        className="w-full rounded-[2px] bg-[#111312] py-3 text-[13px] font-medium text-white hover:bg-[#1b4332] transition-colors cursor-pointer disabled:opacity-60"
                      >
                        {authLoading ? '...' : t.staff.signInBtn}
                      </button>
                    </form>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="grid grid-cols-3 divide-x divide-[#e2e4e0] rounded-[2px] border border-[#e2e4e0] bg-white">
                    <div className="p-4">
                      <p className="text-[12px] text-[#5a605c]">{t.staff.totalTickets}</p>
                      <p className="mt-1 font-mono text-2xl text-[#111312] tabular-nums">
                        {bookings.length}
                      </p>
                    </div>
                    <div className="p-4">
                      <p className="text-[12px] text-[#5a605c]">{t.staff.inProgress}</p>
                      <p className="mt-1 font-mono text-2xl text-[#1b4332] tabular-nums">
                        {activeCount}
                      </p>
                    </div>
                    <div className="p-4">
                      <p className="text-[12px] text-[#5a605c]">{t.staff.readyPickup}</p>
                      <p className="mt-1 font-mono text-2xl text-[#111312] tabular-nums">
                        {readyCount}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="relative flex-1">
                      <Search className="absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5a605c]" strokeWidth={1.5} />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder={t.staff.searchPlaceholder}
                        className="w-full rounded-[2px] border border-[#d5d9d3] bg-white py-2.5 ps-10 pe-4 text-[13px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="rounded-[2px] border border-[#d5d9d3] bg-white px-4 py-2.5 text-[13px] text-[#111312] focus:border-[#1b4332] focus:outline-none"
                    >
                      <option value="all">{t.staff.allFilter}</option>
                      {BOOKING_STAGES.map((s) => (
                        <option key={s.key} value={s.key}>
                          {s.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {filteredBookings.length === 0 ? (
                    <p className="py-10 text-center text-[14px] text-[#5a605c]">
                      {t.staff.emptyQueue}
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {filteredBookings.map((booking) => {
                        const draft = drafts[booking.code] ?? {
                          status: booking.status,
                          note: booking.technicianNote ?? '',
                        };
                        return (
                          <div
                            key={booking.code}
                            className="space-y-3 rounded-[2px] border border-[#e2e4e0] bg-white p-5"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="flex flex-wrap items-center gap-3">
                                <span className="font-mono text-[13px] font-medium text-[#1b4332] tabular-nums">
                                  {booking.code}
                                </span>
                                <span className="font-display text-[18px] text-[#111312]">
                                  {booking.deviceModel}
                                </span>
                                <span className="text-[12px] text-[#5a605c]">
                                  {booking.customerName} ({booking.phoneMasked})
                                </span>
                              </div>
                            </div>

                            <p className="text-[12px] text-[#5a605c]">
                              {booking.serviceTitle}
                              {booking.notes ? ` · “${booking.notes}”` : ''}
                            </p>

                            <div className="grid grid-cols-1 gap-3 pt-2 md:grid-cols-12">
                              <select
                                aria-label={`Status for ${booking.code}`}
                                value={draft.status}
                                onChange={(e) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [booking.code]: {
                                      ...draft,
                                      status: e.target.value,
                                      saved: false,
                                    },
                                  }))
                                }
                                className="rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[12px] font-medium text-[#111312] focus:border-[#1b4332] focus:outline-none md:col-span-4"
                              >
                                {BOOKING_STAGES.map((stage) => (
                                  <option key={stage.key} value={stage.key}>
                                    {stage.label}
                                  </option>
                                ))}
                              </select>

                              <input
                                type="text"
                                aria-label={`Technician note for ${booking.code}`}
                                value={draft.note}
                                maxLength={240}
                                onChange={(e) =>
                                  setDrafts((prev) => ({
                                    ...prev,
                                    [booking.code]: {
                                      ...draft,
                                      note: e.target.value,
                                      saved: false,
                                    },
                                  }))
                                }
                                placeholder={t.staff.techNotePlaceholder}
                                className="rounded-[2px] border border-[#d5d9d3] bg-[#fafafa] px-3.5 py-2.5 text-[12px] text-[#111312] focus:border-[#1b4332] focus:outline-none md:col-span-6"
                              />

                              <button
                                type="button"
                                disabled={draft.saving}
                                onClick={() => void handleSaveTicket(booking.code)}
                                className="inline-flex items-center justify-center gap-1.5 rounded-[2px] bg-[#111312] px-4 py-2.5 text-[12px] font-medium text-white hover:bg-[#1b4332] transition-colors cursor-pointer disabled:opacity-60 md:col-span-2"
                              >
                                {draft.saving ? (
                                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                ) : draft.saved ? (
                                  <>
                                    <Check className="h-3.5 w-3.5" strokeWidth={2} />
                                    {t.staff.savedToast}
                                  </>
                                ) : (
                                  t.staff.saveUpdate
                                )}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
