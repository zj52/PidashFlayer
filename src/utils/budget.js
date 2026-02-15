// Common F&A (indirect cost) rates by agreement type
export const FA_RATE_TEMPLATES = {
  research_on_campus: 0.55,
  research_off_campus: 0.26,
  instruction: 0.45,
  other_sponsored: 0.36,
};

// OMB Uniform Guidance unallowable cost categories
export const UNALLOWABLE_COSTS = [
  'Alcoholic beverages',
  'Alumni activities',
  'Bad debts',
  'Commencement and convocation costs',
  'Entertainment costs',
  'Fines, penalties, damages and other settlements',
  'Fund raising and investment management costs',
  'Goods or services for personal use',
  'Housing and personal living expenses',
  'Lobbying',
  'Losses on other awards or contracts',
  'Memberships in civic, community, and social organizations',
  'Selling and marketing costs',
  'Student activity costs (unless specifically authorized)',
  'Trustees travel and subsistence costs',
];

// Budget categories used in most federal proposals
export const BUDGET_CATEGORIES = [
  { id: 'senior_personnel', label: 'Senior Personnel', description: 'PI, Co-PIs, and senior associates' },
  { id: 'other_personnel', label: 'Other Personnel', description: 'Postdocs, grad students, undergrads, technicians, admin/clerical' },
  { id: 'fringe_benefits', label: 'Fringe Benefits', description: 'Employee benefits calculated on salaries' },
  { id: 'equipment', label: 'Equipment', description: 'Items >= $5,000 with useful life > 1 year' },
  { id: 'travel', label: 'Travel', description: 'Domestic and foreign travel' },
  { id: 'participant_support', label: 'Participant Support', description: 'Stipends, travel, subsistence, other for participants (NSF excluded from MTDC)' },
  { id: 'other_direct', label: 'Other Direct Costs', description: 'Materials, supplies, publication, subawards, consultants, computer services, etc.' },
  { id: 'indirect_costs', label: 'Indirect Costs (F&A)', description: 'Facilities and administrative costs' },
];

export function calculateMTDC(items) {
  // Modified Total Direct Costs excludes equipment, participant support, tuition, and subaward amounts > $25k each
  return items.reduce((sum, item) => {
    if (item.category === 'equipment' || item.category === 'participant_support') return sum;
    if (item.category === 'other_direct' && item.isSubawardOver25k) {
      return sum + Math.min(item.amount, 25000);
    }
    return sum + item.amount;
  }, 0);
}

export function calculateFA(mtdc, rate) {
  return mtdc * rate;
}

export function checkBudgetCompliance(items) {
  const warnings = [];

  const hasPI = items.some(i => i.category === 'senior_personnel' && i.role === 'PI');
  if (!hasPI) {
    warnings.push({ severity: 'error', message: 'No PI listed in senior personnel. Most agencies require a PI.' });
  }

  const adminItems = items.filter(i => i.category === 'other_personnel' && i.isAdminClerical);
  if (adminItems.length > 0) {
    warnings.push({
      severity: 'warning',
      message: 'Administrative/clerical salaries are normally unallowable on federal awards per OMB Uniform Guidance. Ensure major project justification exists.',
    });
  }

  const equipItems = items.filter(i => i.category === 'equipment');
  equipItems.forEach(eq => {
    if (eq.amount < 5000) {
      warnings.push({
        severity: 'warning',
        message: `"${eq.description}" is under $5,000 and may not qualify as equipment. Consider moving to supplies.`,
      });
    }
  });

  const foreignTravel = items.filter(i => i.category === 'travel' && i.isForeign);
  if (foreignTravel.length > 0) {
    warnings.push({
      severity: 'info',
      message: 'Foreign travel included. Check Fly America Act compliance and agency-specific restrictions.',
    });
  }

  return warnings;
}

export function generateJustification(items, projectTitle) {
  const sections = [];
  sections.push(`Budget Justification for: ${projectTitle}\n`);

  const grouped = {};
  for (const item of items) {
    if (!grouped[item.category]) grouped[item.category] = [];
    grouped[item.category].push(item);
  }

  const catMap = Object.fromEntries(BUDGET_CATEGORIES.map(c => [c.id, c.label]));

  for (const [catId, catItems] of Object.entries(grouped)) {
    const catLabel = catMap[catId] || catId;
    sections.push(`\n## ${catLabel}\n`);
    for (const item of catItems) {
      const amount = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(item.amount);
      let line = `**${item.description}** - ${amount}`;
      if (item.justification) {
        line += `\n${item.justification}`;
      } else if (item.category === 'senior_personnel' || item.category === 'other_personnel') {
        const effort = item.effort || 'TBD';
        line += `\n${item.description} will devote ${effort}% effort to this project. This level of effort is necessary to ${item.role === 'PI' ? 'provide overall leadership and direction for' : 'support the execution of'} the proposed research.`;
      }
      sections.push(line);
    }
  }

  return sections.join('\n');
}
