import { Framework, FrameworkRecord, Client, DataType } from '@/types/framework';
import { generateId } from '@/lib/utils';

export const mockClients: Client[] = [
  {
    id: 'client-1',
    name: 'Acme Corporation',
    code: 'ACME',
    description: 'Global technology company',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: 'client-2',
    name: 'TechStart Inc',
    code: 'TECH',
    description: 'Emerging technology startup',
    createdAt: new Date('2024-02-01'),
    updatedAt: new Date('2024-02-01'),
  },
];

// Helper function to create framework records
function createRecord(
  name: string,
  code: string,
  description?: string,
  dataType?: DataType,
  parentId?: string,
  children?: FrameworkRecord[]
): FrameworkRecord {
  return {
    id: generateId(),
    name,
    code,
    description,
    dataType,
    parentId,
    children: children || [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

// Create hierarchical records for ESG framework
const esgEnvironmentalRecords: FrameworkRecord[] = [
  createRecord('Carbon Emissions', 'CE', 'Total carbon emissions in metric tons', 'number'),
  createRecord('Energy Consumption', 'EC', 'Total energy consumption in MWh', 'number'),
  createRecord('Water Usage', 'WU', 'Total water usage in cubic meters', 'number'),
  createRecord('Waste Management', 'WM', 'Waste management practices', 'text'),
];

const esgSocialRecords: FrameworkRecord[] = [
  createRecord('Employee Count', 'EMP_COUNT', 'Total number of employees', 'number'),
  createRecord('Diversity Metrics', 'DIV_MET', 'Diversity and inclusion metrics', 'text'),
  createRecord('Training Hours', 'TRAIN_HRS', 'Total training hours provided', 'number'),
  createRecord('Safety Incidents', 'SAFETY', 'Number of workplace safety incidents', 'number'),
];

const esgGovernanceRecords: FrameworkRecord[] = [
  createRecord('Board Composition', 'BOARD', 'Board composition details', 'text'),
  createRecord('Ethics Policies', 'ETHICS', 'Ethics and compliance policies', 'text'),
  createRecord('Audit Frequency', 'AUDIT', 'Internal audit frequency', 'select'),
];

const esgRecords: FrameworkRecord[] = [
  createRecord('Environmental', 'ENV', 'Environmental sustainability metrics', undefined, undefined, esgEnvironmentalRecords),
  createRecord('Social', 'SOC', 'Social responsibility metrics', undefined, undefined, esgSocialRecords),
  createRecord('Governance', 'GOV', 'Corporate governance metrics', undefined, undefined, esgGovernanceRecords),
];

// Create hierarchical records for GRI framework
const griGeneralRecords: FrameworkRecord[] = [
  createRecord('Organization Profile', 'ORG_PROF', 'Basic organization information', 'text'),
  createRecord('Strategy', 'STRATEGY', 'Organizational strategy description', 'text'),
  createRecord('Ethics and Integrity', 'ETHICS_INT', 'Ethics and integrity policies', 'text'),
];

const griEconomicRecords: FrameworkRecord[] = [
  createRecord('Economic Performance', 'ECON_PERF', 'Direct economic value generated', 'number'),
  createRecord('Market Presence', 'MKT_PRES', 'Market presence indicators', 'text'),
  createRecord('Indirect Economic Impacts', 'IND_ECON', 'Indirect economic impacts', 'text'),
];

const griRecords: FrameworkRecord[] = [
  createRecord('General Disclosures', 'GEN', 'General disclosure requirements', undefined, undefined, griGeneralRecords),
  createRecord('Economic', 'ECON', 'Economic performance indicators', undefined, undefined, griEconomicRecords),
];

export const mockFrameworks: Framework[] = [
  {
    id: 'framework-1',
    name: 'ESG Reporting Framework',
    description: 'Environmental, Social, and Governance reporting framework for comprehensive sustainability metrics',
    code: 'ESG_2024',
    scope: 'global',
    version: '1.0',
    status: 'active',
    records: esgRecords,
    metadata: {
      category: 'Sustainability',
      compliance: ['SEC', 'EU Taxonomy'],
      lastReview: '2024-01-15',
    },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-15'),
    createdBy: 'admin@company.com',
    lastModifiedBy: 'admin@company.com',
  },
  {
    id: 'framework-2',
    name: 'GRI Standards Framework',
    description: 'Global Reporting Initiative standards for sustainability reporting',
    code: 'GRI_2024',
    scope: 'global',
    version: '2.0',
    status: 'active',
    records: griRecords,
    metadata: {
      category: 'Sustainability',
      compliance: ['GRI Standards'],
      lastReview: '2024-02-01',
    },
    createdAt: new Date('2024-01-20'),
    updatedAt: new Date('2024-02-01'),
    createdBy: 'admin@company.com',
    lastModifiedBy: 'sustainability@company.com',
  },
  {
    id: 'framework-3',
    name: 'ACME Custom Framework',
    description: 'Custom reporting framework specific to ACME Corporation requirements',
    code: 'ACME_CUSTOM_2024',
    scope: 'local',
    clientId: 'client-1',
    version: '1.2',
    status: 'active',
    records: [
      createRecord('Revenue Metrics', 'REV', 'Revenue tracking and analysis', undefined, undefined, [
        createRecord('Quarterly Revenue', 'Q_REV', 'Quarterly revenue figures', 'number'),
        createRecord('Annual Revenue', 'A_REV', 'Annual revenue figures', 'number'),
      ]),
      createRecord('Operational KPIs', 'OPS', 'Operational key performance indicators', undefined, undefined, [
        createRecord('Customer Satisfaction', 'CSAT', 'Customer satisfaction scores', 'number'),
        createRecord('Product Quality', 'QUALITY', 'Product quality metrics', 'number'),
      ]),
    ],
    metadata: {
      category: 'Operations',
      reviewCycle: 'Monthly',
      approver: 'acme.compliance@acme.com',
    },
    createdAt: new Date('2024-01-25'),
    updatedAt: new Date('2024-02-10'),
    createdBy: 'acme.admin@acme.com',
    lastModifiedBy: 'acme.admin@acme.com',
  },
  {
    id: 'framework-4',
    name: 'TechStart Innovation Metrics',
    description: 'Innovation and technology development metrics for TechStart Inc',
    code: 'TECH_INNOV_2024',
    scope: 'local',
    clientId: 'client-2',
    version: '1.0',
    status: 'draft',
    records: [
      createRecord('R&D Metrics', 'RND', 'Research and development metrics', undefined, undefined, [
        createRecord('Patent Applications', 'PATENTS', 'Number of patent applications filed', 'number'),
        createRecord('R&D Investment', 'RND_INV', 'Total R&D investment amount', 'number'),
      ]),
    ],
    metadata: {
      category: 'Innovation',
      reviewCycle: 'Quarterly',
      approver: 'tech.lead@techstart.com',
    },
    createdAt: new Date('2024-02-15'),
    updatedAt: new Date('2024-02-20'),
    createdBy: 'tech.admin@techstart.com',
    lastModifiedBy: 'tech.admin@techstart.com',
  },
];

// Set parent IDs for all child records
function setParentIds(records: FrameworkRecord[], parentId?: string) {
  records.forEach(record => {
    if (parentId) {
      record.parentId = parentId;
    }
    if (record.children && record.children.length > 0) {
      setParentIds(record.children, record.id);
    }
  });
}

// Initialize parent IDs
mockFrameworks.forEach(framework => {
  setParentIds(framework.records);
});