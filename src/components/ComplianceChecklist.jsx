import { CheckSquare, Square, AlertTriangle } from 'lucide-react';
import { AGENCY_CHECKLISTS } from '../data/agencyChecklists';

export default function ComplianceChecklist({ proposal, onUpdate }) {
  const agency = AGENCY_CHECKLISTS[proposal.agency];
  const checkState = proposal.checklistState || {};

  if (!agency) {
    return <p style={{ color: '#64748b' }}>No checklist template available for agency: {proposal.agency}</p>;
  }

  const toggle = (itemId) => {
    const updated = { ...checkState, [itemId]: !checkState[itemId] };
    onUpdate({ checklistState: updated });
  };

  const allItems = agency.sections.flatMap(s => s.items);
  const requiredItems = allItems.filter(i => i.required);
  const checkedRequired = requiredItems.filter(i => checkState[i.id]);
  const totalChecked = allItems.filter(i => checkState[i.id]).length;
  const pctComplete = allItems.length > 0 ? Math.round((totalChecked / allItems.length) * 100) : 0;
  const pctRequired = requiredItems.length > 0 ? Math.round((checkedRequired.length / requiredItems.length) * 100) : 0;
  const missingRequired = requiredItems.filter(i => !checkState[i.id]);

  return (
    <div>
      <h3 style={{ margin: '0 0 8px', fontSize: 20, color: '#1e293b' }}>
        {agency.name} Compliance Checklist
      </h3>
      <p style={{ margin: '0 0 16px', fontSize: 13, color: '#64748b' }}>
        Reference: {agency.guidelines}
      </p>

      {/* Progress */}
      <div style={progressContainer}>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: '#475569', marginBottom: 4 }}>
            Overall: {totalChecked}/{allItems.length} ({pctComplete}%)
          </div>
          <div style={progressBar}>
            <div style={{ ...progressFill, width: `${pctComplete}%`, background: '#6366f1' }} />
          </div>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 13, color: '#475569', marginBottom: 4 }}>
            Required: {checkedRequired.length}/{requiredItems.length} ({pctRequired}%)
          </div>
          <div style={progressBar}>
            <div style={{
              ...progressFill,
              width: `${pctRequired}%`,
              background: pctRequired === 100 ? '#10b981' : '#f59e0b',
            }} />
          </div>
        </div>
      </div>

      {/* Missing required items alert */}
      {missingRequired.length > 0 && missingRequired.length <= 5 && (
        <div style={alertBox}>
          <AlertTriangle size={16} color="#f59e0b" />
          <div style={{ fontSize: 13 }}>
            <strong>{missingRequired.length} required item{missingRequired.length > 1 ? 's' : ''} remaining:</strong>
            <ul style={{ margin: '4px 0 0', paddingLeft: 20 }}>
              {missingRequired.map(i => <li key={i.id}>{i.label}</li>)}
            </ul>
          </div>
        </div>
      )}

      {/* Sections */}
      {agency.sections.map(section => (
        <div key={section.title} style={sectionCard}>
          <h4 style={{ margin: '0 0 12px', fontSize: 15, color: '#334155' }}>{section.title}</h4>
          {section.items.map(item => (
            <div key={item.id} style={itemRow} onClick={() => toggle(item.id)}>
              {checkState[item.id]
                ? <CheckSquare size={18} color="#6366f1" />
                : <Square size={18} color={item.required ? '#f59e0b' : '#cbd5e1'} />
              }
              <span style={{
                flex: 1, fontSize: 14, color: checkState[item.id] ? '#94a3b8' : '#1e293b',
                textDecoration: checkState[item.id] ? 'line-through' : 'none',
              }}>
                {item.label}
              </span>
              {item.required && !checkState[item.id] && (
                <span style={reqBadge}>Required</span>
              )}
              {!item.required && (
                <span style={optBadge}>If applicable</span>
              )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

const progressContainer = {
  display: 'flex', gap: 24, marginBottom: 16, padding: 16,
  background: '#f8fafc', borderRadius: 8,
};
const progressBar = {
  height: 8, background: '#e2e8f0', borderRadius: 4, overflow: 'hidden',
};
const progressFill = {
  height: '100%', borderRadius: 4, transition: 'width 0.3s ease',
};
const sectionCard = {
  background: '#fff', borderRadius: 10, padding: 16, border: '1px solid #e2e8f0',
  marginBottom: 12, boxShadow: '0 1px 2px rgba(0,0,0,0.03)',
};
const itemRow = {
  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 4px',
  cursor: 'pointer', borderRadius: 6,
};
const reqBadge = {
  fontSize: 11, color: '#f59e0b', background: '#fffbeb', padding: '2px 8px',
  borderRadius: 10, fontWeight: 600,
};
const optBadge = {
  fontSize: 11, color: '#94a3b8', padding: '2px 8px',
};
const alertBox = {
  display: 'flex', alignItems: 'flex-start', gap: 8, padding: '12px 16px',
  background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, marginBottom: 16,
};
