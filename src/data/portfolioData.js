export const PORTFOLIO_DATA = {
  profile: {
    name: 'PANDIYAN KN',
    displayName: 'Pandiyan KN',
    initials: 'PKN',
    title: 'Cloud Engineer | Network Engineer | AWS | DevOps',
    location: 'Chennai, Tamil Nadu, India',
    email: 'pandiyank2004@gmail.com',
    phone: '9791446949',
    resumeFile: '/Pandiyan_KN_Resume.pdf',
    resumeDownloadName: 'Pandiyan_KN_Resume.pdf',
    heroGreeting: "HELLO, I'M",
    heroIntro:
      "I'm a Computer Science graduate and Cloud & DevOps Engineer Intern with six months of internship experience and hands-on exposure to AWS cloud infrastructure, automation, Linux, networking, and DevOps tools. I'm passionate about building reliable infrastructure and developing practical technical solutions.",
    careerObjective:
      'Computer Science graduate and Cloud & DevOps Engineer Intern with six months of hands-on experience across an active internship and two infrastructure & networking projects. Seeking an entry-level role in Cloud Engineering, DevOps, or Cloud Support — available to join immediately.',
    languages: ['English', 'Tamil'],
    socialLinks: {
      linkedin: {
        label: 'LinkedIn',
        url: '', // Replace with your LinkedIn profile URL, e.g. 'https://www.linkedin.com/in/your-handle'
        placeholderText: 'https://linkedin.com/in/pandiyan-kn (Editable URL Placeholder)',
        isPlaceholder: true,
      },
      github: {
        label: 'GitHub',
        url: 'https://github.com/pandiyankn',
        placeholderText: 'https://github.com/pandiyankn',
        isPlaceholder: false,
      },
    },
  },

  homeHighlights: [
    {
      id: 'aws',
      title: 'AWS Cloud Infrastructure',
      summary: 'Hands-on setup and configuration across EC2, IAM, S3, VPC, Subnets, and Security Groups.',
      tag: 'EC2 · VPC · IAM · S3',
    },
    {
      id: 'devops',
      title: 'DevOps & CI/CD',
      summary: 'Practical workflow exposure with Git, GitHub, Docker, Kubernetes, Terraform, and Jenkins.',
      tag: 'GIT · DOCKER · JENKINS',
    },
    {
      id: 'linux',
      title: 'Linux & Python',
      summary: 'System administration, SSH, permissions, shell basics, and Python automation with psutil.',
      tag: 'LINUX · PYTHON · BASH',
    },
    {
      id: 'networking',
      title: 'Enterprise Networking',
      summary: 'CCNA fundamentals, IPv4 subnetting, VLANs, Inter-VLAN routing, OSPF, ACLs, DHCP, and NAT.',
      tag: 'CCNA · OSPF · VLAN · ACL',
    },
  ],

  workflowPipeline: [
    {
      step: '01',
      node: 'AWS',
      subtitle: 'Cloud Foundation',
      detail: 'VPC, Subnets, Security Groups, IAM roles & EC2 Linux instances',
    },
    {
      step: '02',
      node: 'Linux',
      subtitle: 'OS & Runtime Layer',
      detail: 'Permissions, SSH access, process & package management',
    },
    {
      step: '03',
      node: 'Automation',
      subtitle: 'Scripting & CI/CD',
      detail: 'Python scripts, Shell basics, Git/GitHub, Docker & Jenkins',
    },
    {
      step: '04',
      node: 'Monitoring',
      subtitle: 'Telemetry & Alerts',
      detail: 'psutil metrics collection, threshold evaluation & structured logs',
    },
  ],

  about: {
    intro:
      'I am Pandiyan KN, a Computer Science Engineering graduate from Tamil Nadu focused on building dependable cloud environments, structured enterprise networks, and clean automation scripts. My approach prioritizes fundamentals first — understanding how packets traverse networks, how Linux manages resources, and how AWS services tie together securely.',
    education: [
      {
        degree: 'B.E. Computer Science Engineering',
        institution: 'National Engineering College, Anna University',
        location: 'Kovilpatti, Tamil Nadu',
        date: 'May 2026',
        score: 'CGPA: 6.34',
        primary: true,
      },
      {
        degree: 'Class XII (HSC)',
        institution: 'Oxford Matriculation Higher Secondary School',
        location: 'Sivaganga, Tamil Nadu',
        date: 'May 2022',
        score: '64.0%',
        primary: false,
      },
      {
        degree: 'Class X (SSLC)',
        institution: 'Oxford Matriculation Higher Secondary School',
        location: 'Sivaganga, Tamil Nadu',
        date: 'May 2020',
        score: '60.0%',
        primary: false,
      },
    ],
    journey:
      'My transition into Cloud and DevOps began alongside my Computer Science degree and accelerated through structured training at Besant Technologies in May 2026. Combining Linux system administration with Python scripting and foundational DevOps tooling (Git, Docker, Jenkins, Terraform, Kubernetes), I focus on turning manual operational tasks into repeatable workflows.',
    networkingFoundation:
      'Strong cloud architecture depends on sound networking. Through CCNA fundamentals and multi-router Cisco Packet Tracer labs, I built practical fluency in IPv4 subnetting, TCP/IP, DNS, DHCP, NAT, VLAN segmentation, trunking, inter-VLAN routing, OSPF, and Access Control Lists — directly strengthening how I configure AWS VPCs and Security Groups.',
    internshipSummary:
      'Currently serving as a Cloud Engineer Intern at BDreamz Global Solution Private Limited in Chennai (July 2026 – Present), where I support AWS resource provisioning (EC2, S3, IAM, VPC), assist with Git/GitHub, Docker, and Jenkins workflows, and apply Linux, CCNA networking, and Python scripting to daily cloud tasks.',
    careerGoals:
      'Seeking an entry-level opportunity as a Cloud Engineer, DevOps Engineer, or Cloud Support Associate where I can contribute immediately to infrastructure reliability, cloud operations, and automation while continuing to grow alongside experienced engineering teams.',
  },

  skillCategories: [
    {
      id: 'aws',
      title: 'AWS Cloud',
      code: 'CLOUD // INFRASTRUCTURE',
      description: 'Core compute, storage, identity, and isolated virtual networking services.',
      skills: ['EC2', 'IAM', 'S3', 'VPC', 'Subnets', 'Security Groups'],
    },
    {
      id: 'devops',
      title: 'DevOps & CI/CD',
      code: 'PIPELINE // AUTOMATION',
      description: 'Version control, containerization, orchestration concepts, and infrastructure workflows.',
      skills: ['Git', 'GitHub', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'CI/CD fundamentals'],
    },
    {
      id: 'linux',
      title: 'Linux & Scripting',
      code: 'SYSTEM // PROGRAMMING',
      description: 'Linux administration essentials paired with Python scripting fundamentals.',
      skills: [
        'File and directory management',
        'Permissions',
        'Process management',
        'Package management',
        'SSH',
        'Shell scripting basics',
        'Python fundamentals (Data types, operators, conditions, loops, functions, collections, OOP, and file handling)',
      ],
    },
    {
      id: 'networking',
      title: 'Networking',
      code: 'CCNA // TOPOLOGY',
      description: 'Routing, switching, addressing, and traffic control across enterprise topologies.',
      skills: [
        'CCNA fundamentals',
        'TCP/IP',
        'IPv4 subnetting',
        'DNS',
        'DHCP',
        'NAT',
        'VLAN',
        'Trunking',
        'Inter-VLAN routing',
        'Static routing',
        'OSPF',
        'ACL',
      ],
    },
    {
      id: 'tools',
      title: 'Tools',
      code: 'WORKBENCH // UTILITIES',
      description: 'Daily operational consoles, network simulation software, and code editors.',
      skills: ['AWS Management Console', 'Cisco Packet Tracer', 'VS Code'],
    },
  ],

  projects: [
    {
      id: 'aws-linux-monitoring',
      title: 'AWS Linux Server Monitoring and Automated Alert System',
      duration: 'July 2026 – August 2026',
      category: 'Cloud & Python Monitoring',
      technologies: ['Python', 'Linux', 'AWS', 'Git', 'GitHub', 'psutil', 'Logging'],
      description:
        'Developed a Python-based server monitoring application to monitor CPU, memory, disk, and network usage, with configurable thresholds and logging.',
      implementedFeatures: [
        'Collected CPU, memory, disk, and network utilization metrics using Python and psutil.',
        'Implemented configurable resource thresholds to identify abnormal server conditions.',
        'Generated HEALTHY / WARNING status messages based on evaluated resource conditions.',
        'Implemented structured logging to maintain monitoring activity and warning records for troubleshooting and analysis.',
        'Used Git and GitHub for source-code management, version control, and project documentation.',
      ],
      plannedFeatures: [
        'Designed for deployment on an AWS Linux EC2 environment with planned AWS CloudWatch monitoring and automated alert integration (architecture target — not yet integrated in the current implementation).',
      ],
      architectureSteps: [
        { label: 'AWS Linux EC2 Environment', status: 'target', note: 'Target Host' },
        { label: 'Python Monitoring Application', status: 'implemented', note: 'Core Script' },
        { label: 'psutil Metrics Collection', status: 'implemented', note: 'CPU / Mem / Disk / Net' },
        { label: 'Threshold Evaluation', status: 'implemented', note: 'Configurable Limits' },
        { label: 'Logging', status: 'implemented', note: 'Activity & Warnings' },
        { label: 'HEALTHY / WARNING Status', status: 'implemented', note: 'Alert Output' },
      ],
      githubPlaceholder: 'GitHub Repository URL Placeholder (Add project repository link)',
      liveDemoNote: 'CLI / server monitoring utility — no public web live demo.',
    },
    {
      id: 'enterprise-network-labs',
      title: 'Enterprise Network Design Labs',
      duration: 'October 2026 – Present',
      category: 'Enterprise Networking Simulation',
      technologies: ['Cisco Packet Tracer', 'VLAN', 'OSPF', 'ACL', 'DHCP', 'NAT'],
      description:
        'Designed and simulated multi-switch, multi-router enterprise network topologies in Cisco Packet Tracer, covering VLAN segmentation, routing, traffic control, and IP address planning.',
      implementedFeatures: [
        'Configured VLANs, trunking, and inter-VLAN routing across multiple switches.',
        'Set up static routing and OSPF dynamic routing between routers.',
        'Applied Access Control Lists (ACLs) to filter and control network traffic.',
        'Planned structured IPv4 addressing and subnetting schemes across departments.',
        'Configured DHCP for dynamic host addressing and NAT for address translation.',
      ],
      plannedFeatures: [],
      architectureSteps: [
        { label: 'PCs', status: 'implemented', note: 'End Hosts' },
        { label: 'Access Switches', status: 'implemented', note: 'Layer 2 Ports' },
        { label: 'VLAN Segmentation', status: 'implemented', note: 'Trunking' },
        { label: 'Inter-VLAN Routing', status: 'implemented', note: 'Gateway Routing' },
        { label: 'Routers', status: 'implemented', note: 'Multi-Router Core' },
        { label: 'Static Routing / OSPF', status: 'implemented', note: 'Path Selection' },
        { label: 'Network Connectivity', status: 'implemented', note: 'Verified via ACL/NAT/DHCP' },
      ],
      githubPlaceholder: 'GitHub Repository URL Placeholder (Add Packet Tracer lab files link)',
      liveDemoNote: 'Simulated locally in Cisco Packet Tracer — no public web live demo.',
    },
  ],

  experience: [
    {
      id: 'bdreamz-intern',
      role: 'Cloud Engineer Intern',
      company: 'BDreamz Global Solution Private Limited',
      location: 'Chennai, Tamil Nadu',
      duration: 'July 2026 – Present',
      type: 'Internship · Practical Cloud & DevOps Exposure',
      responsibilities: [
        'Supported AWS resource setup and configuration, including EC2, S3, IAM, and VPC.',
        'Assisted with DevOps tasks using Git/GitHub, Docker, and Jenkins.',
        'Performed Linux tasks and applied CCNA networking and Python scripting to cloud tasks.',
      ],
      stack: ['AWS EC2', 'S3', 'IAM', 'VPC', 'Git/GitHub', 'Docker', 'Jenkins', 'Linux', 'Python', 'CCNA'],
    },
  ],

  certifications: [
    {
      id: 'besant-cloud',
      title: 'Cloud Computing (AWS, DevOps, Linux, Python, CCNA)',
      provider: 'Besant Technologies',
      completionDate: 'May 2026',
      topics: ['AWS', 'DevOps', 'Linux', 'Python', 'CCNA'],
      note: 'Completed comprehensive training program spanning cloud infrastructure, DevOps fundamentals, Linux administration, Python scripting, and CCNA networking.',
    },
  ],

  learningDomains: [
    {
      name: 'AWS Cloud',
      focus: 'Compute, identity boundaries, storage, and VPC networking',
      details: 'Launching and configuring EC2 instances, managing IAM access, S3 buckets, VPC subnets, and Security Groups.',
    },
    {
      name: 'DevOps Tooling',
      focus: 'Source control, containers, and CI/CD pipelines',
      details: 'Collaborative version control with Git & GitHub, containerization with Docker, and exposure to Jenkins, Terraform, and Kubernetes fundamentals.',
    },
    {
      name: 'Linux Administration',
      focus: 'Server operations and secure remote access',
      details: 'Managing files, permissions, processes, packages, SSH connectivity, and basic shell scripting on Linux environments.',
    },
    {
      name: 'Python Scripting',
      focus: 'Automation and system health monitoring',
      details: 'Applying core Python syntax, functions, OOP, file handling, and libraries like psutil and logging to operational utilities.',
    },
    {
      name: 'CCNA Networking',
      focus: 'Enterprise switching, routing, and traffic control',
      details: 'Designing segmented topologies with IPv4 subnetting, VLANs, trunking, inter-VLAN routing, OSPF, ACLs, DHCP, and NAT.',
    },
  ],
};
