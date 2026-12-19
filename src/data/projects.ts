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
