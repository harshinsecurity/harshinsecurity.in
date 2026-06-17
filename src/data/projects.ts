export interface Project {
  name: string;
  description: string;
  github: string;
  tags: string[];
  featured: boolean;
}

export const projects: Project[] = [
  {
    name: 'SentinelSSH',
    description:
      'A fast, lightweight scanner for detecting CVE-2024-6387 (regreSSHion) vulnerability in OpenSSH servers.',
    github: 'https://github.com/harshinsecurity/SentinelSSH',
    tags: ['Python', 'CVE', 'SSH'],
    featured: true,
  },
  {
    name: 'Resolver',
    description:
      'DNS resolution tool built for reconnaissance and security testing workflows.',
    github: 'https://github.com/harshinsecurity/Resolver',
    tags: ['Go', 'DNS', 'Recon'],
    featured: true,
  },
  {
    name: 'One Liner',
    description:
      'Curated collection of one-liner commands for bug bounty hunting and penetration testing.',
    github: 'https://github.com/harshinsecurity/OneLiner',
    tags: ['Bash', 'Bug Bounty'],
    featured: true,
  },
  {
    name: 'MantraMatch',
    description:
      'API key detection and validation tool for identifying exposed secrets in codebases.',
    github: 'https://github.com/harshinsecurity/MantraMatch',
    tags: ['Python', 'API Security'],
    featured: true,
  },
  {
    name: 'xploitfree-scanner',
    description:
      'Web application vulnerability scanner for common security misconfigurations and flaws.',
    github: 'https://github.com/harshinsecurity/xploitfree-scanner',
    tags: ['Python', 'Web Security'],
    featured: false,
  },
];
