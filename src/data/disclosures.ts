// CVEs and security advisories credited to Harsh (resume + github.com/harshinsecurity/security-advisories, Dec 2026).
// status: 'published' = public by vendor or CVE; 'pending' = CVE assigned, details not public;
// 'reported' = reported privately, public write-up in Harsh's advisory record, vendor yet to publish.
// The homepage shows this list; the full record (all 14 GHSAs) lives in the repo linked below. Add new ones at the top.
export interface Disclosure {
  id: string;
  product: string;
  issue: string;
  severity?: string;
  year: string;
  status: 'published' | 'pending' | 'reported';
  url?: string;
  ai?: boolean; // finding in an AI agent platform
}

const record = 'https://github.com/harshinsecurity/security-advisories';
const ghsa = (id: string) => `${record}/blob/main/advisories/${id}.md`;

export const advisoryRecord = { url: record, total: 14, aiTotal: 13 };

export const disclosures: Disclosure[] = [
  {
    id: 'CVE-2026-112490',
    product: 'Apple iOS and iPadOS kernel',
    issue: 'An attacker on the local network could crash the device (denial of service). Apple fixed it with improved memory handling. Shared credit with agenticensor.',
    year: '2026',
    status: 'published',
    url: 'https://support.apple.com/en-us/149230',
  },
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
    product: 'Lemma, multiplayer AI agent platform',
    issue: 'An unauthenticated scheduler API gave anyone full control of scheduled jobs and let them inject workflows into other users’ agents.',
    severity: 'Critical, CVSS 10.0',
    year: '2026',
    status: 'published',
    url: ghsa('GHSA-wvc8-rx46-6hv3'),
    ai: true,
  },
  {
    id: 'GHSA-g39r-mq9g-m2rv',
    product: 'Project Muteki, AI agent orchestrator',
    issue: 'Stored SSRF through an unauthenticated model base URL sent the operator’s LLM API key to an attacker’s server.',
    severity: 'High, CVSS 7.9',
    year: '2026',
    status: 'reported',
    url: ghsa('GHSA-g39r-mq9g-m2rv'),
    ai: true,
  },
  {
    id: 'GHSA-2793-frfj-g6qc',
    product: 'Project Muteki, AI agent orchestrator',
    issue: 'An unauthenticated human-in-the-loop endpoint let anyone inject text into every prompt the agents ran.',
    severity: 'High, CVSS 7.9',
    year: '2026',
    status: 'reported',
    url: ghsa('GHSA-2793-frfj-g6qc'),
    ai: true,
  },
  {
    id: 'GHSA-3jvj-xj97-373q',
    product: 'Lemma, multiplayer AI agent platform',
    issue: 'Schedule webhooks checked signatures for only one provider, so forged Slack and Jira events could trigger agents.',
    severity: 'High, CVSS 7.5',
    year: '2026',
    status: 'published',
    url: ghsa('GHSA-3jvj-xj97-373q'),
    ai: true,
  },
  {
    id: 'CVE-2026-36876',
    product: 'Pinterest PINRemoteImage',
    issue: 'Denial of service in Pinterest’s open-source image library.',
    year: '2026',
    status: 'pending',
  },
];
