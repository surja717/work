export interface ChecklistItem {
  id: string;
  title?: string;
  description: string;
  number?: number;
}

export interface ChecklistSection {
  id: string;
  partLabel: string;
  title: string;
  subtitle?: string;
  type: 'checkbox' | 'questions';
  items: ChecklistItem[];
}

export const CHECKLIST_SECTIONS: ChecklistSection[] = [
  {
    id: 'part-1',
    partLabel: 'Part 1',
    title: 'Non-Negotiable Screening Criteria',
    subtitle: 'Always run the exact same criteria for every applicant to stay Fair Housing compliant.',
    type: 'checkbox',
    items: [
      {
        id: 'p1-income',
        title: 'Income Verification',
        description:
          "Gross monthly income ≥ 3x monthly rent (for Section 8 tenants, apply this only to the tenant's portion of the rent, not the full voucher amount).",
      },
      {
        id: 'p1-credit',
        title: 'Credit & Debt History',
        description: 'Check for collections from previous landlords, utility companies.',
      },
      {
        id: 'p1-eviction',
        title: 'Eviction Check',
        description: 'Zero eviction filings in the last 3–5 years (verify county court records).',
      },
      {
        id: 'p1-background',
        title: 'Background Check',
        description: 'Review criminal history in accordance with local/state Fair Housing guidelines.',
      },
      {
        id: 'p1-id-paystubs',
        title: 'Government ID & Pay Stubs',
        description:
          'Require a valid photo ID + last 2 months of pay stubs or bank statements (or an active Section 8 voucher/award letter).',
      },
    ],
  },
  {
    id: 'part-2',
    partLabel: 'Part 2',
    title: 'The 3 Questions to Ask the Previous Landlord',
    subtitle:
      'Skip the current landlord if they seem eager to get rid of a problem tenant—call the one before them too.',
    type: 'questions',
    items: [
      {
        id: 'p2-q1',
        number: 1,
        description: '"Can you confirm the dates they lived at your property and the monthly rent amount?"',
      },
      {
        id: 'p2-q2',
        number: 2,
        description: '"Did they pay on time every month? How many times were they late?"',
      },
      {
        id: 'p2-q3',
        number: 3,
        description: '"Would you rent to them again?" (Listen carefully to any hesitation!)',
      },
    ],
  },
  {
    id: 'part-3',
    partLabel: 'Part 3',
    title: 'Section 8 & Move-In Inspection Readiness',
    subtitle: 'The most common items that cause inspection delays—fix these before calling the inspector:',
    type: 'checkbox',
    items: [
      {
        id: 'p3-safety',
        title: 'Safety First',
        description:
          'Working smoke detectors on every level/bedroom, carbon monoxide detectors, and secure handrails on all steps (usually 3+ steps).',
      },
      {
        id: 'p3-windows',
        title: 'Windows & Doors',
        description: 'Every window opens, stays open, and locks. Exterior doors seal tightly.',
      },
      {
        id: 'p3-kitchen',
        title: 'Kitchen & Baths',
        description:
          'No dripping faucets or under-sink leaks. All stove burners/oven work. Exhaust fans or operable windows in bathrooms.',
      },
      {
        id: 'p3-electrical',
        title: 'Electrical & Heating',
        description: 'GFCI outlets near water sources (kitchen/bath). No missing outlet/switch plates.',
      },
      {
        id: 'p3-hotwater',
        title: 'Hot Water & Flooring',
        description: 'Water heater has a discharge pipe reaching near the floor. No tripping hazards.',
      },
      {
        id: 'p3-paint',
        title: 'Peeling Paint',
        description: 'Scrape and repaint any chipping/peeling paint.',
      },
    ],
  },
  {
    id: 'part-4',
    partLabel: 'Part 4',
    title: 'Move-In Day Protection',
    type: 'checkbox',
    items: [
      {
        id: 'p4-deposit',
        description: "Collect full security deposit + first month's rent (certified funds only—no personal checks).",
      },
      {
        id: 'p4-utilities',
        description: "Confirm utilities are transferred into the tenant's name before handing over keys.",
      },
      {
        id: 'p4-photos',
        description: 'Take 50+ timestamped photos/videos of every wall, appliance, carpet, and exterior area.',
      },
      {
        id: 'p4-condition',
        description: "Have the tenant sign a Move-In Condition Checklist agreeing to the property's current state.",
      },
    ],
  },
];

export const TOTAL_ITEMS = CHECKLIST_SECTIONS.reduce((sum, s) => sum + s.items.length, 0);
