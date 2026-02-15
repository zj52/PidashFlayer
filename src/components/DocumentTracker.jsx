import { useState } from 'react';
import { Plus, Trash2, CheckCircle2, Clock, AlertCircle, FileText } from 'lucide-react';

const DOC_STATUS = [
  { value: 'not_started', label: 'Not Started', icon: AlertCircle, color: '#ef4444' },
  { value: 'requested', label: 'Requested', icon: Clock, color: '#f59e0b' },
  { value: 'in_progress', label: 'In Progress', icon: Clock, color: '#3b82f6' },
  { value: 'received', label: 'Received', icon: CheckCircle2, color: '#10b981' },
  { value: 'final', label: 'Final', icon: CheckCircle2, color: '#059669' },
];

const COMMON_DOCS = [
  'PI Biographical Sketch',
  'Co-PI Biographical Sketch',
  'Current & Pending Support - PI',
  'Current & Pending Support - Co-PI',
  'Subaward Letter of Intent',
  'Subaward Scope of Work',
  'Subaward Budget & Justification',
  'Consultant Letter of Commitment',
  'Facilities & Equipment Description',
  'Data Management Plan',
  'Mentoring Plan',
  'Collaboration Plan',
  'Cost Sharing Commitment Letter',
  'IRB Approval / Exemption Letter',
  'IACUC Approval Letter',
  'COI Disclosure Form',
  'Letters of Support',
  'Institutional Letter of Support (Dean/Chair)',
];

