// CVEs and security advisories credited to Harsh (from his resume, Dec 2026).
// status 'pending' = assigned, details not public yet. Add new ones at the top.
export interface Disclosure {
  id: string;
  product: string;
  issue: string;
  severity?: string;
  year: string;
  status: 'published' | 'pending';
  url?: string;
}

export const disclosures: Disclosure[] = [
  {
    id: 'CVE-2026-5796',
    product: 'GitLab CE/EE',
    issue: 'Broken access control in the group packages API exposed package metadata from projects with the registry turned off. Affected versions 13.6 to 19.1.',
    year: '2026',
    status: 'published',
    url: 'https://www.cve.org/CVERecord?id=CVE-2026-5796',
  },
  {
    id: 'GHSA-wvc8-rx46-6hv3',
    product: 'Lemma Platform',
    issue: 'An unauthenticated scheduler API let anyone inject workflows into other users’ accounts.',
    severity: 'Critical, CVSS 10.0',
    year: '2026',
    status: 'published',
  },
  {
    id: 'GHSA-3jvj-xj97-373q',
    product: 'Lemma Platform',
    issue: 'Webhook signature verification could be bypassed.',
    severity: 'High, CVSS 7.5',
    year: '2026',
    status: 'published',
  },
  {
    id: 'CVE-2026-36876',
    product: 'Pinterest PINRemoteImage',
    issue: 'Denial of service in Pinterest’s open-source image library.',
    year: '2026',
    status: 'pending',
  },
];
