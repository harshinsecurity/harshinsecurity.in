export interface HoFEntry {
  company: string;
  year: string;
  tier: 'major' | 'standard';
  slug: string;   // simple-icons slug
  color: string;  // brand hex (no #)
}

export const hallOfFame: HoFEntry[] = [
  // Major tier — featured
  { company: 'Apple', year: '2023', tier: 'major', slug: 'apple', color: 'FFFFFF' },
  { company: 'Google', year: '2023', tier: 'major', slug: 'google', color: '4285F4' },
  { company: 'Microsoft', year: '2023', tier: 'major', slug: 'microsoft', color: '5E5E5E' },

  // Standard tier — alphabetical
  { company: 'Adobe', year: '2023', tier: 'standard', slug: '_adobe', color: 'FF0000' },
  { company: 'Chainlink', year: '2024', tier: 'standard', slug: 'chainlink', color: '375BD2' },
  { company: 'Chia Networks', year: '2024', tier: 'standard', slug: 'chianetwork', color: '5ECE71' },
  { company: 'Dell', year: '2023', tier: 'standard', slug: 'dell', color: '007DB8' },
  { company: 'GitLab', year: '2024', tier: 'standard', slug: 'gitlab', color: 'FC6D26' },
  { company: 'Lenovo', year: '2022', tier: 'standard', slug: 'lenovo', color: 'E2231A' },
  { company: 'Mozilla', year: '2024', tier: 'standard', slug: 'mozilla', color: 'FFFFFF' },
  { company: 'Nokia', year: '2023', tier: 'standard', slug: 'nokia', color: '124191' },
  { company: 'Okta', year: '2024', tier: 'standard', slug: 'okta', color: '007DC1' },
  { company: 'Philips', year: '2022', tier: 'standard', slug: 'philipshue', color: '0B5ED7' },
  { company: 'Pinterest', year: '2024', tier: 'standard', slug: 'pinterest', color: 'BD081C' },
  { company: 'Shopify', year: '2022', tier: 'standard', slug: 'shopify', color: '95BF47' },
  { company: 'Sony', year: '2023', tier: 'standard', slug: 'sony', color: 'FFFFFF' },
  { company: 'Yahoo', year: '2024', tier: 'standard', slug: '_yahoo', color: '6001D2' },
];
