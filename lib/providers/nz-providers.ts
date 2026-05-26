export type NzProviderSeed = {
  name: string
  domain: string
  email_patterns: string[]
  category: string
  billing_cycle: string
}

export const NZ_PROVIDERS: NzProviderSeed[] = [
  {
    name: 'Vector',
    domain: 'vector.co.nz',
    email_patterns: ['@vector.co.nz', 'no-reply@vector.co.nz', 'billing@vector.co.nz'],
    category: 'utilities',
    billing_cycle: 'monthly',
  },
  {
    name: 'Watercare',
    domain: 'watercare.co.nz',
    email_patterns: ['@watercare.co.nz', 'accounts@watercare.co.nz', 'noreply@watercare.co.nz'],
    category: 'utilities',
    billing_cycle: 'monthly',
  },
  {
    name: 'Mercury',
    domain: 'mercury.co.nz',
    email_patterns: ['@mercury.co.nz', 'help@mercury.co.nz', 'billing@mercury.co.nz'],
    category: 'energy',
    billing_cycle: 'monthly',
  },
  {
    name: 'NZTA',
    domain: 'nzta.govt.nz',
    email_patterns: ['@nzta.govt.nz', 'noreply@nzta.govt.nz', 'reminders@nzta.govt.nz'],
    category: 'vehicle',
    billing_cycle: 'annually',
  },
  {
    name: 'AA',
    domain: 'aa.co.nz',
    email_patterns: ['@aa.co.nz', 'membership@aa.co.nz', 'renewals@aa.co.nz'],
    category: 'vehicle',
    billing_cycle: 'annually',
  },
  {
    name: 'Auckland Council',
    domain: 'aucklandcouncil.govt.nz',
    email_patterns: [
      '@aucklandcouncil.govt.nz',
      'rates@aucklandcouncil.govt.nz',
      'noreply@aucklandcouncil.govt.nz',
    ],
    category: 'rates',
    billing_cycle: 'quarterly',
  },
  {
    name: 'IRD',
    domain: 'ird.govt.nz',
    email_patterns: ['@ird.govt.nz', 'donotreply@ird.govt.nz'],
    category: 'tax',
    billing_cycle: 'annual',
  },
  {
    name: 'AMI',
    domain: 'ami.co.nz',
    email_patterns: ['@ami.co.nz', 'info@ami.co.nz', 'renewals@ami.co.nz'],
    category: 'insurance',
    billing_cycle: 'monthly',
  },
  {
    name: 'Southern Cross',
    domain: 'southerncross.co.nz',
    email_patterns: [
      '@southerncross.co.nz',
      'info@southerncross.co.nz',
      'membership@southerncross.co.nz',
    ],
    category: 'insurance',
    billing_cycle: 'monthly',
  },
  {
    name: 'ACC',
    domain: 'acc.co.nz',
    email_patterns: ['@acc.co.nz', 'info@acc.co.nz', 'levies@acc.co.nz'],
    category: 'insurance',
    billing_cycle: 'annually',
  },
]