export default function DocumentTracker({ proposal, onUpdate }) {
  const docs = proposal.documents || [];
  const [showAdd, setShowAdd] = useState(false);
  const [newDoc, setNewDoc] = useState({ name: '', assignedTo: '', dueDate: '', notes: '' });
  const [quickAdd, setQuickAdd] = useState('');

  const addDoc = (name) => {
    const doc = {
      id: Date.now(),
      name: name || newDoc.name,
      assignedTo: newDoc.assignedTo,
      dueDate: newDoc.dueDate,
      notes: newDoc.notes,
      status: 'not_started',
      createdAt: new Date().toISOString(),
    };
    onUpdate({ documents: [...docs, doc] });
    setNewDoc({ name: '', assignedTo: '', dueDate: '', notes: '' });
  };

  const updateDoc = (id, updates) => {
    onUpdate({ documents: docs.map(d => d.id === id ? { ...d, ...updates } : d) });
  };

  const removeDoc = (id) => {
    onUpdate({ documents: docs.filter(d => d.id !== id) });
  };

  const addQuickDocs = () => {
    if (!quickAdd) return;
    const selected = COMMON_DOCS.filter((_, i) => quickAdd.includes(String(i)));
    const newDocs = selected.map(name => ({
      id: Date.now() + Math.random(),
      name, assignedTo: '', dueDate: '', notes: '', status: 'not_started',
      createdAt: new Date().toISOString(),
    }));
    onUpdate({ documents: [...docs, ...newDocs] });
    setQuickAdd('');
  };

  const received = docs.filter(d => d.status === 'received' || d.status === 'final').length;
  const pct = docs.length > 0 ? Math.round((received / docs.length) * 100) : 0;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div>
          <h3 style={{ margin: 0, fontSize: 20, color: '#1e293b' }}>Document Tracker</h3>
          <p style={{ margin: '4px 0 0', fontSize: 13, color: '#64748b' }}>
            {received}/{docs.length} documents received ({pct}%)
          </p>
        </div>
        <button onClick={() => setShowAdd(!showAdd)} style={btnPrimary}>
          <Plus size={14} /> Add Document
        </button>
      </div>

      {/* Progress bar */}
      {docs.length > 0 && (
        <div style={progressBar}>
          <div style={{ ...progressFill, width: `${pct}%` }} />
        </div>
      )}

      {showAdd && (
        <div style={addCard}>
          <h4 style={{ margin: '0 0 12px', fontSize: 14 }}>Add New Document</h4>
          <div style={formGrid}>
            <input value={newDoc.name} onChange={e => setNewDoc({ ...newDoc, name: e.target.value })}
              placeholder="Document name" style={inputStyle} />
            <input value={newDoc.assignedTo} onChange={e => setNewDoc({ ...newDoc, assignedTo: e.target.value })}
              placeholder="Assigned to (name/role)" style={inputStyle} />
            <input type="date" value={newDoc.dueDate} onChange={e => setNewDoc({ ...newDoc, dueDate: e.target.value })}
              style={inputStyle} />
            <button onClick={() => { addDoc(); setShowAdd(false); }} style={btnSmPrimary} disabled={!newDoc.name}>
              Add
            </button>
          </div>

          <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 12 }}>
            <h4 style={{ margin: '0 0 8px', fontSize: 13, color: '#64748b' }}>Quick Add Common Documents</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {COMMON_DOCS.map((doc, i) => {
                const exists = docs.some(d => d.name === doc);
                return (
                  <button key={i} disabled={exists}
                    onClick={() => addDoc(doc)}
                    style={{
                      ...chipBtn,
                      opacity: exists ? 0.4 : 1,
                      cursor: exists ? 'default' : 'pointer',
                    }}>
                    <Plus size={12} /> {doc}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Document list */}
      <div style={{ display: 'grid', gap: 8, marginTop: 16 }}>
        {docs.map(doc => {
          const statusObj = DOC_STATUS.find(s => s.value === doc.status) || DOC_STATUS[0];
          const Icon = statusObj.icon;
          return (
            <div key={doc.id} style={docRow}>
              <Icon size={16} color={statusObj.color} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, color: '#1e293b', fontWeight: 500 }}>{doc.name}</div>
                <div style={{ fontSize: 12, color: '#94a3b8', display: 'flex', gap: 12, marginTop: 2 }}>
                  {doc.assignedTo && <span>Assigned: {doc.assignedTo}</span>}
                  {doc.dueDate && <span>Due: {doc.dueDate}</span>}
                </div>
              </div>
              <select value={doc.status}
                onChange={e => updateDoc(doc.id, { status: e.target.value })}
                style={{ ...inputStyle, padding: '4px 8px', fontSize: 12, color: statusObj.color, fontWeight: 600, minWidth: 110 }}>
                {DOC_STATUS.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
              </select>
              <input value={doc.assignedTo || ''} onChange={e => updateDoc(doc.id, { assignedTo: e.target.value })}
                placeholder="Assigned to" style={{ ...inputStyle, width: 120, padding: '4px 8px', fontSize: 12 }} />
              <button onClick={() => removeDoc(doc.id)} style={btnIcon}>
                <Trash2 size={14} color="#94a3b8" />
              </button>
            </div>
          );
        })}
      </div>

      {docs.length === 0 && (
        <div style={emptyState}>
          <FileText size={40} color="#cbd5e1" />
          <p style={{ color: '#94a3b8', marginTop: 8 }}>No documents tracked yet. Add documents to track their collection status.</p>
        </div>
      )}
    </div>
  );
}

const btnPrimary = {
  display: 'flex', alignItems: 'center', gap: 4, padding: '6px 14px',
  background: '#6366f1', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600,
};
const btnSmPrimary = {
  padding: '6px 14px', background: '#6366f1', color: '#fff', border: 'none',
  borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600,
};
const btnIcon = { background: 'none', border: 'none', cursor: 'pointer', padding: 4 };
const chipBtn = {
  display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px',
  background: '#f1f5f9', border: '1px solid #e2e8f0', borderRadius: 16,
  fontSize: 12, color: '#475569', cursor: 'pointer',
};
const inputStyle = {
  padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, color: '#1e293b',
};
const addCard = {
  background: '#f8fafc', borderRadius: 10, padding: 16, border: '1px solid #e2e8f0', marginBottom: 12,
};
const formGrid = {
  display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center',
};
const docRow = {
  display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px',
  background: '#fff', borderRadius: 8, border: '1px solid #f1f5f9',
};
const progressBar = {
  height: 6, background: '#e2e8f0', borderRadius: 3, overflow: 'hidden', marginBottom: 12,
};
const progressFill = {
  height: '100%', background: '#10b981', borderRadius: 3, transition: 'width 0.3s',
};
const emptyState = { textAlign: 'center', padding: '32px 0' };
