// Agency-specific proposal checklists based on common requirements
export const AGENCY_CHECKLISTS = {
  NSF: {
    name: 'National Science Foundation',
    guidelines: 'NSF PAPPG (Proposal & Award Policies & Procedures Guide)',
    sections: [
      {
        title: 'Required Proposal Sections',
        items: [
          { id: 'nsf-cover', label: 'Cover Sheet (via Research.gov)', required: true },
          { id: 'nsf-summary', label: 'Project Summary (1 page max; Overview, Intellectual Merit, Broader Impacts)', required: true },
          { id: 'nsf-description', label: 'Project Description (15 pages max)', required: true },
          { id: 'nsf-references', label: 'References Cited', required: true },
          { id: 'nsf-bio', label: 'Biographical Sketch (Common Form, 3 pages per person)', required: true },
          { id: 'nsf-current-pending', label: 'Current and Pending (Other) Support (Common Form)', required: true },
          { id: 'nsf-budget', label: 'Budget (per year)', required: true },
          { id: 'nsf-budget-just', label: 'Budget Justification (5 pages max)', required: true },
          { id: 'nsf-facilities', label: 'Facilities, Equipment and Other Resources', required: true },
          { id: 'nsf-data', label: 'Data Management Plan (2 pages max)', required: true },
          { id: 'nsf-mentor', label: 'Mentoring Plan (if postdocs funded)', required: false },
          { id: 'nsf-collab', label: 'Collaboration Plan (if multi-org)', required: false },
          { id: 'nsf-letters', label: 'Letters of Collaboration (if applicable)', required: false },
        ],
      },
      {
        title: 'Compliance & Certifications',
        items: [
          { id: 'nsf-coi', label: 'Conflict of Interest disclosures current', required: true },
          { id: 'nsf-hr', label: 'Human Subjects (IRB) approval or exemption', required: false },
          { id: 'nsf-animal', label: 'Vertebrate Animals (IACUC) approval', required: false },
          { id: 'nsf-rrfi', label: 'Responsible and Ethical Conduct of Research plan', required: true },
          { id: 'nsf-safe', label: 'Safe and Inclusive Working Environments (SIWE) plan', required: false },
        ],
      },
      {
        title: 'Institutional Review',
        items: [
          { id: 'nsf-aor', label: 'Authorized Organizational Representative (AOR) sign-off', required: true },
          { id: 'nsf-fa', label: 'F&A rate verified (current negotiated rate)', required: true },
          { id: 'nsf-fringe', label: 'Fringe benefit rates verified', required: true },
          { id: 'nsf-cost-share', label: 'Cost sharing documented (if applicable)', required: false },
          { id: 'nsf-subaward', label: 'Subaward documents (scope, budget, letter of intent)', required: false },
        ],
      },
    ],
  },
  NIH: {
    name: 'National Institutes of Health',
    guidelines: 'NIH Grants Policy Statement & SF424 Application Guide',
    sections: [
      {
        title: 'Application Components',
        items: [
          { id: 'nih-face', label: 'SF424 (R&R) Face Page', required: true },
          { id: 'nih-abstract', label: 'Project Summary/Abstract (30 lines max)', required: true },
          { id: 'nih-narrative', label: 'Project Narrative (2-3 sentences for public)', required: true },
          { id: 'nih-specific', label: 'Specific Aims (1 page)', required: true },
          { id: 'nih-strategy', label: 'Research Strategy (6-12 pages depending on mechanism)', required: true },
          { id: 'nih-bio', label: 'Biographical Sketch (Common Form, 5 pages per person)', required: true },
          { id: 'nih-other-support', label: 'Other Support (Common Form)', required: true },
          { id: 'nih-budget', label: 'Budget (detailed or modular)', required: true },
          { id: 'nih-budget-just', label: 'Budget Justification', required: true },
          { id: 'nih-facilities', label: 'Facilities & Other Resources', required: true },
          { id: 'nih-equipment', label: 'Equipment', required: true },
          { id: 'nih-resources', label: 'Resource Sharing Plan', required: false },
          { id: 'nih-auth-plan', label: 'Authentication of Key Biological and/or Chemical Resources', required: false },
          { id: 'nih-multi-pi', label: 'Multiple PI Leadership Plan (if applicable)', required: false },
          { id: 'nih-letters', label: 'Letters of Support', required: false },
        ],
      },
      {
        title: 'Compliance & Certifications',
        items: [
          { id: 'nih-hr', label: 'Human Subjects (IRB) - Include Inclusion Enrollment Report', required: false },
          { id: 'nih-animal', label: 'Vertebrate Animals (IACUC) - Include Vertebrate Animals Section', required: false },
          { id: 'nih-biohazard', label: 'Select Agent Research (if applicable)', required: false },
          { id: 'nih-genomic', label: 'Genomic Data Sharing Plan (if applicable)', required: false },
          { id: 'nih-fcoi', label: 'Financial Conflict of Interest (FCOI) disclosures', required: true },
          { id: 'nih-rigor', label: 'Rigor and Reproducibility addressed in Research Strategy', required: true },
        ],
      },
      {
        title: 'Institutional Review',
        items: [
          { id: 'nih-so', label: 'Signing Official (SO) authorization', required: true },
          { id: 'nih-fa', label: 'F&A rate applied correctly', required: true },
          { id: 'nih-salary-cap', label: 'NIH salary cap applied ($221,900 for FY2025)', required: true },
          { id: 'nih-era', label: 'eRA Commons accounts verified for all key personnel', required: true },
          { id: 'nih-subaward', label: 'Subaward documents collected', required: false },
        ],
      },
    ],
  },
  DOE: {
    name: 'Department of Energy',
    guidelines: 'DOE Financial Assistance Rules (2 CFR 910) & FOA-specific instructions',
    sections: [
      {
        title: 'Required Proposal Elements',
        items: [
          { id: 'doe-face', label: 'SF424 Face Page', required: true },
          { id: 'doe-abstract', label: 'Project Abstract', required: true },
          { id: 'doe-narrative', label: 'Project Narrative (per FOA page limits)', required: true },
          { id: 'doe-bio', label: 'Biographical Sketches (2 pages per person)', required: true },
          { id: 'doe-current', label: 'Current and Pending Support', required: true },
          { id: 'doe-budget', label: 'SF424A Budget Form', required: true },
          { id: 'doe-budget-just', label: 'Budget Justification', required: true },
          { id: 'doe-facilities', label: 'Facilities and Equipment', required: true },
          { id: 'doe-data', label: 'Data Management Plan', required: true },
          { id: 'doe-milestone', label: 'Milestone Summary Table (SOPO)', required: true },
          { id: 'doe-letters', label: 'Letters of Commitment/Support', required: false },
        ],
      },
      {
        title: 'Compliance',
        items: [
          { id: 'doe-nepa', label: 'NEPA Environmental Questionnaire', required: true },
          { id: 'doe-foreign', label: 'Foreign National Participation documentation', required: false },
          { id: 'doe-lobby', label: 'Lobbying Certification (SF-LLL)', required: true },
          { id: 'doe-sam', label: 'SAM.gov registration current', required: true },
          { id: 'doe-uei', label: 'Unique Entity Identifier (UEI) verified', required: true },
        ],
      },
    ],
  },
  DOD: {
    name: 'Department of Defense',
    guidelines: 'DoD Grant and Agreement Regulations (DoDGARs) & BAA/FOA instructions',
    sections: [
      {
        title: 'Required Proposal Elements',
        items: [
          { id: 'dod-cover', label: 'Cover Page / Technical POC Info', required: true },
          { id: 'dod-abstract', label: 'Abstract / Executive Summary', required: true },
          { id: 'dod-technical', label: 'Technical Volume / Research Plan', required: true },
          { id: 'dod-bio', label: 'Biographical Sketches / CVs', required: true },
          { id: 'dod-budget', label: 'Cost Volume / Budget', required: true },
          { id: 'dod-budget-just', label: 'Budget Justification / Cost Narrative', required: true },
          { id: 'dod-facilities', label: 'Facilities and Equipment', required: true },
          { id: 'dod-management', label: 'Management Plan', required: false },
          { id: 'dod-data', label: 'Data Rights Assertions', required: false },
        ],
      },
      {
        title: 'Compliance',
        items: [
          { id: 'dod-security', label: 'Security Classification Guide review', required: false },
          { id: 'dod-itar', label: 'ITAR/EAR compliance assessment', required: true },
          { id: 'dod-foreign', label: 'Foreign National involvement disclosure', required: true },
          { id: 'dod-sam', label: 'SAM.gov registration and CAGE code current', required: true },
          { id: 'dod-representations', label: 'Representations and Certifications', required: true },
        ],
      },
    ],
  },
};

export const AGENCY_LIST = Object.entries(AGENCY_CHECKLISTS).map(([key, val]) => ({
  id: key,
  name: val.name,
}));
