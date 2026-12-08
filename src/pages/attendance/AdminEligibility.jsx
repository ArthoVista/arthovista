import { useState, useEffect, useCallback } from "react";
import { api } from "../../context/AuthContext";
import {
  BarChart3, Layers, Users, Plus, Search, Edit3, Trash2, Eye,
  X, CheckCircle2, Loader2, RefreshCw, ExternalLink
} from "lucide-react";
import {
  BUSINESS_SECTORS,
  INDIAN_STATES,
  FUNDING_CATEGORIES,
} from "../../data/eligibilityOptions";

const LEAD_STATUSES = [
  "New",
  "Contacted",
  "Documents Requested",
  "Under Verification",
  "Qualified",
  "Converted",
  "Closed",
];

const EMPTY_SCHEME_FORM = {
  code: "",
  schemeName: "",
  category: "business_loans",
  department: "",
  shortDescription: "",
  benefitType: "term_loan",
  benefitDescription: "",
  maxBenefitDisplay: "",
  sourceUrl: "",
  status: "active",
  applicationWindowStatus: "open",
  effectiveFrom: "",
  effectiveTo: "",
  lastVerifiedAt: new Date().toISOString().split("T")[0],
  requiredDocumentsText: "",
  // Rule fields
  sectors: ["all"],
  businessTypes: ["all"],
  states: ["all"],
  businessStages: ["all"],
  udyamRegistration: "not_required",
  dpiitRecognition: "not_required",
  gstRegistration: "not_required",
  minimumProjectCost: "",
  maximumProjectCost: "",
  verificationNotes: "",
};

