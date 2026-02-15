import { useState } from 'react';
import { ArrowLeft, FileText, DollarSign, ClipboardCheck, FolderOpen, CalendarClock } from 'lucide-react';
import BudgetBuilder from './BudgetBuilder';
import ComplianceChecklist from './ComplianceChecklist';
import DocumentTracker from './DocumentTracker';
import TimelineManager from './TimelineManager';

const TABS = [
  { id: 'budget', label: 'Budget Builder', icon: DollarSign },
  { id: 'checklist', label: 'Compliance Checklist', icon: ClipboardCheck },
  { id: 'documents', label: 'Document Tracker', icon: FolderOpen },
  { id: 'timeline', label: 'Timeline', icon: CalendarClock },
];

export default function ProposalDetail({ proposal, onUpdate, onBack }) {
  const [activeTab, setActiveTab] = useState('budget');

  const handleUpdate = (updates) => {
    onUpdate(proposal.id, updates);
  };

  return (
    <div>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20 }}>
        <button onClick={onBack} style={backBtn}><ArrowLeft size={18} /></button>
        <div>
          <h2 style={{ margin: 0, fontSize: 22, color: '#1e293b', display: 'flex', alignItems: 'center', gap: 8 }}>
            <FileText size={20} color="#6366f1" />
            {proposal.title}
          </h2>
          <p style={{ margin: '2px 0 0', fontSize: 13, color: '#64748b' }}>
            PI: {proposal.piName} &middot; Agency: {proposal.agency}
            {proposal.sponsorDeadline && ` · Deadline: ${proposal.sponsorDeadline}`}
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div style={tabBar}>
        {TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              style={activeTab === tab.id ? activeTabBtn : tabBtn}>
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div style={tabContent}>
        {activeTab === 'budget' && <BudgetBuilder proposal={proposal} onUpdate={handleUpdate} />}
        {activeTab === 'checklist' && <ComplianceChecklist proposal={proposal} onUpdate={handleUpdate} />}
        {activeTab === 'documents' && <DocumentTracker proposal={proposal} onUpdate={handleUpdate} />}
        {activeTab === 'timeline' && <TimelineManager proposal={proposal} onUpdate={handleUpdate} />}
      </div>
    </div>
  );
}

const backBtn = {
  background: '#f1f5f9', border: 'none', borderRadius: 8, padding: 8,
  cursor: 'pointer', display: 'flex', alignItems: 'center',
};
const tabBar = {
  display: 'flex', gap: 4, borderBottom: '2px solid #e2e8f0', marginBottom: 0, overflowX: 'auto',
};
const tabBtn = {
  display: 'flex', alignItems: 'center', gap: 6,
  padding: '10px 16px', background: 'none', border: 'none', borderBottom: '2px solid transparent',
  cursor: 'pointer', fontSize: 14, color: '#64748b', fontWeight: 500,
  marginBottom: -2,
};
const activeTabBtn = {
  ...tabBtn, color: '#6366f1', borderBottomColor: '#6366f1', fontWeight: 600,
};
const tabContent = {
  padding: '24px 0',
};
