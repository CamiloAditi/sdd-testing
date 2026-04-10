export const sites = [
  {
    id: 'SITE-001',
    name: 'MD Anderson Cancer Center',
    type: 'Academic Center',
    city: 'Houston',
    state: 'TX',
    country: 'USA',
    specialties: ['Oncology', 'Immunotherapy'],
    activeTrialsCount: 342
  },
  {
    id: 'SITE-002',
    name: 'Mayo Clinic Research Hub',
    type: 'Academic Center',
    city: 'Rochester',
    state: 'MN',
    country: 'USA',
    specialties: ['Molecular Immunology', 'Neurology'],
    activeTrialsCount: 289
  },
  {
    id: 'SITE-003',
    name: 'Guy\'s and St Thomas\' NHS Foundation Trust',
    type: 'Hospital',
    city: 'London',
    state: 'Greater London',
    country: 'UK',
    specialties: ['Cellular Therapy', 'Genetics'],
    activeTrialsCount: 156
  }
];

export const researchers = [
  {
    id: 'RES-001',
    fullName: 'Dr. Elena Rodriguez',
    specialty: 'Hematology-Oncology',
    affiliatedSiteId: 'SITE-001',
    expertiseCodes: ['394809001', '394593009'], // SNOMED codes
    availabilityStatus: 'Active'
  },
  {
    id: 'RES-002',
    fullName: 'Dr. Marcus Vane',
    specialty: 'Molecular Immunology',
    affiliatedSiteId: 'SITE-002',
    expertiseCodes: ['394582007'], // SNOMED codes
    availabilityStatus: 'Active'
  },
  {
    id: 'RES-003',
    fullName: 'Dr. Sarah Jenkins',
    specialty: 'Cellular Therapy',
    affiliatedSiteId: 'SITE-003',
    expertiseCodes: ['394594003'], // SNOMED codes
    availabilityStatus: 'Waitlist'
  }
];
