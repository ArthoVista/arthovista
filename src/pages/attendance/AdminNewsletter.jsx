import React, { useState, useEffect, useCallback } from 'react';
import { api, useAuth } from '../../context/AuthContext';
import {
  Send,
  Users,
  FileText,
  Search,
  Eye,
  Plus,
  Trash2,
  UserX,
  CheckCircle2,
  Clock,
  AlertTriangle,
  RefreshCw,
  MailCheck,
  X,
} from 'lucide-react';

const UNSUBSCRIBE_PLACEHOLDER = '{{{RESEND_UNSUBSCRIBE_URL}}}';

const STARTER_HTML = `<div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; color: #101E36; background: #ffffff;">
  <h1 style="font-size: 22px; margin-bottom: 12px;">ArthoVista Gazette</h1>
  <p style="font-size: 14px; line-height: 1.6; color: #334155;">
    Share your weekly MSME funding, government scheme, and compliance update here.
  </p>
  <hr style="margin: 28px 0; border: none; border-top: 1px solid #E8EDF4;" />
  <p style="font-size: 12px; color: #64748b;">
    You are receiving this email because you subscribed to the ArthoVista Gazette.
    <a href="${UNSUBSCRIBE_PLACEHOLDER}" style="color: #0961C8;">Unsubscribe</a>
  </p>
</div>`;

function getStatusBadge(status) {
  const s = (status || '').toLowerCase();
  if (s === 'confirmed' || s === 'active' || s === 'sent') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }
  if (s === 'pending' || s === 'sending') {
    return 'bg-amber-50 text-amber-700 border-amber-200';
  }
  if (s === 'unsubscribed' || s === 'failed') {
    return 'bg-rose-50 text-rose-700 border-rose-200';
  }
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

