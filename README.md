# ProposalPilot

A web application to assist research administrators with the proposal preparation process.

## Pain Points Addressed

Research administrators face significant challenges when preparing grant proposals. ProposalPilot addresses the most common pain points identified through research:

1. **Last-Minute Submissions** - PIs frequently submit proposals to the Sponsored Programs Office at the last minute, leaving administrators scrambling. ProposalPilot provides a **Timeline Manager** that generates recommended milestone schedules working backward from the sponsor deadline, giving administrators a tool to communicate clear expectations to PIs.

2. **Budget Compliance Issues** - Investigators often don't understand why certain costs are unallowable. The **Budget Builder** includes real-time compliance checks based on OMB Uniform Guidance (2 CFR 200), flags unallowable costs, validates equipment thresholds, checks for missing PI designations, warns about admin/clerical salary restrictions, and automatically calculates F&A costs using MTDC methodology.

3. **Budget Justification Writing** - Creating narrative budget justifications is repetitive and time-consuming. ProposalPilot **auto-generates budget justification text** from entered budget line items, providing a starting template that administrators can refine.

4. **Ambiguous Agency Requirements** - Different agencies have different requirements, and tracking them all is error-prone. ProposalPilot includes **agency-specific compliance checklists** for NSF, NIH, DOE, and DOD with all required and optional proposal sections, compliance certifications, and institutional review items.

5. **Tracking Ancillary Documents** - Most proposals require numerous supporting documents from multiple people (biosketches, current & pending support, subaward docs, letters, etc.). The **Document Tracker** provides status tracking for each document with quick-add templates for common document types.

6. **Cascading Changes** - A minor change to a budget can require updates to the budget justification, cover page, and pending support forms. ProposalPilot keeps budget calculations and justification generation linked, so changes propagate automatically.

## Features

- **Proposal Dashboard** - Overview of all active proposals with deadline urgency indicators, status tracking, and quick status updates
- **Budget Builder** - Line-item budget entry with automatic MTDC and F&A calculation, compliance warnings, CSV export
- **Budget Justification Generator** - Auto-generates narrative justification from budget items
- **Compliance Checklists** - Agency-specific checklists (NSF, NIH, DOE, DOD) with progress tracking
- **Document Tracker** - Track collection status of all required ancillary documents with assignee and due dates
- **Timeline Manager** - Generate recommended submission timelines from sponsor deadlines with milestone tracking

## Getting Started

```bash
npm install
npm run dev
```

## Tech Stack

- React 19 + Vite
- lucide-react (icons)
- date-fns (date utilities)
- localStorage for persistence
