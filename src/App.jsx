import { useState } from 'react';
import { useProposals } from './hooks/useProposals';
import Dashboard from './components/Dashboard';
import ProposalDetail from './components/ProposalDetail';

export default function App() {
  const { proposals, addProposal, updateProposal, deleteProposal } = useProposals();
  const [selectedId, setSelectedId] = useState(null);

  const selectedProposal = proposals.find(p => p.id === selectedId);

  return (
    <div style={appContainer}>
      {/* Header */}
      <header style={headerStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={logoStyle}>PP</div>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, color: '#1e293b', fontWeight: 700 }}>ProposalPilot</h1>
            <p style={{ margin: 0, fontSize: 12, color: '#64748b' }}>Research Proposal Administration Assistant</p>
          </div>
        </div>
        <div style={{ fontSize: 12, color: '#94a3b8' }}>
          {proposals.length} proposal{proposals.length !== 1 ? 's' : ''} tracked
        </div>
      </header>

      {/* Main Content */}
      <main style={mainStyle}>
        {selectedProposal ? (
          <ProposalDetail
            proposal={selectedProposal}
            onUpdate={updateProposal}
            onBack={() => setSelectedId(null)}
          />
        ) : (
          <Dashboard
            proposals={proposals}
            onAdd={addProposal}
            onDelete={deleteProposal}
            onSelect={setSelectedId}
            onUpdate={updateProposal}
          />
        )}
      </main>

      {/* Footer */}
      <footer style={footerStyle}>
        <p>ProposalPilot &mdash; Helping research administrators manage proposals efficiently.</p>
        <p style={{ fontSize: 11, marginTop: 4 }}>
          Budget compliance checks based on OMB Uniform Guidance (2 CFR 200). Always verify against current agency-specific requirements.
        </p>
      </footer>
    </div>
  );
}

const appContainer = {
  minHeight: '100vh',
  background: '#f8fafc',
  display: 'flex',
  flexDirection: 'column',
};

const headerStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 24px',
  background: '#fff',
  borderBottom: '1px solid #e2e8f0',
  position: 'sticky',
  top: 0,
  zIndex: 100,
};

const logoStyle = {
  width: 36,
  height: 36,
  borderRadius: 8,
  background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
  color: '#fff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: 700,
  fontSize: 14,
};

const mainStyle = {
  flex: 1,
  maxWidth: 1100,
  width: '100%',
  margin: '0 auto',
  padding: '24px',
};

const footerStyle = {
  textAlign: 'center',
  padding: '16px 24px',
  borderTop: '1px solid #e2e8f0',
  fontSize: 12,
  color: '#94a3b8',
};
