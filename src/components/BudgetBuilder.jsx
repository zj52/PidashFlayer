import { useState } from 'react';
import {
  Plus, Trash2, AlertTriangle, AlertCircle, Info, Download, Copy,
} from 'lucide-react';
import {
  BUDGET_CATEGORIES, FA_RATE_TEMPLATES, UNALLOWABLE_COSTS,
  calculateMTDC, calculateFA, checkBudgetCompliance, generateJustification,
} from '../utils/budget';

export default function BudgetBuilder({ proposal, onUpdate }) {
  const items = proposal.budgetItems || [];
  const [faRateType, setFaRateType] = useState('research_on_campus');
  const [showJustification, setShowJustification] = useState(false);
  const [showUnallowable, setShowUnallowable] = useState(false);
  const [newItem, setNewItem] = useState({
    category: 'senior_personnel',
    description: '',
    amount: '',
    effort: '',
    role: '',
    justification: '',
    isForeign: false,
    isAdminClerical: false,
    isSubawardOver25k: false,
  });

  const faRate = FA_RATE_TEMPLATES[faRateType];
  const mtdc = calculateMTDC(items);
  const fa = calculateFA(mtdc, faRate);
  const totalDirect = items.reduce((s, i) => s + i.amount, 0);
  const totalCost = totalDirect + fa;
  const warnings = checkBudgetCompliance(items);

  const addItem = (e) => {
    e.preventDefault();
    if (!newItem.description || !newItem.amount) return;
    const updated = [...items, { ...newItem, amount: parseFloat(newItem.amount), id: Date.now() }];
    onUpdate({ budgetItems: updated });
    setNewItem({
      category: 'senior_personnel', description: '', amount: '', effort: '',
      role: '', justification: '', isForeign: false, isAdminClerical: false, isSubawardOver25k: false,
    });
  };

  const removeItem = (id) => {
    onUpdate({ budgetItems: items.filter(i => i.id !== id) });
  };

  const justification = generateJustification(items, proposal.title);

  const copyJustification = () => {
    navigator.clipboard.writeText(justification);
  };

  const exportBudget = () => {
    const csv = [
      ['Category', 'Description', 'Amount', 'Effort %', 'Role', 'Justification'],
      ...items.map(i => [
        BUDGET_CATEGORIES.find(c => c.id === i.category)?.label || i.category,
        i.description, i.amount, i.effort || '', i.role || '', i.justification || '',
      ]),
      [],
      ['', 'Total Direct Costs', totalDirect],
      ['', 'MTDC Base', mtdc],
      ['', `F&A (${(faRate * 100).toFixed(1)}%)`, fa],
      ['', 'Total Project Cost', totalCost],
    ].map(row => row.map(c => `"${c}"`).join(',')).join('\n');

    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `budget_${proposal.title.replace(/\s+/g, '_')}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const severityIcon = {
    error: <AlertTriangle size={14} color="#dc2626" />,
    warning: <AlertCircle size={14} color="#f59e0b" />,
    info: <Info size={14} color="#3b82f6" />,
  };

  return (
    <div>
      <h3 style={{ margin: '0 0 16px', fontSize: 20, color: '#1e293b' }}>Budget Builder</h3>

      {/* F&A Rate Selector */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 16, alignItems: 'center', flexWrap: 'wrap' }}>
        <label style={labelSm}>
          F&A Rate Type:
          <select value={faRateType} onChange={e => setFaRateType(e.target.value)} style={inputSm}>
            <option value="research_on_campus">Research On-Campus ({(FA_RATE_TEMPLATES.research_on_campus * 100).toFixed(0)}%)</option>
            <option value="research_off_campus">Research Off-Campus ({(FA_RATE_TEMPLATES.research_off_campus * 100).toFixed(0)}%)</option>
            <option value="instruction">Instruction ({(FA_RATE_TEMPLATES.instruction * 100).toFixed(0)}%)</option>
            <option value="other_sponsored">Other Sponsored ({(FA_RATE_TEMPLATES.other_sponsored * 100).toFixed(0)}%)</option>
          </select>
        </label>
        <button onClick={() => setShowUnallowable(!showUnallowable)} style={btnOutline}>
          {showUnallowable ? 'Hide' : 'Show'} Unallowable Costs Reference
        </button>
      </div>

      {showUnallowable && (
        <div style={infoBox}>
          <h4 style={{ margin: '0 0 8px', fontSize: 14 }}>Common Unallowable Costs (OMB Uniform Guidance)</h4>
          <ul style={{ margin: 0, paddingLeft: 20, fontSize: 13, color: '#475569' }}>
            {UNALLOWABLE_COSTS.map(c => <li key={c}>{c}</li>)}
          </ul>
        </div>
      )}

      {/* Compliance Warnings */}
      {warnings.length > 0 && (
        <div style={{ marginBottom: 16 }}>
          {warnings.map((w, i) => (
            <div key={i} style={{
              ...alertRow,
              background: w.severity === 'error' ? '#fef2f2' : w.severity === 'warning' ? '#fffbeb' : '#eff6ff',
              borderColor: w.severity === 'error' ? '#fecaca' : w.severity === 'warning' ? '#fde68a' : '#bfdbfe',
            }}>
              {severityIcon[w.severity]}
              <span style={{ fontSize: 13 }}>{w.message}</span>
            </div>
          ))}
        </div>
      )}

      {/* Add Item Form */}
      <form onSubmit={addItem} style={formRow}>
        <select value={newItem.category} onChange={e => setNewItem({ ...newItem, category: e.target.value })} style={{ ...inputSm, minWidth: 160 }}>
          {BUDGET_CATEGORIES.filter(c => c.id !== 'indirect_costs').map(c => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <input value={newItem.description} onChange={e => setNewItem({ ...newItem, description: e.target.value })}
          placeholder="Description" style={{ ...inputSm, flex: 1 }} required />
        <input type="number" value={newItem.amount} onChange={e => setNewItem({ ...newItem, amount: e.target.value })}
          placeholder="Amount ($)" style={{ ...inputSm, width: 120 }} required />
        {(newItem.category === 'senior_personnel' || newItem.category === 'other_personnel') && (
          <>
            <input value={newItem.effort} onChange={e => setNewItem({ ...newItem, effort: e.target.value })}
              placeholder="% Effort" style={{ ...inputSm, width: 80 }} />
            <input value={newItem.role} onChange={e => setNewItem({ ...newItem, role: e.target.value })}
              placeholder="Role (PI, Co-PI...)" style={{ ...inputSm, width: 120 }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, whiteSpace: 'nowrap' }}>
              <input type="checkbox" checked={newItem.isAdminClerical}
                onChange={e => setNewItem({ ...newItem, isAdminClerical: e.target.checked })} />
              Admin/Clerical
            </label>
          </>
        )}
        {newItem.category === 'travel' && (
          <label style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 12, whiteSpace: 'nowrap' }}>
            <input type="checkbox" checked={newItem.isForeign}
              onChange={e => setNewItem({ ...newItem, isForeign: e.target.checked })} />
            Foreign
          </label>
        )}
        <button type="submit" style={btnSmPrimary}><Plus size={14} /> Add</button>
      </form>

      {/* Items Table */}
      {items.length > 0 && (
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Description</th>
              <th style={{ ...thStyle, textAlign: 'right' }}>Amount</th>
              <th style={thStyle}>Effort</th>
              <th style={thStyle}>Role</th>
              <th style={{ ...thStyle, width: 40 }}></th>
            </tr>
          </thead>
          <tbody>
            {BUDGET_CATEGORIES.filter(c => c.id !== 'indirect_costs').map(cat => {
              const catItems = items.filter(i => i.category === cat.id);
              if (catItems.length === 0) return null;
              const catTotal = catItems.reduce((s, i) => s + i.amount, 0);
              return [
                ...catItems.map(item => (
                  <tr key={item.id}>
                    <td style={tdStyle}>{cat.label}</td>
                    <td style={tdStyle}>{item.description}</td>
                    <td style={{ ...tdStyle, textAlign: 'right' }}>${item.amount.toLocaleString()}</td>
                    <td style={tdStyle}>{item.effort ? `${item.effort}%` : ''}</td>
                    <td style={tdStyle}>{item.role || ''}</td>
                    <td style={tdStyle}>
                      <button onClick={() => removeItem(item.id)} style={btnIcon}>
                        <Trash2 size={14} color="#94a3b8" />
                      </button>
                    </td>
                  </tr>
                )),
                <tr key={`${cat.id}-subtotal`} style={{ background: '#f8fafc' }}>
                  <td colSpan={2} style={{ ...tdStyle, fontWeight: 600, fontSize: 13 }}>{cat.label} Subtotal</td>
                  <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 600 }}>${catTotal.toLocaleString()}</td>
                  <td colSpan={3} style={tdStyle}></td>
                </tr>,
              ];
            })}
          </tbody>
          <tfoot>
            <tr style={{ background: '#f1f5f9' }}>
              <td colSpan={2} style={{ ...tdStyle, fontWeight: 700 }}>Total Direct Costs</td>
              <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 700 }}>${totalDirect.toLocaleString()}</td>
              <td colSpan={3} style={tdStyle}></td>
            </tr>
            <tr style={{ background: '#f1f5f9' }}>
              <td colSpan={2} style={{ ...tdStyle, fontWeight: 600, color: '#64748b' }}>MTDC Base</td>
              <td style={{ ...tdStyle, textAlign: 'right', color: '#64748b' }}>${mtdc.toLocaleString()}</td>
              <td colSpan={3} style={tdStyle}></td>
            </tr>
            <tr style={{ background: '#f1f5f9' }}>
              <td colSpan={2} style={{ ...tdStyle, fontWeight: 600, color: '#64748b' }}>
                F&A ({(faRate * 100).toFixed(1)}% of MTDC)
              </td>
              <td style={{ ...tdStyle, textAlign: 'right', color: '#64748b' }}>${fa.toLocaleString()}</td>
              <td colSpan={3} style={tdStyle}></td>
            </tr>
            <tr style={{ background: '#e2e8f0' }}>
              <td colSpan={2} style={{ ...tdStyle, fontWeight: 700, fontSize: 15 }}>Total Project Cost</td>
              <td style={{ ...tdStyle, textAlign: 'right', fontWeight: 700, fontSize: 15 }}>${totalCost.toLocaleString()}</td>
              <td colSpan={3} style={tdStyle}></td>
            </tr>
          </tfoot>
        </table>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8, marginTop: 16 }}>
        <button onClick={exportBudget} style={btnOutline}><Download size={14} /> Export CSV</button>
        <button onClick={() => setShowJustification(!showJustification)} style={btnOutline}>
          {showJustification ? 'Hide' : 'Generate'} Budget Justification
        </button>
      </div>

      {showJustification && (
        <div style={justBox}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <h4 style={{ margin: 0, fontSize: 14 }}>Generated Budget Justification</h4>
            <button onClick={copyJustification} style={btnOutline}><Copy size={14} /> Copy</button>
          </div>
          <pre style={preStyle}>{justification}</pre>
          <p style={{ fontSize: 12, color: '#94a3b8', margin: '8px 0 0' }}>
            This is a starting template. Edit the justification to match your specific project needs and agency requirements.
          </p>
        </div>
      )}
    </div>
  );
}

const labelSm = { display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, color: '#475569', fontWeight: 500 };
const inputSm = { padding: '6px 10px', border: '1px solid #e2e8f0', borderRadius: 6, fontSize: 13, color: '#1e293b' };
const btnOutline = {
  display: 'flex', alignItems: 'center', gap: 4, padding: '6px 12px',
  background: '#fff', border: '1px solid #e2e8f0', borderRadius: 6, cursor: 'pointer', fontSize: 13, color: '#475569',
};
const btnSmPrimary = {
  display: 'flex', alignItems: 'center', gap: 4, padding: '6px 12px',
  background: '#6366f1', color: '#fff', border: 'none', borderRadius: 6, cursor: 'pointer', fontSize: 13, fontWeight: 600,
};
const btnIcon = { background: 'none', border: 'none', cursor: 'pointer', padding: 2 };
const formRow = {
  display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center',
  padding: 12, background: '#f8fafc', borderRadius: 8, marginBottom: 16,
};
const tableStyle = { width: '100%', borderCollapse: 'collapse', fontSize: 13 };
const thStyle = { textAlign: 'left', padding: '8px 12px', borderBottom: '2px solid #e2e8f0', color: '#64748b', fontSize: 12, fontWeight: 600 };
const tdStyle = { padding: '8px 12px', borderBottom: '1px solid #f1f5f9' };
const alertRow = {
  display: 'flex', alignItems: 'center', gap: 8, padding: '8px 12px',
  borderRadius: 6, marginBottom: 6, border: '1px solid',
};
const infoBox = {
  padding: 16, background: '#f0f9ff', border: '1px solid #bae6fd', borderRadius: 8, marginBottom: 16,
};
const justBox = {
  marginTop: 16, padding: 16, background: '#fafafa', border: '1px solid #e2e8f0', borderRadius: 8,
};
const preStyle = {
  whiteSpace: 'pre-wrap', fontSize: 13, lineHeight: 1.6, color: '#334155',
  background: '#fff', padding: 16, borderRadius: 6, border: '1px solid #e2e8f0',
  maxHeight: 400, overflow: 'auto',
};
