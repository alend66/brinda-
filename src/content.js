export const GROUPS = {
  'SIEM & SOC': ['Splunk', 'SPL Queries', 'Log Analysis', 'Alert Triage'],
  'Cyber Defence': ['CIA Triad', 'Defense-in-Depth', 'Ethical Hacking', 'Incident Analysis'],
  Networking: ['TCP/IP', 'DNS', 'HTTP / HTTPS', 'Nmap'],
  'Forensics & OS': ['Digital Forensics', 'Chain of Custody', 'Linux', 'Windows'],
  Investigative: ['Criminology', 'Threat Profiling', 'Reporting'],
};

export const SKILLS = Object.entries(GROUPS).flatMap(([g, ws]) =>
  ws.map((w) => ({ w, g }))
);

export const PROJECTS = [
  {
    kicker: '(02) Security Project',
    tag: 'SIEM · Log Analysis',
    title: 'Splunk',
    em: 'Enterprise',
    desc: 'Monitored and analyzed high-volume authentication, firewall, and syslog streams using Splunk Enterprise and custom SPL queries to detect brute-force assaults, anomalous logons, and unauthorized access attempts.',
    stack: ['Splunk Enterprise', 'SPL Queries', 'Syslog Analysis', 'Alert Triage', 'Threat Detection'],
  },
  {
    kicker: '(02) Security Project',
    tag: 'Recon · Enumeration',
    title: 'Nmap',
    em: 'Recon',
    desc: 'Conducted systematic network discovery, TCP SYN stealth scans (-sS), and service version probes (-sV) across lab topologies to map open ports, audit service banners, and identify hardening priorities.',
    stack: ['Nmap', 'NSE Scripting', 'TCP/IP', 'Service Banners', 'Port Auditing'],
  },
  {
    kicker: '(02) Core Synergy',
    tag: 'Criminology · Cyber',
    title: 'Digital',
    em: 'Forensics',
    desc: 'Uniting a B.A. in Criminology & Police Science with RedTeam Hacker Academy ethical hacking training — applying behavioral profiling, chain-of-custody rigor, and incident triage to modern SOC defense.',
    stack: ['Digital Forensics', 'Chain of Custody', 'Criminology', 'Ethical Hacking', 'SOC Defense'],
  },
];

export const STATS = [
  { label: 'Splunk · SPL · Triage', title: 'SIEM', h: 4.6 },
  { label: 'TCP/IP · DNS · Nmap', title: 'Network', h: 4.1 },
  { label: 'Evidence · Custody', title: 'Forensics', h: 4.4 },
  { label: 'CEH · Cyber Defence', title: 'Defence', h: 4.8 },
];

export const JOURNEY = [
  {
    year: 'B.A.',
    role: 'B.A. in Criminology & Police Science',
    place: "St. Thomas' College (Autonomous), Thrissur",
    note: 'Graduated · Criminal Psychology, Crime Investigation, Forensic Methodology & Evidence Preservation',
  },
  {
    year: 'LABS',
    role: 'Splunk SIEM & Nmap Security Operations',
    place: 'Hands-On Defensive & Recon Labs',
    note: 'SPL Threat Detection, Syslog Correlation, TCP SYN Stealth Scans & Service Enumeration',
  },
  {
    year: '2026',
    role: 'Advanced Diploma in Cyber Defence & CEH',
    place: 'RedTeam Hacker Academy, Thrissur',
    note: 'Pursuing · Ethical Hacking, SOC Security Monitoring, Threat Analysis & Digital Forensics',
  },
];

export const CERTS = [
  ['RedTeam Academy', 'Cyber Defence & CEH', 'PURSUING'],
  ["St. Thomas' College", 'B.A. Criminology', 'GRADUATED'],
  ['SIEM Project', 'Splunk Enterprise', 'LOG ANALYSIS'],
  ['Recon Project', 'Nmap Enumeration', 'TCP/IP · NSE'],
  ['Core Discipline', 'Digital Forensics', 'CHAIN OF CUSTODY'],
  ['SOC Focus', 'Incident Analysis', 'THREAT TRIAGE'],
];

export const CONTACT = {
  email: 'brindababu2435@gmail.com',
  phone: '+91 9847602435',
  phoneHref: 'tel:+919847602435',
  linkedin: 'https://linkedin.com/in/brinda-t-b',
  resumePdf: './assets/Brinda_TB_Resume.pdf',
  resumeWeb: './resume.html',
  location: 'Thrissur, Kerala',
};
