export interface Project {
  name: string;
  description: string;
  github: string;
  tags: string[];
  featured: boolean;
}

// Languages follow each tool's own README (the old Astro data said Python for the Go tools).
export const projects: Project[] = [
  {
    name: 'RedBot',
    description:
      'Red-teams AI agents with adaptive multi-turn attacks, intercepts the API calls they make, and flags every action that breaks your policy. Maps findings to the OWASP LLM Top 10 and MITRE ATLAS, and fails CI builds with SARIF reports.',
    github: 'https://github.com/harshinsecurity/redbot',
    tags: ['Python', 'AI agents'],
    featured: true,
  },
  {
    name: 'SentinelSSH',
    description:
      'Finds OpenSSH servers vulnerable to regreSSHion (CVE-2024-6387) across large networks, fast enough to sweep whole ranges.',
    github: 'https://github.com/harshinsecurity/sentinelssh',
    tags: ['Go', 'OpenSSH'],
    featured: true,
  },
  {
    name: 'Resolver',
    description: 'Concurrent DNS resolver for recon, with flexible input and output formats.',
    github: 'https://github.com/harshinsecurity/resolver',
    tags: ['Go'],
    featured: true,
  },
  {
    name: 'MantraMatch',
    description: 'Identifies which service an unknown API key belongs to, and checks whether it still works.',
    github: 'https://github.com/harshinsecurity/MantraMatch',
    tags: ['Go'],
    featured: true,
  },
  {
    name: 'One Liner',
    description: 'Recon one-liners from well-known hunters, each explained for newer hunters.',
    github: 'https://github.com/harshinsecurity/one_liner',
    tags: ['Bash'],
    featured: true,
  },
  {
    name: 'xploitfree-scanner',
    description: 'Runs several web scanners together and correlates what they find.',
    github: 'https://github.com/harshinsecurity/xploitfree-scanner',
    tags: ['Python'],
    featured: false,
  },
];
