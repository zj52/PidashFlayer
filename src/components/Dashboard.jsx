import { useState } from 'react';
import { format, differenceInDays, isPast, parseISO } from 'date-fns';
import {
  Plus, Trash2, AlertTriangle, Clock, CheckCircle2,
  FileText, ChevronRight
} from 'lucide-react';
import { AGENCY_LIST } from '../data/agencyChecklists';

const STATUS_OPTIONS = [
  { value: 'drafting', label: 'Drafting', color: '#6366f1' },
  { value: 'internal_review', label: 'Internal Review', color: '#f59e0b' },
  { value: 'pi_revision', label: 'PI Revision', color: '#ef4444' },
  { value: 'ready_to_submit', label: 'Ready to Submit', color: '#10b981' },
  { value: 'submitted', label: 'Submitted', color: '#6b7280' },
  { value: 'awarded', label: 'Awarded', color: '#059669' },
  { value: 'declined', label: 'Declined', color: '#dc2626' },
];

function getDeadlineInfo(deadline) {
  if (!deadline) return { label: 'No deadline', urgency: 'none' };
  const d = parseISO(deadline);
  if (isPast(d)) return { label: 'PAST DUE', urgency: 'overdue' };
  const days = differenceInDays(d, new Date());
  if (days <= 3) return { label: `${days}d left`, urgency: 'critical' };
  if (days <= 7) return { label: `${days}d left`, urgency: 'warning' };
  if (days <= 14) return { label: `${days}d left`, urgency: 'soon' };
  return { label: `${days}d left`, urgency: 'ok' };
}

const urgencyColors = {
  overdue: '#dc2626',
  critical: '#ef4444',
  warning: '#f59e0b',
  soon: '#3b82f6',
  ok: '#10b981',
  none: '#6b7280',
};