export default function AdminEligibility() {
  const [activeTab, setActiveTab] = useState("analytics");
  const [loading, setLoading] = useState(false);

  // Analytics
  const [analytics, setAnalytics] = useState(null);

  // Schemes
  const [schemes, setSchemes] = useState([]);
  const [schemeModalOpen, setSchemeModalOpen] = useState(false);
  const [editingSchemeId, setEditingSchemeId] = useState(null);
  const [schemeForm, setSchemeForm] = useState(EMPTY_SCHEME_FORM);
  const [savingScheme, setSavingScheme] = useState(false);

  // Leads
  const [leads, setLeads] = useState([]);
  const [consultants, setConsultants] = useState([]);
  const [leadSearch, setLeadSearch] = useState("");
  const [leadSector, setLeadSector] = useState("all");
  const [leadCategory, setLeadCategory] = useState("all");
  const [leadState, setLeadState] = useState("all");
  const [leadDetail, setLeadDetail] = useState(null);
  const [deletingLeadId, setDeletingLeadId] = useState(null);

  const loadAnalytics = useCallback(async () => {
    try {
      const { data } = await api.get("/admin/eligibility/analytics");
      if (data.success) setAnalytics(data.analytics);
    } catch (err) {
      console.error("Failed to load analytics:", err);
    }
  }, []);

  const loadSchemes = useCallback(async () => {
    try {
      const { data } = await api.get("/admin/eligibility/schemes");
      if (data.success) setSchemes(data.schemes);
    } catch (err) {
      console.error("Failed to load schemes:", err);
    }
  }, []);

  const loadLeads = useCallback(async () => {
    try {
      const params = {};
      if (leadSearch) params.search = leadSearch;
      if (leadSector !== "all") params.sector = leadSector;
      if (leadCategory !== "all") params.category = leadCategory;
      if (leadState !== "all") params.state = leadState;
      const { data } = await api.get("/admin/eligibility/leads", { params });
      if (data.success) setLeads(data.leads);
    } catch (err) {
      console.error("Failed to load leads:", err);
    }
  }, [leadSearch, leadSector, leadCategory, leadState]);

  const loadConsultants = useCallback(async () => {
    try {
      const { data } = await api.get("/admin/eligibility/consultants");
      if (data.success) setConsultants(data.consultants);
    } catch (err) {
      console.error("Failed to load consultants:", err);
    }
  }, []);

  useEffect(() => {
    setLoading(true);
    Promise.all([loadAnalytics(), loadSchemes(), loadLeads(), loadConsultants()])
      .finally(() => setLoading(false));
  }, [loadAnalytics, loadSchemes, loadLeads, loadConsultants]);

  useEffect(() => {
    if (activeTab === "leads") {
      loadLeads();
    }
  }, [activeTab, loadLeads]);

  const openNewSchemeModal = () => {
    setEditingSchemeId(null);
    setSchemeForm(EMPTY_SCHEME_FORM);
    setSchemeModalOpen(true);
  };

  const openEditSchemeModal = (s) => {
    const rule = s.activeRule || {};
    const req = rule.requirements || {};
    setEditingSchemeId(s._id);
    setSchemeForm({
      code: s.code || "",
      schemeName: s.schemeName || "",
      category: s.category || "business_loans",
      department: s.department || "",
      shortDescription: s.shortDescription || "",
      benefitType: s.benefitType || "term_loan",
      benefitDescription: s.benefitDescription || "",
      maxBenefitDisplay: s.maxBenefitDisplay || "",
      sourceUrl: s.sourceUrl || "",
      status: s.status || "active",
      applicationWindowStatus: s.applicationWindowStatus || "open",
      effectiveFrom: s.effectiveFrom ? String(s.effectiveFrom).split("T")[0] : "",
      effectiveTo: s.effectiveTo ? String(s.effectiveTo).split("T")[0] : "",
      lastVerifiedAt: s.lastVerifiedAt ? String(s.lastVerifiedAt).split("T")[0] : new Date().toISOString().split("T")[0],
      requiredDocumentsText: (s.requiredDocuments || []).join("\n"),
      sectors: rule.sectors || ["all"],
      businessTypes: rule.businessTypes || ["all"],
      states: rule.states || ["all"],
      businessStages: rule.businessStages || ["all"],
      udyamRegistration: req.udyamRegistration || "not_required",
      dpiitRecognition: req.dpiitRecognition || "not_required",
      gstRegistration: req.gstRegistration || "not_required",
      minimumProjectCost: req.minimumProjectCost ?? "",
      maximumProjectCost: req.maximumProjectCost ?? "",
      verificationNotes: "",
    });
    setSchemeModalOpen(true);
  };

  const handleSaveScheme = async (e) => {
    e.preventDefault();
    setSavingScheme(true);
    try {
      const payload = {
        scheme: {
          code: schemeForm.code,
          schemeName: schemeForm.schemeName,
          category: schemeForm.category,
          department: schemeForm.department,
          shortDescription: schemeForm.shortDescription,
          benefitType: schemeForm.benefitType,
          benefitDescription: schemeForm.benefitDescription,
          maxBenefitDisplay: schemeForm.maxBenefitDisplay,
          sourceUrl: schemeForm.sourceUrl,
          status: schemeForm.status,
          applicationWindowStatus: schemeForm.applicationWindowStatus,
          effectiveFrom: schemeForm.effectiveFrom || null,
          effectiveTo: schemeForm.effectiveTo || null,
          lastVerifiedAt: schemeForm.lastVerifiedAt || new Date(),
          requiredDocuments: schemeForm.requiredDocumentsText
            .split("\n")
            .map((l) => l.trim())
            .filter(Boolean),
        },
        rule: {
          sectors: schemeForm.sectors,
          businessTypes: schemeForm.businessTypes,
          states: schemeForm.states,
          businessStages: schemeForm.businessStages,
          requirements: {
            udyamRegistration: schemeForm.udyamRegistration,
            dpiitRecognition: schemeForm.dpiitRecognition,
            gstRegistration: schemeForm.gstRegistration,
            minimumProjectCost: schemeForm.minimumProjectCost ? Number(schemeForm.minimumProjectCost) : null,
            maximumProjectCost: schemeForm.maximumProjectCost ? Number(schemeForm.maximumProjectCost) : null,
          },
        },
        verificationNotes: schemeForm.verificationNotes,
      };

      if (editingSchemeId) {
        await api.put(`/admin/eligibility/schemes/${editingSchemeId}`, payload);
      } else {
        await api.post("/admin/eligibility/schemes", payload);
      }
      setSchemeModalOpen(false);
      await loadSchemes();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save scheme.");
    } finally {
      setSavingScheme(false);
    }
  };

  const handleArchiveScheme = async (id) => {
    if (!window.confirm("Archive this scheme? Historical assessments will still retain its snapshot.")) return;
    try {
      await api.delete(`/admin/eligibility/schemes/${id}`);
      await loadSchemes();
    } catch (err) {
      alert("Failed to archive scheme.");
    }
  };

  const handleUpdateLead = async (leadId, patch) => {
    try {
      await api.patch(`/admin/eligibility/leads/${leadId}`, patch);
      await loadLeads();
    } catch (err) {
      alert("Failed to update lead.");
    }
  };

  const handleOpenLeadDetail = async (leadId) => {
    try {
      const { data } = await api.get(`/admin/eligibility/leads/${leadId}`);
      if (data.success) setLeadDetail(data);
    } catch (err) {
      alert("Failed to load assessment details.");
    }
  };

  const handleDeleteLead = async (lead) => {
    if (!window.confirm(`Delete "${lead.fullName}" (${lead.mobileNumber}) and all their assessment data?\n\nThis cannot be undone.`)) return;
    setDeletingLeadId(lead._id);
    try {
      await api.delete(`/admin/eligibility/leads/${lead._id}`);
      await loadLeads();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete lead.");
    } finally {
      setDeletingLeadId(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
            Eligibility Checker Management
          </h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Manage government schemes, rule versions, eligibility leads, and assessment analytics.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: "analytics", label: "Analytics", icon: BarChart3 },
            { id: "schemes", label: "Schemes & Rules", icon: Layers },
            { id: "leads", label: "Leads & Reports", icon: Users },
          ].map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${active
                    ? "bg-[#091E42] text-white shadow-sm"
                    : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
              >
                <Icon size={15} />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm text-slate-500">
          <Loader2 size={16} className="animate-spin" /> Loading eligibility workspace...
        </div>
      )}

      {/* TAB 1: ANALYTICS */}
      {activeTab === "analytics" && analytics && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Assessments", val: analytics.totalAssessments },
              { label: "Total Leads Captured", val: analytics.totalLeads },
              { label: "Lead Completion Rate", val: `${analytics.completionRate}%` },
              { label: "Consultation Requests", val: analytics.consultationRequests },
            ].map((k) => (
              <div key={k.label} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs">
                <div className="text-2xl font-display font-black text-[#091E42]">{k.val}</div>
                <div className="text-xs font-semibold text-slate-500 mt-1">{k.label}</div>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-display font-bold text-sm text-[#091E42] mb-4">Most Popular Support Categories</h3>
              <ul className="space-y-2.5 text-xs">
                {(analytics.popularCategories || []).map((c) => (
                  <li key={c.category} className="flex justify-between items-center py-1.5 border-b border-slate-100">
                    <span className="font-semibold text-slate-700 capitalize">{String(c.category).replace(/_/g, " ")}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 font-bold">{c.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-display font-bold text-sm text-[#091E42] mb-4">Most Frequently Matched Schemes</h3>
              <ul className="space-y-2.5 text-xs">
                {(analytics.mostMatchedSchemes || []).map((s) => (
                  <li key={s.schemeName} className="flex justify-between items-center gap-2 py-1.5 border-b border-slate-100">
                    <span className="font-semibold text-slate-700 truncate">{s.schemeName}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 font-bold shrink-0">{s.count}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5">
              <h3 className="font-display font-bold text-sm text-[#091E42] mb-4">Leads by State</h3>
              <ul className="space-y-2.5 text-xs">
                {(analytics.leadsByState || []).map((s) => (
                  <li key={s.state} className="flex justify-between items-center py-1.5 border-b border-slate-100">
                    <span className="font-semibold text-slate-700">{s.state}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-700 font-bold">{s.count}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SCHEMES & RULES */}
      {activeTab === "schemes" && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-xs text-slate-500">
              Editing a scheme automatically creates a new rule version so historical assessments remain intact.
            </p>
            <button
              type="button"
              onClick={openNewSchemeModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-bold cursor-pointer"
            >
              <Plus size={15} />
              Add New Scheme
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase">
                  <tr>
                    <th className="px-4 py-3">Scheme</th>
                    <th className="px-4 py-3">Category</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Rule Ver.</th>
                    <th className="px-4 py-3">Last Verified</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {schemes.map((s) => (
                    <tr key={s._id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-900">{s.schemeName}</div>
                        <div className="text-[11px] text-slate-500">{s.code} · {s.department}</div>
                      </td>
                      <td className="px-4 py-3 capitalize">{String(s.category).replace(/_/g, " ")}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-[11px] font-bold ${s.status === "active" ? "bg-emerald-50 text-emerald-700"
                            : s.status === "verification_required" ? "bg-amber-50 text-amber-700"
                              : "bg-slate-100 text-slate-600"
                          }`}>
                          {s.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-semibold">v{s.ruleVersion || 1}</td>
                      <td className="px-4 py-3">
                        {s.lastVerifiedAt ? new Date(s.lastVerifiedAt).toLocaleDateString("en-IN") : "N/A"}
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => openEditSchemeModal(s)}
                          className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
                          title="Edit Scheme & Rules"
                        >
                          <Edit3 size={14} />
                        </button>
                        {s.status !== "archived" && (
                          <button
                            type="button"
                            onClick={() => handleArchiveScheme(s._id)}
                            className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 cursor-pointer"
                            title="Archive Scheme"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: LEADS & REPORTS */}
      {activeTab === "leads" && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 grid sm:grid-cols-4 gap-3">
            <div className="relative">
              <Search size={14} className="absolute left-3 top-3 text-slate-400" />
              <input
                type="text"
                value={leadSearch}
                onChange={(e) => setLeadSearch(e.target.value)}
                placeholder="Search name or mobile..."
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs"
              />
            </div>
            <select
              value={leadSector}
              onChange={(e) => setLeadSector(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              <option value="all">All Sectors</option>
              {BUSINESS_SECTORS.map((s) => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
            <select
              value={leadCategory}
              onChange={(e) => setLeadCategory(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              <option value="all">All Funding Categories</option>
              {FUNDING_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>{c.title}</option>
              ))}
            </select>
            <select
              value={leadState}
              onChange={(e) => setLeadState(e.target.value)}
              className="px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
            >
              <option value="all">All States</option>
              {INDIAN_STATES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 uppercase">
                  <tr>
                    <th className="px-4 py-3">Applicant & Business</th>
                    <th className="px-4 py-3">Sector & State</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Consultant</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {leads.map((l) => (
                    <tr key={l._id} className="hover:bg-slate-50/60">
                      <td className="px-4 py-3">
                        <div className="font-bold text-slate-900">{l.fullName}</div>
                        <div className="text-[11px] text-slate-500">{l.mobileNumber} · {l.businessName}</div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="capitalize">{String(l.businessSector || "").replace(/_/g, " ")}</div>
                        <div className="text-[11px] text-slate-500">{l.state}</div>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={l.status}
                          onChange={(e) => handleUpdateLead(l._id, { status: e.target.value })}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold bg-white"
                        >
                          {LEAD_STATUSES.map((st) => (
                            <option key={st} value={st}>{st}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={l.assignedConsultant?._id || ""}
                          onChange={(e) => handleUpdateLead(l._id, { assignedConsultant: e.target.value })}
                          className="px-2.5 py-1.5 rounded-lg border border-slate-200 text-xs bg-white"
                        >
                          <option value="">Unassigned</option>
                          {consultants.map((c) => (
                            <option key={c._id} value={c._id}>{c.name}</option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right space-x-2">
                        <button
                          type="button"
                          onClick={() => handleOpenLeadDetail(l._id)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                        >
                          <Eye size={13} /> View
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteLead(l)}
                          disabled={deletingLeadId === l._id}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                          title="Delete lead and all connected data"
                        >
                          {deletingLeadId === l._id
                            ? <Loader2 size={13} className="animate-spin" />
                            : <Trash2 size={13} />}
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SCHEME ADD/EDIT MODAL */}
      {schemeModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#091E42]">
                {editingSchemeId ? "Edit Scheme & Create New Rule Version" : "Add New Government Scheme"}
              </h3>
              <button type="button" onClick={() => setSchemeModalOpen(false)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <form onSubmit={handleSaveScheme} className="space-y-4 text-xs">
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Scheme Code *</label>
                  <input required value={schemeForm.code} onChange={(e) => setSchemeForm({ ...schemeForm, code: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Category *</label>
                  <select value={schemeForm.category} onChange={(e) => setSchemeForm({ ...schemeForm, category: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white">
                    {FUNDING_CATEGORIES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">Scheme Name *</label>
                  <input required value={schemeForm.schemeName} onChange={(e) => setSchemeForm({ ...schemeForm, schemeName: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Department *</label>
                  <input required value={schemeForm.department} onChange={(e) => setSchemeForm({ ...schemeForm, department: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Status</label>
                  <select value={schemeForm.status} onChange={(e) => setSchemeForm({ ...schemeForm, status: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white">
                    <option value="active">Active</option>
                    <option value="verification_required">Verification Required</option>
                    <option value="paused">Paused</option>
                    <option value="archived">Archived</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">Short Description *</label>
                  <textarea required rows={2} value={schemeForm.shortDescription} onChange={(e) => setSchemeForm({ ...schemeForm, shortDescription: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">Benefit Description *</label>
                  <textarea required rows={2} value={schemeForm.benefitDescription} onChange={(e) => setSchemeForm({ ...schemeForm, benefitDescription: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Max Benefit Display</label>
                  <input value={schemeForm.maxBenefitDisplay} onChange={(e) => setSchemeForm({ ...schemeForm, maxBenefitDisplay: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Official Source URL</label>
                  <input value={schemeForm.sourceUrl} onChange={(e) => setSchemeForm({ ...schemeForm, sourceUrl: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Last Verification Date</label>
                  <input type="date" value={schemeForm.lastVerifiedAt} onChange={(e) => setSchemeForm({ ...schemeForm, lastVerifiedAt: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Udyam Requirement</label>
                  <select value={schemeForm.udyamRegistration} onChange={(e) => setSchemeForm({ ...schemeForm, udyamRegistration: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white">
                    <option value="not_required">Not Required</option>
                    <option value="preferred">Preferred</option>
                    <option value="required">Required</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Min Project Cost (₹)</label>
                  <input type="number" value={schemeForm.minimumProjectCost} onChange={(e) => setSchemeForm({ ...schemeForm, minimumProjectCost: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div>
                  <label className="block font-bold mb-1">Max Project Cost (₹)</label>
                  <input type="number" value={schemeForm.maximumProjectCost} onChange={(e) => setSchemeForm({ ...schemeForm, maximumProjectCost: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-bold mb-1">Required Documents (one per line)</label>
                  <textarea rows={3} value={schemeForm.requiredDocumentsText} onChange={(e) => setSchemeForm({ ...schemeForm, requiredDocumentsText: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-slate-300" />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t">
                <button type="button" onClick={() => setSchemeModalOpen(false)} className="px-4 py-2 rounded-lg border border-slate-300 font-bold cursor-pointer">Cancel</button>
                <button type="submit" disabled={savingScheme} className="px-5 py-2 rounded-lg bg-[#091E42] text-white font-bold cursor-pointer">
                  {savingScheme ? "Saving..." : "Save Scheme"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* LEAD DETAIL MODAL */}
      {leadDetail && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display font-bold text-lg text-[#091E42]">
                Assessment Details — {leadDetail.lead?.fullName}
              </h3>
              <button type="button" onClick={() => setLeadDetail(null)} className="p-1.5 rounded-lg hover:bg-slate-100 cursor-pointer">
                <X size={18} />
              </button>
            </div>
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid sm:grid-cols-2 gap-2">
                <div><strong>Business:</strong> {leadDetail.lead?.businessName}</div>
                <div><strong>Mobile:</strong> {leadDetail.lead?.mobileNumber}</div>
                <div><strong>Sector:</strong> {leadDetail.lead?.businessSector}</div>
                <div><strong>State:</strong> {leadDetail.lead?.state}</div>
                <div><strong>Assessment ID:</strong> {leadDetail.lead?.assessmentId?.assessmentId}</div>
                <div><strong>Report ID:</strong> {leadDetail.report?.reportId || "N/A"}</div>
              </div>
              <div>
                <h4 className="font-bold text-sm text-[#091E42] mb-2">Matched Schemes ({leadDetail.results?.length || 0})</h4>
                <div className="space-y-2">
                  {(leadDetail.results || []).map((r) => (
                    <div key={r._id} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-900">{r.schemeSnapshot?.schemeName}</div>
                        <div className="text-[11px] text-slate-500">Rule v{r.ruleVersionUsed}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-slate-100 font-bold text-[11px]">{r.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