export default function AdminNewsletter() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('subscribers');
  const [banner, setBanner] = useState({ type: '', text: '' });

  // Subscribers state
  const [subscribers, setSubscribers] = useState([]);
  const [counts, setCounts] = useState({ total: 0, confirmed: 0, pending: 0, unsubscribed: 0 });
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [loadingSubs, setLoadingSubs] = useState(false);
  const [subActionId, setSubActionId] = useState('');

  // Drafts / Campaigns state
  const [drafts, setDrafts] = useState([]);
  const [confirmedRecipientCount, setConfirmedRecipientCount] = useState(0);
  const [loadingDrafts, setLoadingDrafts] = useState(false);
  const [selectedDraftId, setSelectedDraftId] = useState('');
  const [form, setForm] = useState({
    title: '',
    subject: '',
    html: STARTER_HTML,
    campaignStatus: 'draft',
  });
  const [savingDraft, setSavingDraft] = useState(false);
  const [sendingTest, setSendingTest] = useState(false);
  const [sendingBroadcast, setSendingBroadcast] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [confirmSendOpen, setConfirmSendOpen] = useState(false);

  const showMessage = (type, text) => {
    setBanner({ type, text });
  };

  const fetchSubscribers = useCallback(async () => {
    setLoadingSubs(true);
    try {
      const { data } = await api.get('/admin/newsletter/subscribers', {
        params: { search: search.trim(), status: statusFilter },
      });
      if (data?.ok) {
        setSubscribers(data.subscribers || []);
        setCounts(data.counts || { total: 0, confirmed: 0, pending: 0, unsubscribed: 0 });
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to load subscribers.');
    } finally {
      setLoadingSubs(false);
    }
  }, [search, statusFilter]);

  const fetchDrafts = useCallback(async () => {
    setLoadingDrafts(true);
    try {
      const { data } = await api.get('/admin/newsletter/drafts');
      if (data?.ok) {
        setDrafts(data.drafts || []);
        setConfirmedRecipientCount(data.confirmedRecipientCount || 0);
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to load newsletter drafts.');
    } finally {
      setLoadingDrafts(false);
    }
  }, []);

  useEffect(() => {
    fetchSubscribers();
  }, [fetchSubscribers]);

  useEffect(() => {
    fetchDrafts();
  }, [fetchDrafts]);

  const handleUnsubscribe = async (sub) => {
    if (!window.confirm(`Unsubscribe ${sub.email} in both our database and Resend?`)) return;
    setSubActionId(sub._id);
    try {
      const { data } = await api.post(`/admin/newsletter/subscribers/${sub._id}/unsubscribe`);
      if (data?.ok) {
        showMessage('success', `${sub.email} has been unsubscribed.`);
        fetchSubscribers();
        fetchDrafts();
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to unsubscribe contact.');
    } finally {
      setSubActionId('');
    }
  };

  const handleDeleteSubscriber = async (sub) => {
    if (!window.confirm(`Permanently remove ${sub.email} from subscribers and unsubscribe in Resend?`)) return;
    setSubActionId(sub._id);
    try {
      const { data } = await api.delete(`/admin/newsletter/subscribers/${sub._id}`);
      if (data?.ok) {
        showMessage('success', `${sub.email} was removed.`);
        fetchSubscribers();
        fetchDrafts();
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to remove subscriber.');
    } finally {
      setSubActionId('');
    }
  };

  const startNewDraft = () => {
    setSelectedDraftId('');
    setForm({
      title: '',
      subject: '',
      html: STARTER_HTML,
      campaignStatus: 'draft',
    });
    setShowPreview(false);
  };

  const selectDraft = (draft) => {
    setSelectedDraftId(draft._id);
    setForm({
      title: draft.title || '',
      subject: draft.subject || '',
      html: draft.html || '',
      campaignStatus: draft.campaignStatus || 'draft',
    });
    setShowPreview(false);
  };

  const handleSaveDraft = async (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.subject.trim()) {
      showMessage('error', 'Draft title and email subject are required.');
      return;
    }
    setSavingDraft(true);
    try {
      if (selectedDraftId) {
        const { data } = await api.put(`/admin/newsletter/drafts/${selectedDraftId}`, {
          title: form.title,
          subject: form.subject,
          html: form.html,
        });
        if (data?.ok) {
          showMessage('success', 'Draft updated.');
          setForm((prev) => ({ ...prev, campaignStatus: data.draft.campaignStatus }));
          fetchDrafts();
        }
      } else {
        const { data } = await api.post('/admin/newsletter/drafts', {
          title: form.title,
          subject: form.subject,
          html: form.html,
        });
        if (data?.ok) {
          showMessage('success', 'Draft created.');
          setSelectedDraftId(data.draft._id);
          setForm((prev) => ({ ...prev, campaignStatus: data.draft.campaignStatus }));
          fetchDrafts();
        }
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to save draft.');
    } finally {
      setSavingDraft(false);
    }
  };

  const handleSendTest = async () => {
    if (!selectedDraftId) {
      showMessage('error', 'Please save the draft first before sending a test email.');
      return;
    }
    setSendingTest(true);
    try {
      const { data } = await api.post(`/admin/newsletter/drafts/${selectedDraftId}/test`);
      if (data?.ok) {
        showMessage('success', `Test email sent to ${data.sentTo}.`);
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to send test email.');
    } finally {
      setSendingTest(false);
    }
  };

  const handleConfirmSendBroadcast = async () => {
    if (!selectedDraftId || sendingBroadcast) return;
    setSendingBroadcast(true);
    try {
      const { data } = await api.post(`/admin/newsletter/drafts/${selectedDraftId}/send`);
      if (data?.ok) {
        showMessage('success', `Campaign sent to ${data.recipientCount} confirmed subscribers.`);
        setConfirmSendOpen(false);
        setForm((prev) => ({ ...prev, campaignStatus: 'sent' }));
        fetchDrafts();
      }
    } catch (err) {
      showMessage('error', err.response?.data?.error || 'Failed to send campaign.');
      setConfirmSendOpen(false);
      fetchDrafts();
    } finally {
      setSendingBroadcast(false);
    }
  };

  const hasUnsubscribePlaceholder = form.html.includes(UNSUBSCRIBE_PLACEHOLDER);
  const isLocked = form.campaignStatus === 'sending' || form.campaignStatus === 'sent';

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Newsletter &amp; Subscribers</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage double opt-in subscribers, draft email campaigns, and send Resend broadcasts.
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setActiveTab('subscribers')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'subscribers'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Subscribers ({counts.total})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('campaigns')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'campaigns'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Campaigns ({drafts.length})</span>
          </button>
        </div>
      </div>

      {banner.text && (
        <div
          role="alert"
          className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm font-medium ${
            banner.type === 'error'
              ? 'bg-rose-50 border-rose-200 text-rose-800'
              : 'bg-emerald-50 border-emerald-200 text-emerald-800'
          }`}
        >
          <span>{banner.text}</span>
          <button
            type="button"
            onClick={() => setBanner({ type: '', text: '' })}
            className="text-current opacity-70 hover:opacity-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {activeTab === 'subscribers' ? (
        <div className="space-y-6">
          {/* Status summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Confirmed</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-bold text-emerald-700">{counts.confirmed}</span>
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Pending Opt-In</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-bold text-amber-700">{counts.pending}</span>
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Unsubscribed</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-bold text-rose-700">{counts.unsubscribed}</span>
                <UserX className="w-5 h-5 text-rose-600" />
              </div>
            </div>
            <div className="bg-white border border-slate-200 rounded-2xl p-4">
              <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Records</div>
              <div className="mt-2 flex items-center justify-between">
                <span className="text-2xl font-bold text-slate-900">{counts.total}</span>
                <Users className="w-5 h-5 text-slate-500" />
              </div>
            </div>
          </div>

          {/* Search & filter bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or email..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {['all', 'confirmed', 'pending', 'unsubscribed'].map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold capitalize border transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {st}
                </button>
              ))}
              <button
                type="button"
                onClick={fetchSubscribers}
                disabled={loadingSubs}
                className="p-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
                title="Refresh subscribers"
              >
                <RefreshCw className={`w-4 h-4 ${loadingSubs ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {/* Subscribers table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    <th className="py-3.5 px-4">Subscriber</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4">Source</th>
                    <th className="py-3.5 px-4">Confirmed / Updated</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-sm">
                  {subscribers.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="py-10 text-center text-slate-500">
                        {loadingSubs ? 'Loading subscribers...' : 'No subscribers match this filter.'}
                      </td>
                    </tr>
                  ) : (
                    subscribers.map((sub) => (
                      <tr key={sub._id} className="hover:bg-slate-50/60">
                        <td className="py-3.5 px-4">
                          <div className="font-semibold text-slate-900">{sub.name || '—'}</div>
                          <div className="text-xs text-slate-500">{sub.email}</div>
                        </td>
                        <td className="py-3.5 px-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border capitalize ${getStatusBadge(
                              sub.status
                            )}`}
                          >
                            {sub.status}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">{sub.source || '—'}</td>
                        <td className="py-3.5 px-4 text-xs text-slate-600">
                          {sub.confirmedAt
                            ? new Date(sub.confirmedAt).toLocaleString()
                            : sub.consentAt
                              ? `Consent: ${new Date(sub.consentAt).toLocaleDateString()}`
                              : new Date(sub.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <div className="inline-flex items-center gap-2">
                            {sub.status !== 'unsubscribed' && sub.status !== 'Unsubscribed' && (
                              <button
                                type="button"
                                disabled={subActionId === sub._id}
                                onClick={() => handleUnsubscribe(sub)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 cursor-pointer disabled:opacity-50"
                              >
                                <UserX className="w-3.5 h-3.5" />
                                <span>Unsubscribe</span>
                              </button>
                            )}
                            <button
                              type="button"
                              disabled={subActionId === sub._id}
                              onClick={() => handleDeleteSubscriber(sub)}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 cursor-pointer disabled:opacity-50"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>Remove</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Drafts list */}
          <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-slate-900 flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-500" />
                <span>Campaign Drafts</span>
              </h2>
              <button
                type="button"
                onClick={startNewDraft}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>New Draft</span>
              </button>
            </div>

            <div className="text-xs text-slate-600 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2">
              Confirmed segment recipients: <strong className="text-slate-900">{confirmedRecipientCount}</strong>
            </div>

            <div className="space-y-2 max-h-[520px] overflow-y-auto">
              {loadingDrafts ? (
                <p className="text-sm text-slate-500 py-4 text-center">Loading drafts...</p>
              ) : drafts.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">No campaign drafts yet.</p>
              ) : (
                drafts.map((d) => (
                  <button
                    key={d._id}
                    type="button"
                    onClick={() => selectDraft(d)}
                    className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                      selectedDraftId === d._id
                        ? 'border-emerald-500 bg-emerald-50/40'
                        : 'border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-sm text-slate-900 truncate">{d.title}</span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold border capitalize shrink-0 ${getStatusBadge(
                          d.campaignStatus
                        )}`}
                      >
                        {d.campaignStatus || 'draft'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 truncate mt-1">{d.subject}</p>
                    {d.sentAt && (
                      <p className="text-[11px] text-emerald-700 mt-1">
                        Sent to {d.sentToCount || 0} on {new Date(d.sentAt).toLocaleDateString()}
                      </p>
                    )}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Draft editor & preview */}
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  {selectedDraftId ? 'Edit Campaign Draft' : 'Create Campaign Draft'}
                </h2>
                <p className="text-xs text-slate-500">
                  Every broadcast must include <code className="bg-slate-100 px-1.5 py-0.5 rounded">{UNSUBSCRIBE_PLACEHOLDER}</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowPreview((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>{showPreview ? 'Back to Editor' : 'Preview HTML'}</span>
              </button>
            </div>

            {!hasUnsubscribePlaceholder && (
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
                <span className="flex items-center gap-2 font-medium">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  Missing required unsubscribe placeholder: <code>{UNSUBSCRIBE_PLACEHOLDER}</code>
                </span>
                {!isLocked && (
                  <button
                    type="button"
                    onClick={() =>
                      setForm((prev) => ({
                        ...prev,
                        html: `${prev.html}\n<p style="font-size:12px;color:#64748b;"><a href="${UNSUBSCRIBE_PLACEHOLDER}">Unsubscribe</a></p>`,
                      }))
                    }
                    className="px-2.5 py-1 rounded-lg bg-amber-200/70 hover:bg-amber-200 font-semibold cursor-pointer"
                  >
                    Insert Unsubscribe Link
                  </button>
                )}
              </div>
            )}

            {showPreview ? (
              <div className="border border-slate-200 rounded-xl overflow-hidden bg-slate-50">
                <div className="px-4 py-2.5 bg-white border-b border-slate-200 text-xs text-slate-600">
                  <strong>Subject:</strong> {form.subject || '(No subject)'}
                </div>
                <iframe
                  title="Newsletter Preview"
                  sandbox=""
                  srcDoc={form.html}
                  className="w-full h-[420px] bg-white"
                />
              </div>
            ) : (
              <form onSubmit={handleSaveDraft} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Internal Campaign Title
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isLocked}
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    placeholder="e.g., December MSME Scheme Digest"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Subject Line
                  </label>
                  <input
                    type="text"
                    required
                    disabled={isLocked}
                    value={form.subject}
                    onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                    placeholder="e.g., New MSME Credit & Subsidy Updates — ArthoVista Gazette"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email HTML Body
                  </label>
                  <textarea
                    rows={12}
                    required
                    disabled={isLocked}
                    value={form.html}
                    onChange={(e) => setForm((prev) => ({ ...prev, html: e.target.value }))}
                    className="w-full px-3.5 py-2.5 text-xs font-mono border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-600 disabled:bg-slate-50"
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="submit"
                      disabled={savingDraft || isLocked}
                      className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
                    >
                      {savingDraft ? 'Saving...' : selectedDraftId ? 'Save Changes' : 'Save Draft'}
                    </button>

                    <button
                      type="button"
                      disabled={!selectedDraftId || sendingTest}
                      onClick={handleSendTest}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-sm font-semibold cursor-pointer disabled:opacity-50"
                    >
                      <MailCheck className="w-4 h-4" />
                      <span>{sendingTest ? 'Sending Test...' : `Send Test to ${user?.email || 'Admin'}`}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={
                      !selectedDraftId ||
                      isLocked ||
                      !hasUnsubscribePlaceholder ||
                      confirmedRecipientCount === 0
                    }
                    onClick={() => setConfirmSendOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>
                      {form.campaignStatus === 'sent'
                        ? 'Already Sent'
                        : form.campaignStatus === 'sending'
                          ? 'Sending...'
                          : `Send Broadcast (${confirmedRecipientCount})`}
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Explicit confirmation modal */}
      {confirmSendOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <h3 className="text-lg font-bold text-slate-900">Confirm Newsletter Broadcast</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              You are about to send <strong>{form.subject}</strong> to{' '}
              <strong className="text-emerald-700">{confirmedRecipientCount} confirmed subscribers</strong>{' '}
              in your Resend Segment. Pending and unsubscribed contacts will not receive this email.
            </p>
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                disabled={sendingBroadcast}
                onClick={() => setConfirmSendOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={sendingBroadcast}
                onClick={handleConfirmSendBroadcast}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold cursor-pointer disabled:opacity-50"
              >
                {sendingBroadcast ? 'Sending Broadcast...' : 'Confirm & Send Broadcast'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