export default function Dashboard({ proposals, onAdd, onDelete, onSelect, onUpdate }) {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    piName: '',
    agency: 'NSF',
    deadline: '',
    sponsorDeadline: '',
    internalDeadline: '',
    totalBudget: '',
    status: 'drafting',
    notes: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd({
      ...form,
      totalBudget: parseFloat(form.totalBudget) || 0,
      budgetItems: [],
      checklistState: {},
      documents: [],
      milestones: [],
    });
    setForm({
      title: '', piName: '', agency: 'NSF', deadline: '',
      sponsorDeadline: '', internalDeadline: '',
      totalBudget: '', status: 'drafting', notes: '',
    });
    setShowForm(false);
  };

  const active = proposals.filter(p => !['submitted', 'awarded', 'declined'].includes(p.status));
  const completed = proposals.filter(p => ['submitted', 'awarded', 'declined'].includes(p.status));

  const sortedActive = [...active].sort((a, b) => {
    if (!a.sponsorDeadline) return 1;
    if (!b.sponsorDeadline) return -1;
    return new Date(a.sponsorDeadline) - new Date(b.sponsorDeadline);
  });

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 24, color: '#1e293b' }}>Proposal Dashboard</h2>
          <p style={{ margin: '4px 0 0', color: '#64748b', fontSize: 14 }}>
            {active.length} active proposal{active.length !== 1 ? 's' : ''} &middot; {completed.length} completed
          </p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={btnPrimary}>
          <Plus size={16} /> New Proposal
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} style={formCard}>
          <h3 style={{ margin: '0 0 16px', fontSize: 18 }}>Create New Proposal</h3>
          <div style={formGrid}>
            <label style={labelStyle}>
              Proposal Title *
              <input required value={form.title} onChange={e => setForm({ ...form, title: e.target.value })}
                style={inputStyle} placeholder="e.g., Novel Approaches to..." />
            </label>
            <label style={labelStyle}>
              PI Name *
              <input required value={form.piName} onChange={e => setForm({ ...form, piName: e.target.value })}
                style={inputStyle} placeholder="Dr. Jane Smith" />
            </label>
            <label style={labelStyle}>
              Funding Agency
              <select value={form.agency} onChange={e => setForm({ ...form, agency: e.target.value })} style={inputStyle}>
                {AGENCY_LIST.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
              </select>
            </label>
            <label style={labelStyle}>
              Sponsor Deadline
              <input type="date" value={form.sponsorDeadline} onChange={e => setForm({ ...form, sponsorDeadline: e.target.value })}
                style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Internal Deadline (for PI submission to SPO)
              <input type="date" value={form.internalDeadline} onChange={e => setForm({ ...form, internalDeadline: e.target.value })}
                style={inputStyle} />
            </label>
            <label style={labelStyle}>
              Estimated Total Budget ($)
              <input type="number" value={form.totalBudget} onChange={e => setForm({ ...form, totalBudget: e.target.value })}
                style={inputStyle} placeholder="500000" />
            </label>
          </div>
          <label style={{ ...labelStyle, marginTop: 12 }}>
            Notes
            <textarea value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
              style={{ ...inputStyle, minHeight: 60 }} placeholder="Any special requirements or notes..." />
          </label>
          <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
            <button type="submit" style={btnPrimary}>Create Proposal</button>
            <button type="button" onClick={() => setShowForm(false)} style={btnSecondary}>Cancel</button>
          </div>
        </form>
      )}

      {/* Urgent alerts */}
      {sortedActive.filter(p => {
        const info = getDeadlineInfo(p.sponsorDeadline);
        return info.urgency === 'overdue' || info.urgency === 'critical';
      }).length > 0 && (
        <div style={alertBox}>
          <AlertTriangle size={18} color="#dc2626" />
          <span style={{ fontWeight: 600 }}>Urgent:</span>
          {sortedActive.filter(p => {
            const info = getDeadlineInfo(p.sponsorDeadline);
            return info.urgency === 'overdue' || info.urgency === 'critical';
          }).map(p => (
            <span key={p.id} style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={() => onSelect(p.id)}>
              {p.title}
            </span>
          ))}
        </div>
      )}

      {/* Active proposals */}
      <div style={{ display: 'grid', gap: 12 }}>
        {sortedActive.map(p => {
          const dlInfo = getDeadlineInfo(p.sponsorDeadline);
          const intInfo = getDeadlineInfo(p.internalDeadline);
          const statusObj = STATUS_OPTIONS.find(s => s.value === p.status) || STATUS_OPTIONS[0];
          return (
            <div key={p.id} style={proposalCard} onClick={() => onSelect(p.id)}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                    <FileText size={16} color="#6366f1" />
                    <h3 style={{ margin: 0, fontSize: 16, color: '#1e293b' }}>{p.title}</h3>
                  </div>
                  <div style={{ display: 'flex', gap: 16, fontSize: 13, color: '#64748b', marginTop: 4 }}>
                    <span>PI: {p.piName}</span>
                    <span>Agency: {p.agency}</span>
                    {p.totalBudget > 0 && (
                      <span>Budget: ${p.totalBudget.toLocaleString()}</span>
                    )}
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <select
                    value={p.status}
                    onClick={e => e.stopPropagation()}
                    onChange={e => { e.stopPropagation(); onUpdate(p.id, { status: e.target.value }); }}
                    style={{ ...inputStyle, padding: '4px 8px', fontSize: 12, borderColor: statusObj.color, color: statusObj.color, fontWeight: 600, minWidth: 130 }}
                  >
                    {STATUS_OPTIONS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                  </select>
                  <button onClick={e => { e.stopPropagation(); onDelete(p.id); }} style={btnIcon} title="Delete proposal">
                    <Trash2 size={16} color="#94a3b8" />
                  </button>
                  <ChevronRight size={20} color="#94a3b8" />
                </div>
              </div>
              <div style={{ display: 'flex', gap: 16, marginTop: 8 }}>
                {p.sponsorDeadline && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13 }}>
                    <Clock size={14} color={urgencyColors[dlInfo.urgency]} />
                    <span style={{ color: urgencyColors[dlInfo.urgency], fontWeight: dlInfo.urgency === 'critical' || dlInfo.urgency === 'overdue' ? 700 : 400 }}>
                      Sponsor: {format(parseISO(p.sponsorDeadline), 'MMM d, yyyy')} ({dlInfo.label})
                    </span>
                  </div>
                )}
                {p.internalDeadline && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 13 }}>
                    <Clock size={14} color={urgencyColors[intInfo.urgency]} />
                    <span style={{ color: urgencyColors[intInfo.urgency] }}>
                      Internal: {format(parseISO(p.internalDeadline), 'MMM d, yyyy')} ({intInfo.label})
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {sortedActive.length === 0 && !showForm && (
        <div style={emptyState}>
          <FileText size={48} color="#cbd5e1" />
          <p style={{ color: '#64748b', marginTop: 12 }}>No active proposals. Click "New Proposal" to get started.</p>
        </div>
      )}

      {completed.length > 0 && (
        <div style={{ marginTop: 32 }}>
          <h3 style={{ color: '#64748b', fontSize: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Completed / Archived</h3>
          {completed.map(p => {
            const statusObj = STATUS_OPTIONS.find(s => s.value === p.status);
            return (
              <div key={p.id} style={{ ...proposalCard, opacity: 0.7 }} onClick={() => onSelect(p.id)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <span style={{ fontSize: 14, color: '#1e293b' }}>{p.title}</span>
                    <span style={{ marginLeft: 8, fontSize: 12, color: '#64748b' }}>PI: {p.piName}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: 12, color: statusObj?.color, fontWeight: 600 }}>{statusObj?.label}</span>
                    <CheckCircle2 size={16} color={statusObj?.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Inline styles
const btnPrimary = {
  display: 'flex', alignItems: 'center', gap: 6,
  padding: '8px 16px', background: '#6366f1', color: '#fff',
  border: 'none', borderRadius: 8, cursor: 'pointer', fontWeight: 600, fontSize: 14,
};
const btnSecondary = {
  padding: '8px 16px', background: '#f1f5f9', color: '#475569',
  border: '1px solid #e2e8f0', borderRadius: 8, cursor: 'pointer', fontSize: 14,
};
const btnIcon = {
  background: 'none', border: 'none', cursor: 'pointer', padding: 4, borderRadius: 4,
};
const formCard = {
  background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e2e8f0',
  marginBottom: 24, boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
};
const formGrid = {
  display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 12,
};
const labelStyle = {
  display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, color: '#475569', fontWeight: 500,
};
const inputStyle = {
  padding: '8px 12px', border: '1px solid #e2e8f0', borderRadius: 6,
  fontSize: 14, color: '#1e293b', outline: 'none',
};
const proposalCard = {
  background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e2e8f0',
  cursor: 'pointer', transition: 'box-shadow 0.15s',
  boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
};
const alertBox = {
  display: 'flex', alignItems: 'center', gap: 8, padding: '12px 16px',
  background: '#fef2f2', border: '1px solid #fecaca', borderRadius: 8,
  marginBottom: 16, fontSize: 14, color: '#991b1b',
};
const emptyState = {
  textAlign: 'center', padding: '48px 0',
};
