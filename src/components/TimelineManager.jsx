import { useState } from 'react';
import { format, differenceInDays, isPast, parseISO } from 'date-fns';
import { Plus, Trash2, CheckCircle2, Circle, Calendar } from 'lucide-react';

const DEFAULT_MILESTONES = [
  { label: 'PI notifies SPO of intent to submit', offsetDays: -30 },
  { label: 'Draft budget and justification to PI', offsetDays: -25 },
  { label: 'PI provides draft narrative', offsetDays: -21 },
  { label: 'Subaward documents requested', offsetDays: -21 },
  { label: 'Internal compliance review (COI, IRB, IACUC)', offsetDays: -18 },
  { label: 'Budget finalized with PI', offsetDays: -14 },
  { label: 'All ancillary documents collected', offsetDays: -10 },
  { label: 'Complete draft to SPO for review', offsetDays: -7 },
  { label: 'SPO review and corrections', offsetDays: -5 },
  { label: 'Final PI approval on complete package', offsetDays: -3 },
  { label: 'AOR/SO sign-off', offsetDays: -2 },
  { label: 'Submit to sponsor', offsetDays: 0 },
];

export default function TimelineManager({ proposal, onUpdate }) {
  const milestones = proposal.milestones || [];
  const [showAdd, setShowAdd] = useState(false);
  const [newMilestone, setNewMilestone] = useState({ label: '', date: '' });

  const generateTimeline = () => {
    if (!proposal.sponsorDeadline) return;
    const deadline = parseISO(proposal.sponsorDeadline);
    const generated = DEFAULT_MILESTONES.map((m, i) => {
      const d = new Date(deadline);
      d.setDate(d.getDate() + m.offsetDays);
      return {
        id: Date.now() + i,
        label: m.label,
        date: format(d, 'yyyy-MM-dd'),
        completed: false,
      };
    });
    onUpdate({ milestones: generated });
  };

  const toggleMilestone = (id) => {
    onUpdate({
      milestones: milestones.map(m =>
        m.id === id ? { ...m, completed: !m.completed } : m
      ),
    });
  };

  const addMilestone = () => {
    if (!newMilestone.label || !newMilestone.date) return;
    const updated = [...milestones, { ...newMilestone, id: Date.now(), completed: false }];
    updated.sort((a, b) => new Date(a.date) - new Date(b.date));
    onUpdate({ milestones: updated });
    setNewMilestone({ label: '', date: '' });
    setShowAdd(false);
  };

  const removeMilestone = (id) => {
    onUpdate({ milestones: milestones.filter(m => m.id !== id) });
  };

  const completedCount = milestones.filter(m => m.completed).length;
  const pct = milestones.length > 0 ? Math.round((completedCount / milestones.length) * 100) : 0;

  // Find the next upcoming milestone
  const nextMilestone = milestones.find(m => !m.completed && !isPast(parseISO(m.date)));

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 20, color: '#1e293b' }}>Submission Timeline</h3>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>
            {completedCount}/{milestones.length} milestones completed ({pct}%)
          </p>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {milestones.length === 0 && proposal.sponsorDeadline && (
            <button onClick={generateTimeline} style={btnPrimary}>
              <Calendar size={14} /> Generate Timeline
            </button>
          )}
          <button onClick={() => setShowAdd(!showAdd)} style={btnOutline}>
            <Plus size={14} /> Add Milestone
          </button>
        </div>
      </div>

      {/* Progress */}
      {milestones.length > 0 && (
        <div style={progressBar}>
          <div style={{ ...progressFill, width: `${pct}%` }} />
        </div>
      )}

      {/* Next up highlight */}
      {nextMilestone && (
        <div style={nextUpBox}>
          <Calendar size={16} color="#6366f1" />
          <div>
            <div style={{ fontSize: 12, color: '#6366f1', fontWeight: 600 }}>NEXT UP</div>
            <div style={{ fontSize: 14, color: '#1e293b' }}>{nextMilestone.label}</div>
            <div style={{ fontSize: 12, color: '#64748b' }}>
              {format(parseISO(nextMilestone.date), 'EEEE, MMM d, yyyy')}
              {' '}({differenceInDays(parseISO(nextMilestone.date), new Date())} days away)
            </div>
          </div>
        </div>
      )}

      {showAdd && (
        <div style={addCard}>
          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input value={newMilestone.label} onChange={e => setNewMilestone({ ...newMilestone, label: e.target.value })}
              placeholder="Milestone description" style={{ ...inputStyle, flex: 1 }} />
            <input type="date" value={newMilestone.date} onChange={e => setNewMilestone({ ...newMilestone, date: e.target.value })}
              style={inputStyle} />
            <button onClick={addMilestone} style={btnSmPrimary}>Add</button>
          </div>
        </div>
      )}

      {milestones.length === 0 && (
        <div style={emptyState}>
          <Calendar size={40} color="#cbd5e1" />
          <p style={{ color: '#94a3b8', marginTop: 8 }}>
            {proposal.sponsorDeadline
              ? 'Click "Generate Timeline" to create a recommended submission timeline based on your sponsor deadline.'
              : 'Set a sponsor deadline on the dashboard first, then generate a timeline.'}
          </p>
        </div>
      )}

      {/* Timeline */}
      <div style={{ marginTop: 16 }}>
        {milestones.map((m, i) => {
          const d = parseISO(m.date);
          const past = isPast(d);
          const overdue = past && !m.completed;
          const daysAway = differenceInDays(d, new Date());

          return (
            <div key={m.id} style={{ display: 'flex', gap: 12, marginBottom: 0 }}>
              {/* Timeline line */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 24 }}>
                <button onClick={() => toggleMilestone(m.id)} style={btnIcon}>
                  {m.completed
                    ? <CheckCircle2 size={20} color="#10b981" />
                    : <Circle size={20} color={overdue ? '#ef4444' : '#cbd5e1'} />
                  }
                </button>
                {i < milestones.length - 1 && (
                  <div style={{ width: 2, flex: 1, background: m.completed ? '#10b981' : '#e2e8f0', minHeight: 24 }} />
                )}
              </div>

              {/* Content */}
              <div style={{ flex: 1, paddingBottom: 16 }}>
                <div style={{
                  fontSize: 14, color: m.completed ? '#94a3b8' : overdue ? '#dc2626' : '#1e293b',
                  fontWeight: overdue ? 600 : 400,
                  textDecoration: m.completed ? 'line-through' : 'none',
                }}>
                  {m.label}
                </div>
                <div style={{ fontSize: 12, color: overdue ? '#dc2626' : '#94a3b8', marginTop: 2 }}>
                  {format(d, 'EEE, MMM d, yyyy')}
                  {overdue && ` (${Math.abs(daysAway)} days overdue)`}
                  {!past && !m.completed && ` (${daysAway} days away)`}
                </div>
              </div>

              <button onClick={() => removeMilestone(m.id)} style={btnIcon}>
                <Trash2 size={14} color="#cbd5e1" />
              </button>
            </div>
          );
        })}
      </div>

      {milestones.length > 0 && (
        <div style={{ marginTop: 16, padding: 12, background: '#f8fafc', borderRadius: 8, fontSize: 12, color: '#64748b' }}>
          <strong>Tip:</strong> The recommended timeline ensures your SPO has adequate review time.
          Most institutions require proposals 5-10 business days before the sponsor deadline.
          Adjust milestones to match your institution&apos;s policies.
        </div>
      )}
    </div>
  );
}

const btnPrimary = {
  display: 'flex', alignItems: 'center', gap: 4, padding: '6px 14px',
  background: '#6366f1', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600,
};
const btnOutline = {
  display: 'flex', alignItems: 'center', gap: 4, padding: '6px 14px',
  background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, cursor: 'pointer', fontSize: 13, color: '#475569',
};
const btnSmPrimary = {
  padding: '6px 14px', background: '#6366f1', color: '#fff', border: 'none',
  borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600,
};
const btnIcon = { background: 'none', border: 'none', cursor: 'pointer', padding: 2 };
const inputStyle = {
  padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, color: '#1e293b',
};
const addCard = {
  padding: 12, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0', marginBottom: 12,
};
const progressBar = {
  height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden', marginBottom: 16,
};
const progressFill = {
  height: '100%', background: '#6366f1', borderRadius: 3, transition: 'width 0.3s',
};
const nextUpBox = {
  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px',
  background: '#eef2ff', border: '1px solid #c7d2fe', borderRadius: 8, marginBottom: 16,
};
const emptyState = { textAlign: 'center', padding: '32px 0' };
