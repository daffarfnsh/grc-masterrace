
const legendData = [
  {
    type: 'p',
    label: 'Policies or Standalone Documents',
    description: 'Formal documents that define the required controls, responsibilities, and rules for the organization.'
  },
  {
    type: 'e',
    label: 'Supporting Evidence',
    description: 'Records, forms, screenshots, and supporting evidence that demonstrate implementation or compliance.'
  },
  {
    type: 'i',
    label: 'Information',
    description: 'Additional information regarding the clause or control that may be asked by the auditor during the audit.'
  },
  {
    type: 'o',
    label: 'Observation',
    description: 'Observation of the current state or implementation of controls, commonly in tools and physical controls.'
  }
];

const clauseData = [
      {
        num: "4", title: "Context of the Organization",
        subs: [
          { num: "4.1", title: "Understanding the organization and its context", deliverables: [
            {label: "ISMS Policy", type: "p"},
            {label: "Company Profile", type: "p"},
            {label: "Internal & External Issues", type: "i"},
          ] },
          { num: "4.2", title: "Understanding the needs and expectations of interested parties", deliverables: [
            {label: "List of Interested Parties", type: "i"},
            {label: "Stakeholder Needs and Expectations", type: "i"}
          ] },
          { num: "<b>4.3</b>", title: "<b>Determining the scope of the ISMS*</b>", deliverables: [
            {label: "ISMS Scope Statement", type: "p"},
            {label: "Scope Statement", type: "i"}
          ] },
          { num: "4.4", title: "Information security management system", deliverables: [] }
        ]
      },
      {
        num: "5", title: "Leadership",
        subs: [
          { num: "5.1", title: "Leadership and commitment", deliverables: [
            {label: "ISMS Commitment Letter (Signed by Director)", type: "p"},
          ] },
          { num: "<b>5.2</b>", title: "<b>Policy*</b>", deliverables: [
            {label: "ISMS Policy", type: "p"},
            {label: "IS Policy", type: "p"},
            {label: "Document Hierarchy/Interconnection", type: "e"},
          ] },
          { num: "<b>5.3</b>", title: "<b>Organizational roles, responsibilities and authorities*</b>", deliverables: [
            {label: "CSIRT Structure", type: "p"},
            {label: "RACI Matrix", type: "p"}
          ] }
        ]
      },
      {
        num: "6", title: "Planning",
        subs: [
          { num: "6.1", title: "Actions to address risks and opportunities", deliverables: [],
            subsubs: [
              { num: "6.1.1", title: "General", deliverables: [
                {label: "Risk Management Policy & Procedure", type: "p"},
              ] },
              { num: "<b>6.1.2</b>", title: "<b>Information security risk assessment*</b>", deliverables: [
                {label: "Risk Register", type: "p"},
                {label: "Risk Assessment Results", type: "i"}
              ] },
              { num: "<b>6.1.3</b>", title: "<b>Information security risk treatment*</b>", deliverables: [
                {label: "Risk Register", type: "p"},
                {label: "Risk Treatment Plan", type: "i"},
                {label: "Statement of Applicability (SoA)", type: "p"}
              ] }
            ]
          },
          { num: "<b>6.2</b>", title: "<b>Information security objectives and planning to achieve them*</b>", deliverables: [
            {label: "Information Security Objectives and/or KPIs", type: "p"}
          ] },
          { num: "<b>6.3</b>", title: "<b>Planning of changes*</b>", deliverables: [
            {label: "Yearly Development Plan", type: "p"},
            {label: "Change Request Form", type: "e"}
          ] }
        ]
      },
      {
        num: "7", title: "Support",
        subs: [
          { num: "7.1", title: "Resources", deliverables: [] },
          { num: "7.2", title: "<b>Competence*</b>", deliverables: [
            {label: "Competence Matrix", type: "p"},
            {label: "Training Records", type: "e"}
          ] },
          { num: "7.3", title: "Awareness", deliverables: [
            {label: "Information Security Awareness Policy", type: "p"},
            {label: "Awareness Training Records", type: "e"}
          ] },
          { num: "7.4", title: "Communication", deliverables: [
            {label: "Communication Plan", type: "p"},
            {label: "Call Tree & Escalation Plan", type: "p"}
          ] },
          { num: "7.5", title: "Documented information*", deliverables: [],
            subsubs: [
              { num: "7.5.1", title: "General", deliverables: [] },
              { num: "<b>7.5.2</b>", title: "<b>Creating and updating</b>", deliverables: [
                {label: "Document Control Policy", type: "p"},
                {label: "Document Templates", type: "p"}
              ] },
              { num: "<b>7.5.3</b>", title: "<b>Control of documented information</b>", deliverables: [
                {label: "Document Version Control Sample", type: "e"},
              ] }
            ]
          }
        ]
      },
      {
        num: "8", title: "Operation",
        subs: [
          { num: "<b>8.1</b>", title: "<b>Operational planning and control*</b>", deliverables: [
            {label: "IT Operational Policy and Procedure", type: "p"}
          ] },
          { num: "<b>8.2</b>", title: "<b>Information security risk assessment*</b>", deliverables: [
            {label: "Risk Register", type: "p"},
            {label: "Risk Assessment Results", type: "i"}
          ] },
          { num: "<b>8.3</b>", title: "<b>Information security risk treatment*</b>", deliverables: [
            {label: "Risk Register", type: "p"},
            {label: "Risk Treatment Plan", type: "i"}
          ] }
        ]
      },
      {
        num: "9", title: "Performance Evaluation",
        subs: [
          { num: "<b>9.1</b>", title: "<b>Monitoring, measurement, analysis, and evaluation*</b>", deliverables: [
            {label: "Information Security Objectives and/or KPIs", type: "p"},
          ] },
          { num: "<b>9.2</b>", title: "<b>Internal Audit*</b>", deliverables: [
            {label: "Internal Audit Policy/Procedure", type: "p"},
            {label: "Internal Audit Report", type: "p"},
            {label: "Audit Program", type: "p"},
            {label: "Audit Plan", type: "p"},
            {label: "Internal Audit Summary Findings", type: "i"}
          ] },
          { num: "<b>9.3</b>", title: "<b>Management review*</b>", deliverables: [
            {label: "Management Review Minutes of Meeting", type: "p"}
          ] }
        ]
      },
      {
        num: "10", title: "Improvement",
        subs: [
          { num: "10.1", title: "Continual improvement", deliverables: [
            {label: "Continual Improvement Policy", type: "p"},
          ] },
          { num: "<b>10.2</b>", title: "<b>Nonconformity and corrective action*</b>", deliverables: [
            {label: "Nonconformity Report", type: "p"},
            {label: "Corrective Action Report", type: "p"}
          ] },
        ]
      }
    ];

const annexData = [
  {
    num: "A.5", title: "Organizational Controls",
    subs: [
      { num: "A.5.1", title: "Policies for information security", deliverables: [
        {label: "IS Policy", type: "p"},
        {label: "Socialization of Policies and Procedures", type: "e"}
      ] },
      { num: "A.5.2", title: "Information security roles and responsibilities", deliverables: [
        {label: "CSIRT Structure", type: "p"}
      ] },
      { num: "A.5.3", title: "Segregation of duties", deliverables: [
        {label: "RACI Matrix", type: "p"}
      ] },
      { num: "A.5.4", title: "Management responsibilities", deliverables: [
        {label: "ISMS Commitment Letter (Signed by Director)", type: "p"},
        {label: "Socialization of Policies and Procedures", type: "e"}
      ] },
      { num: "A.5.5", title: "Contact with authorities", deliverables: [
        {label: "List of Emergency Contacts", type: "p"}
      ] },
      { num: "A.5.6", title: "Contact with special interest groups", deliverables: [
        {label: "List of Affiliated IS Groups", type: "p"}
      ] },
      { num: "A.5.7", title: "Threat intelligence", deliverables: [
        {label: "Threat Intelligence Policy", type: "p"},
        {label: "Threat Intelligence Tools", type: "e"},
        {label: "Threat Patching or Escalation Process", type: "i"}
      ] },
      { num: "A.5.8", title: "Information security in project management", deliverables: [
        {label: "Information Security Risks in Project Planning", type: "e"},
        {label: "BRD (with Information Security Requirements)", type: "e"},
      ] },
      { num: "A.5.9", title: "Inventory of information and other associated assets", deliverables: [
        {label: "Asset Register", type: "e"}
      ] },
      { num: "A.5.10", title: "Acceptable use of information and other associated assets", deliverables: [
        {label: "Acceptable Use Policy", type: "p"},
        {label: "Employee NDA/Contract Sample", type: "e"}
      ] },
      { num: "A.5.11", title: "Return of assets", deliverables: [
        {label: "Return of Assets Policy", type: "p"},
        {label: "Asset Clearance Form Sample", type: "e"}
      ] },
      { num: "A.5.12", title: "Classification of information", deliverables: [
        {label: "Information Classification Policy", type: "p"},
        {label: "Information Classification Scheme", type: "i"}
      ] },
      { num: "A.5.13", title: "Labelling of information", deliverables: [
        {label: "Information Labelling Sample", type: "e"}
      ] },
      { num: "A.5.14", title: "Information transfer", deliverables: [
        {label: "Information Transfer Policy", type: "p"}
      ] },
      { num: "A.5.15", title: "Access control", deliverables: [
        {label: "Access Control Policy", type: "p"},
        {label: "User Access Matrix Sample", type: "e"},
        {label: "Physical Access Matrix Sample", type: "e"}
      ] },
      { num: "A.5.16", title: "Identity management", deliverables: [
        {label: "Identity Management Policy", type: "p"},
        {label: "Identity and Access Management (IAM) Tools", type: "e"},
        {label: "Account Provisioning and Deprovisioning Sample", type: "e"}
      ] },
      { num: "A.5.17", title: "Authentication information", deliverables: [
        {label: "Authentication Information Policy", type: "p"},
        {label: "Password Policy", type: "p"},
        {label: "Password Complexity Requirements", type: "i"},
        {label: "Sample of MFA Implementation", type: "e"}
      ] },
      { num: "A.5.18", title: "Access rights", deliverables: [
        {label: "Access Control Policy", type: "p"},
        {label: "User Access Provisioning and Deprovisioning Sample", type: "e"},
        {label: "Access Request Form Sample", type: "e"}
      ] },
      { num: "A.5.19", title: "Information security in supplier relationships", deliverables: [
        {label: "Supplier Relationship Policy", type: "p"},
        {label: "Procurement Procedure", type: "e"},
        {label: "Supplier NDA Sample", type: "e"},
        {label: "Evidence of Due Diligence", type: "e"}
      ] },
      { num: "A.5.20", title: "Addressing information security within supplier agreements", deliverables: [
        {label: "Information Security Clause in NDAs or Contracts", type: "e"}
      ] },
      { num: "A.5.21", title: "Managing information security in the ICT supply chain", deliverables: [
        {label: "Supplier Relationship Policy", type: "p"},
        {label: "Procurement Procedure", type: "e"},
        {label: "Information Security Clause in NDAs or Contracts", type: "e"},
        {label: "Evidence of Due Diligence", type: "e"}
      ] },
      { num: "A.5.22", title: "Monitoring, review and change management of supplier services", deliverables: [
        {label: "Supplier Performance Review Template", type: "e"},
        {label: "Supplier Evaluation Form Sample", type: "e"}
      ] },
      { num: "A.5.23", title: "Information security for use of cloud services", deliverables: [
        {label: "Cloud Services  Policy", type: "p"},
        {label: "Cloud Provider NDA or Contract Sample", type: "e"},
        {label: "Cloud Service Provider Assessment Checklist", type: "e"}
      ] },
      { num: "A.5.24", title: "Information security incident management planning and preparation", deliverables: [
        {label: "Incident Response Plan", type: "p"},
        {label: "Call Tree & Escalation Plan", type: "p"},
        {label: "Event Classification Scheme", type: "i"},
        {label: "Incident Response Team", type: "i"}
      ] },
      { num: "A.5.25", title: "Assessment and decision on information security events", deliverables: [
        {label: "Event Classification Scheme", type: "i"},
        {label: "Incident Response Team", type: "i"}
      ] },
      { num: "A.5.26", title: "Response to information security incidents", deliverables: [
        {label: "Incident Response Plan", type: "p"},
        {label: "Call Tree & Escalation Plan", type: "p"}
      ] },
      { num: "A.5.27", title: "Learning from information security incidents", deliverables: [
        {label: "Post-Incident Review Report", type: "e"}
      ] },
      { num: "A.5.28", title: "Collection of evidence", deliverables: [
        {label: "Evidence Collection Policy", type: "p"},
        {label: "Evidence Logs (Incident)", type: "e"}
      ] },
      { num: "A.5.29", title: "Information security during disruption", deliverables: [
        {label: "Business Continuity Plan", type: "p"},
        {label: "Business Impact Analysis (BIA)", type: "e"}
      ] },
      { num: "A.5.30", title: "ICT readiness for business continuity", deliverables: [
        {label: "IT Disaster Recovery Plan", type: "p"},
        {label: "Switchover or Failover Simulation", type: "e"},
        {label: "RTO and RPO Values", type: "i"}
      ] },
      { num: "A.5.31", title: "Legal, statutory, regulatory and contractual requirements", deliverables: [
        {label: "List of Applicable Laws and Regulations", type: "p"},
        {label: "Compliance Monitoring and Updating Process", type: "i"}
      ] },
      { num: "A.5.32", title: "Intellectual property rights", deliverables: [
        {label: "Intellectual Property Rights Policy", type: "p"},
        {label: "Intellectual Property Clause in NDAs or Contracts", type: "e"}
      ] },
      { num: "A.5.33", title: "Protection of records", deliverables: [
        {label: "Record Management Policy", type: "p"},
        {label: "Record Disposal Sample", type: "e"},
        {label: "Retention Schedule or Period", type: "i"}
      ] },
      { num: "A.5.34", title: "Privacy and protection of personally identifiable information", deliverables: [
        {label: "Data Protection and Privacy Policy (PDP)", type: "p"}
      ] },
      { num: "A.5.35", title: "Independent review of information security", deliverables: [
        {label: "Internal Audit Report", type: "e"},
        {label: "Penetration Testing Report", type: "e"}
      ] },
      { num: "A.5.36", title: "Compliance with policies, rules and standards for information security", deliverables: [
        {label: "Nonconformity Report and Actions", type: "e"},
      ] },
      { num: "A.5.37", title: "Documented operating procedures", deliverables: [
        {label: "IT Operational Policy and Procedure", type: "p"}
      ] }
    ]
  },
  {
    num: "A.6", title: "People Controls",
    subs: [
      { num: "A.6.1", title: "Screening", deliverables: [
        {label: "Recruitment Policy and Procedures", type: "p"},
        {label: "Reference Check Sample", type: "e"},
        {label: "Screening Process", type: "i"}
      ] },
      { num: "A.6.2", title: "Terms and conditions of employment", deliverables: [
        {label: "IS Clause in Employee Contract", type: "e"},
      ] },
      { num: "A.6.3", title: "Information security awareness, education and training", deliverables: [
        {label: "Information Security Awareness Policy", type: "p"},
        {label: "Awareness Training Records", type: "e"},
        {label: "Training Scores", type: "e"},
        {label: "Socialization of Policies and Procedures", type: "e"}
      ] },
      { num: "A.6.4", title: "Disciplinary process", deliverables: [
        {label: "Documented Noncompliance Clause", type: "p"}
      ] },
      { num: "A.6.5", title: "Responsibilities after termination or change of employment", deliverables: [
        {label: "Termination and Change of Employment Policy", type: "p"},
        {label: "Employee Resignation Form Sample", type: "e"},
        {label: "Asset Clearance Form Sample", type: "e"},
        {label: "Sample of Deprovisioned User", type: "o"}
      ] },
      { num: "A.6.6", title: "Confidentiality or non-disclosure agreements", deliverables: [
        {label: "NDA Templates", type: "e"},
      ] },
      { num: "A.6.7", title: "Remote working", deliverables: [
        {label: "Remote Working Policy", type: "p"},
        {label: "VPN or RDP Implementation", type: "e"}
      ] },
      { num: "A.6.8", title: "Information security event reporting", deliverables: [
        {label: "Event Reporting Form Sample", type: "e"},
        {label: "Incident Response Team", type: "i"},
      ] }
    ]
  },
  {
    num: "A.7", title: "Physical Controls",
    subs: [
      { num: "A.7.1", title: "Physical security perimeters", deliverables: [
        {label: "Building Floor Plan", type: "e"},
        {label: "Defined Security Perimeters", type: "i"}
      ] },
      { num: "A.7.2", title: "Physical entry", deliverables: [
        {label: "Visitor Log Sample", type: "e"},
        {label: "Access Point Mechanism", type: "o"},
        {label: "Reception Area", type: "o"}
      ] },
      { num: "A.7.3", title: "Securing offices, rooms and facilities", deliverables: [
        {label: "Defined Secure Areas", type: "i"},
        {label: "Access Point Mechanism", type: "o"}
      ] },
      { num: "A.7.4", title: "Physical security monitoring", deliverables: [
        {label: "CCTV Implementation", type: "e"},
        {label: "CCTV Retention Period", type: "i"}
      ] },
      { num: "A.7.5", title: "Protecting against physical and environmental threats", deliverables: [
        {label: "Environmental Threat Risk Assessment", type: "e"},
        {label: "Emergency Exits", type: "o"}
      ] },
      { num: "A.7.6", title: "Working in secure areas", deliverables: [
        {label: "Secure Awareness in Secure Areas", type: "p"}
      ] },
      { num: "A.7.7", title: "Clear desk and clear screen", deliverables: [
        {label: "Clear Desk and Clear Screen Policy", type: "p"},
        {label: "Screensaver Timeout Configurations", type: "i"},
        {label: "Clear Desk and Clear Screen Implementation", type: "o"}
      ] },
      { num: "A.7.8", title: "Equipment siting and protection", deliverables: [
        {label: "DC/DRC Controls", type: "o"}
      ] },
      { num: "A.7.9", title: "Security of assets off-premises", deliverables: [
        {label: "BYOD Policy", type: "p"},
        {label: "Off-premise Asset Risk Assessment", type: "e"},
        {label: "Remote Wiping Mechanism", type: "e"}
      ] },
      { num: "A.7.10", title: "Storage media", deliverables: [
        {label: "Media Handling Procedure", type: "p"},
        {label: "Media Acquisition Sample", type: "e"},
        {label: "Media Disposal Sample", type: "e"}
      ] },
      { num: "A.7.11", title: "Supporting utilities", deliverables: [
        {label: "Genset/UPS", type: "o"},
        {label: "DC/DRC Facilities", type: "o"}
      ] },
      { num: "A.7.12", title: "Cabling security", deliverables: [
        {label: "Cable Management Implementation", type: "o"}
      ] },
      { num: "A.7.13", title: "Equipment maintenance", deliverables: [
        {label: "Maintenance Records", type: "e"}
      ] },
      { num: "A.7.14", title: "Secure disposal or re-use of equipment", deliverables: [
        {label: "Asset Disposal Policy", type: "p"},
        {label: "Asset Disposal Records", type: "e"}
      ] }
    ]
  },
  {
    num: "A.8", title: "Technological Controls",
    subs: [
      { num: "A.8.1", title: "User endpoint devices", deliverables: [
        {label: "Endpoint Protection Tools", type: "e"},
        {label: "User Endpoint Register", type: "e"}
      ] },
      { num: "A.8.2", title: "Privileged access rights", deliverables: [
        {label: "Privileged Access Register", type: "e"},
        {label: "PAM Tools", type: "i"},
        {label: "PAM Tools Observation", type: "o"}
      ] },
      { num: "A.8.3", title: "Information access restriction", deliverables: [
        {label: "Access Control Policy", type: "p"},
        {label: "User Access Matrix Sample", type: "e"},
        {label: "Physical Access Matrix Sample", type: "e"}
      ] },
      { num: "A.8.4", title: "Access to source code", deliverables: [
        {label: "Git Repository Access List", type: "e"}
      ] },
      { num: "A.8.5", title: "Secure authentication", deliverables: [
        {label: "Authentication Information Policy", type: "p"},
        {label: "Sample of MFA Implementation", type: "e"},
        {label: "Password Complexity Requirements", type: "i"}
      ] },
      { num: "A.8.6", title: "Capacity management", deliverables: [
        {label: "Monthly Colocation Report", type: "e"},
        {label: "Monthly DC/DRC Report", type: "e"},
        {label: "Cloud Resource Usage Report", type: "e"}
      ] },
      { num: "A.8.7", title: "Protection against malware", deliverables: [
        {label: "Anti-Malware Tools", type: "e"},
        {label: "Anti-Malware Tools Review", type: "e"},
        {label: "Malware Awareness Socialization", type: "e"}
      ] },
      { num: "A.8.8", title: "Management of technical vulnerabilities", deliverables: [
        {label: "Vulnerability Management Policy", type: "p"},
        {label: "Penetration Testing Report", type: "e"}
      ] },
      { num: "A.8.9", title: "Configuration management", deliverables: [
        {label: "Configuration Management Policy", type: "p"},
        {label: "Configuration Templates or Baselines", type: "p"},
        {label: "Configuration Checklist Implementation", type: "e"}
      ] },
      { num: "A.8.10", title: "Information deletion", deliverables: [
        {label: "Data Retention and Deletion Policy", type: "p"},
        {label: "Data Deletion Records", type: "e"}
      ] },
      { num: "A.8.11", title: "Data masking", deliverables: [
        {label: "Data Masking Configuration", type: "e"},
        {label: "Encryption of PII in Database", type: "e"}
      ] },
      { num: "A.8.12", title: "Data leakage prevention", deliverables: [
        {label: "Data Leakage Prevention (DLP) Policy", type: "p"},  
        {label: "DLP Tools", type: "e"},
        {label: "Email Filtering", type: "e"},
        {label: "Removable Media (USB) Restrictions", type: "e"}
      ] },
      { num: "A.8.13", title: "Information backup", deliverables: [
        {label: "Backup Policy", type: "p"},
        {label: "Backup Restoration Tests", type: "e"},
        {label: "Backup Tools, Retention, Storage, etc.", type: "i"},
      ] },
      { num: "A.8.14", title: "Redundancy of information processing facilities", deliverables: [
        {label: "Switchover or Failover Simulation", type: "e"},
        {label: "RTO and RPO Values", type: "i"}
      ] },
      { num: "A.8.15", title: "Logging", deliverables: [
        {label: "Logging Policy", type: "p"},
        {label: "Sample of Log Records", type: "e"}
      ] },
      { num: "A.8.16", title: "Monitoring activities", deliverables: [
        {label: "SIEM/Monitoring Tools", type: "e"},
        {label: "SOC Model (if any)", type: "i"}
      ] },
      { num: "A.8.17", title: "Clock synchronisation", deliverables: [
        {label: "NTP Configuration", type: "e"},
        {label: "Observation of Systems", type: "o"}
      ] },
      { num: "A.8.18", title: "Use of privileged utility programs", deliverables: [
        {label: "Privileged Access Register", type: "e"},
        {label: "PAM Tools", type: "i"},
        {label: "PAM Tools Observation", type: "o"}
      ] },
      { num: "A.8.19", title: "Installation of software on operational systems", deliverables: [
        {label: "Software Whitelist and Blacklist", type: "e"},
        {label: "Software Installation Request Form Sample", type: "e"},
        {label: "Sample of Limited Installation Capabilities", type: "o"}
      ] },
      { num: "A.8.20", title: "Networks security", deliverables: [
        {label: "Networking Controls Implementation", type: "e"},
        {label: "Network Topology Diagram", type: "e"}
      ] },
      { num: "A.8.21", title: "Security of network services", deliverables: [
        {label: "Hardening Standards for Network Devices", type: "p"},
        {label: "Network Device Hardening Sample", type: "e"}
      ] },
      { num: "A.8.22", title: "Segregation of networks", deliverables: [
        {label: "Network Segregation Implementation", type: "e"},
        {label: "Network Topology Diagram", type: "e"}
      ] },
      { num: "A.8.23", title: "Web filtering", deliverables: [
        {label: "Web Filtering Policy", type: "p"},
        {label: "Web Filtering Implementation", type: "e"},
        {label: "Filtered Contents", type: "i"}
      ] },
      { num: "A.8.24", title: "Use of cryptography", deliverables: [
        {label: "Cryptography Policy", type: "p"},
        {label: "Encryption Key Management Procedure", type: "p"},
        {label: "Sample of Encrypted Data", type: "e"}
      ] },
      { num: "A.8.25", title: "Secure development life cycle", deliverables: [
        {label: "SSLDC Policy and Procedures", type: "p"},
        {label: "General SSDLC Process", type: "i"}
      ] },
      { num: "A.8.26", title: "Application security requirements", deliverables: [
        {label: "BRD and/or FSD", type: "e"}
      ] },
      { num: "A.8.27", title: "Secure system architecture and engineering principles", deliverables: [
        {label: "SSDLC Policy and Procedures", type: "p"},
        {label: "Security Engineering Principles Implementation", type: "e"}
      ] },
      { num: "A.8.28", title: "Secure coding", deliverables: [
        {label: "Code Review Records", type: "e"},
        {label: "SAST and DAST Tools", type: "e"}
      ] },
      { num: "A.8.29", title: "Security testing in development and acceptance", deliverables: [
        {label: "SAST and DAST Tools", type: "e"},
        {label: "SIT and/or UAT", type: "e"},
        {label: "Penetration Testing Report", type: "e"}
      ] },
      { num: "A.8.30", title: "Outsourced development", deliverables: [
        {label: "Intellectual Property Rights Clause in NDAs or Contracts", type: "e"},
        {label: "Outsourcing Evaluation Form Sample", type: "e"}
      ] },
      { num: "A.8.31", title: "Separation of development, test and production environments", deliverables: [
        {label: "Environment Access Matrix Sample", type: "e"},
        {label: "Screenshot of Environments", type: "e"},
        {label: "Observation of Environments", type: "o"}
      ] },
      { num: "A.8.32", title: "Change management", deliverables: [
        {label: "RFC", type: "e"},
        {label: "CAB", type: "e"},
        {label: "Change Management Process", type: "i"},
      ] },
      { num: "A.8.33", title: "Test information", deliverables: [
        {label: "Test Data Sample", type: "e"},
        {label: "Use of Dummy Data", type: "e"},
        {label: "Test Environment", type: "o"}
      ] },
      { num: "A.8.34", title: "Protection of information systems during audit testing", deliverables: [
        {label: "NDA or Contract with Independent Testers", type: "e"}
      ] }
    ]
  }
];

const nistCsfGovernData = [
  {
    num: "GV.OC",
    title: "Organizational Context",
    subs: [
      { num: "GV.OC-01", deliverables: [
        {label: "Cybersecurity Strategy or Charter", type: "p"},
        {label: "Organizational Mission and Objectives", type: "i"}
      ] },
      { num: "GV.OC-02", deliverables: [
        {label: "Stakeholder Requirements Review Records", type: "e"},
        {label: "Stakeholder Register", type: "i"}
      ] },
      { num: "GV.OC-03", deliverables: [
        {label: "Compliance Assessment Records", type: "e"},
        {label: "Applicable Legal and Contractual Requirements Register", type: "i"}
      ] },
      { num: "GV.OC-04", deliverables: [
        {label: "Business Impact Analysis", type: "p"},
        {label: "Critical Services and Objectives List", type: "i"}
      ] },
      { num: "GV.OC-05", deliverables: [
        {label: "Dependency Review Records", type: "e"},
        {label: "Key Dependencies and External Services Register", type: "i"}
      ] }
    ]
  },
  {
    num: "GV.RM",
    title: "Risk Management Strategy",
    subs: [
      { num: "GV.RM-01", deliverables: [
        {label: "Cybersecurity Risk Management Objectives", type: "p"},
        {label: "Approved Risk Objectives", type: "e"}
      ] },
      { num: "GV.RM-02", deliverables: [
        {label: "Risk Appetite and Tolerance Statement", type: "p"},
        {label: "Risk Appetite Review Records", type: "e"}
      ] },
      { num: "GV.RM-03", deliverables: [
        {label: "Enterprise Risk Register", type: "e"},
        {label: "Integrated Risk Reporting", type: "i"}
      ] },
      { num: "GV.RM-04", deliverables: [
        {label: "Risk Response Criteria", type: "p"},
        {label: "Risk Treatment Plan", type: "e"}
      ] },
      { num: "GV.RM-05", deliverables: [
        {label: "Risk Communication and Escalation Procedure", type: "p"},
        {label: "Risk Review Meeting Records", type: "e"}
      ] },
      { num: "GV.RM-06", deliverables: [
        {label: "Risk Assessment Methodology", type: "p"},
        {label: "Cybersecurity Risk Register", type: "e"}
      ] },
      { num: "GV.RM-07", deliverables: [
        {label: "Risk and Opportunity Register", type: "e"},
        {label: "Improvement Proposals", type: "i"}
      ] }
    ]
  },
  {
    num: "GV.RR",
    title: "Roles, Responsibilities, and Authorities",
    subs: [
      { num: "GV.RR-01", deliverables: [
        {label: "Cybersecurity Governance Charter", type: "p"},
        {label: "Leadership Review Minutes", type: "e"}
      ] },
      { num: "GV.RR-02", deliverables: [
        {label: "Cybersecurity Roles and Responsibilities Matrix", type: "p"},
        {label: "Role Assignment Records", type: "e"}
      ] },
      { num: "GV.RR-03", deliverables: [
        {label: "Cybersecurity Program Plan and Resourcing", type: "p"},
        {label: "Approved Budget or Resource Records", type: "e"}
      ] },
      { num: "GV.RR-04", deliverables: [
        {label: "Human Resources Security Policy", type: "p"},
        {label: "Screening and Onboarding Records", type: "e"}
      ] }
    ]
  },
  {
    num: "GV.PO",
    title: "Policy",
    subs: [
      { num: "GV.PO-01", deliverables: [
        {label: "Cybersecurity Policy", type: "p"},
        {label: "Policy Approval and Communication Records", type: "e"}
      ] },
      { num: "GV.PO-02", deliverables: [
        {label: "Policy Review Schedule", type: "p"},
        {label: "Policy Review and Update Records", type: "e"}
      ] }
    ]
  },
  {
    num: "GV.OV",
    title: "Oversight",
    subs: [
      { num: "GV.OV-01", deliverables: [
        {label: "Governance Review Minutes", type: "e"},
        {label: "Cybersecurity Program Metrics", type: "i"}
      ] },
      { num: "GV.OV-02", deliverables: [
        {label: "Updated Risk Management Strategy", type: "p"},
        {label: "Risk Strategy Review Records", type: "e"}
      ] },
      { num: "GV.OV-03", deliverables: [
        {label: "Cybersecurity Performance Reports", type: "e"},
        {label: "Corrective and Improvement Actions", type: "i"}
      ] }
    ]
  },
  {
    num: "GV.SC",
    title: "Cybersecurity Supply Chain Risk Management",
    subs: [
      { num: "GV.SC-01", deliverables: [
        {label: "Supplier Cybersecurity Risk Management Policy", type: "p"},
        {label: "Supplier Risk Program Records", type: "e"}
      ] },
      { num: "GV.SC-02", deliverables: [
        {label: "Supplier Security Roles and Responsibilities", type: "p"},
        {label: "Supplier Contact and Escalation List", type: "i"}
      ] },
      { num: "GV.SC-03", deliverables: [
        {label: "Supplier Risk Assessments", type: "e"},
        {label: "Enterprise Risk Register", type: "e"}
      ] },
      { num: "GV.SC-04", deliverables: [
        {label: "Supplier and Service Inventory", type: "e"},
        {label: "Supplier Criticality Assessment", type: "i"}
      ] },
      { num: "GV.SC-05", deliverables: [
        {label: "Supplier Security Requirements", type: "p"},
        {label: "Contracts or Agreements with Security Terms", type: "e"}
      ] },
      { num: "GV.SC-06", deliverables: [
        {label: "Supplier Due Diligence Checklist", type: "p"},
        {label: "Pre-engagement Assessment Records", type: "e"}
      ] },
      { num: "GV.SC-07", deliverables: [
        {label: "Supplier Risk Register", type: "e"},
        {label: "Supplier Assessment and Review Records", type: "e"}
      ] },
      { num: "GV.SC-08", deliverables: [
        {label: "Incident Response Plan for Supplier Coordination", type: "p"},
        {label: "Supplier Incident Exercise Records", type: "e"}
      ] },
      { num: "GV.SC-09", deliverables: [
        {label: "Supplier Monitoring Procedure", type: "p"},
        {label: "Supplier Performance and Security Review Records", type: "e"}
      ] },
      { num: "GV.SC-10", deliverables: [
        {label: "Supplier Offboarding Requirements", type: "p"},
        {label: "Supplier Termination and Access Revocation Records", type: "e"}
      ] }
    ]
  }
];

const nistCsfIdentifyData = [
  {
    num: "ID.AM",
    title: "Asset Management",
    subs: [
      { num: "ID.AM-01", deliverables: [
        {label: "Hardware Asset Inventory", type: "e"},
        {label: "Asset Ownership and Status Records", type: "e"}
      ] },
      { num: "ID.AM-02", deliverables: [
        {label: "Software and System Inventory", type: "e"},
        {label: "Software Ownership and Lifecycle Records", type: "e"}
      ] },
      { num: "ID.AM-03", deliverables: [
        {label: "Network and Data Flow Diagrams", type: "e"},
        {label: "Network Change Records", type: "e"}
      ] },
      { num: "ID.AM-04", deliverables: [
        {label: "Supplier Services Inventory", type: "e"},
        {label: "Supplier Service Agreements", type: "e"}
      ] },
      { num: "ID.AM-05", deliverables: [
        {label: "Asset Classification and Criticality Criteria", type: "p"},
        {label: "Prioritized Asset Inventory", type: "e"}
      ] },
      { num: "ID.AM-07", deliverables: [
        {label: "Data Inventory and Classification", type: "e"},
        {label: "Data Ownership and Handling Requirements", type: "i"}
      ] },
      { num: "ID.AM-08", deliverables: [
        {label: "Asset Lifecycle Management Procedure", type: "p"},
        {label: "Acquisition, Change, and Disposal Records", type: "e"}
      ] }
    ]
  },
  {
    num: "ID.RA",
    title: "Risk Assessment",
    subs: [
      { num: "ID.RA-01", deliverables: [
        {label: "Vulnerability Management Procedure", type: "p"},
        {label: "Vulnerability Assessment and Remediation Records", type: "e"}
      ] },
      { num: "ID.RA-02", deliverables: [
        {label: "Threat Intelligence Review Records", type: "e"},
        {label: "Threat Intelligence Sources and Process", type: "i"}
      ] },
      { num: "ID.RA-03", deliverables: [
        {label: "Threat Assessment", type: "e"},
        {label: "Threat Register", type: "e"}
      ] },
      { num: "ID.RA-04", deliverables: [
        {label: "Risk Assessment Methodology", type: "p"},
        {label: "Threat Impact and Likelihood Assessments", type: "e"}
      ] },
      { num: "ID.RA-05", deliverables: [
        {label: "Risk Prioritization Criteria", type: "p"},
        {label: "Cybersecurity Risk Register", type: "e"}
      ] },
      { num: "ID.RA-06", deliverables: [
        {label: "Risk Treatment Plan", type: "p"},
        {label: "Risk Response Tracking Records", type: "e"}
      ] },
      { num: "ID.RA-07", deliverables: [
        {label: "Change and Exception Management Procedure", type: "p"},
        {label: "Risk Exception and Change Records", type: "e"}
      ] },
      { num: "ID.RA-08", deliverables: [
        {label: "Vulnerability Disclosure and Response Procedure", type: "p"},
        {label: "Vulnerability Intake and Resolution Records", type: "e"}
      ] },
      { num: "ID.RA-09", deliverables: [
        {label: "Supplier and Product Security Assessment Criteria", type: "p"},
        {label: "Acquisition Assessment Records", type: "e"}
      ] },
      { num: "ID.RA-10", deliverables: [
        {label: "Critical Supplier Assessment Criteria", type: "p"},
        {label: "Pre-acquisition Supplier Risk Assessments", type: "e"}
      ] }
    ]
  },
  {
    num: "ID.IM",
    title: "Improvement",
    subs: [
      { num: "ID.IM-01", deliverables: [
        {label: "Assessment and Audit Findings", type: "e"},
        {label: "Improvement Action Register", type: "e"}
      ] },
      { num: "ID.IM-02", deliverables: [
        {label: "Security Test and Exercise Reports", type: "e"},
        {label: "Improvement Action Register", type: "e"}
      ] },
      { num: "ID.IM-03", deliverables: [
        {label: "Operational Review Records", type: "e"},
        {label: "Process Improvement Actions", type: "e"}
      ] },
      { num: "ID.IM-04", deliverables: [
        {label: "Incident Response and Continuity Plans", type: "p"},
        {label: "Plan Review and Exercise Records", type: "e"}
      ] }
    ]
  }
];

const nistCsfProtectData = [
  {
    num: "PR.AA",
    title: "Identity Management, Authentication, and Access Control",
    subs: [
      { num: "PR.AA-01", deliverables: [
        {label: "Identity and Access Management Policy", type: "p"},
        {label: "Account Provisioning and Deprovisioning Records", type: "e"}
      ] },
      { num: "PR.AA-02", deliverables: [
        {label: "Identity Verification Procedure", type: "p"},
        {label: "Identity Proofing Records", type: "e"}
      ] },
      { num: "PR.AA-03", deliverables: [
        {label: "Authentication Policy", type: "p"},
        {label: "Authentication Configuration Evidence", type: "e"},
        {label: "Authentication Controls", type: "o"}
      ] },
      { num: "PR.AA-04", deliverables: [
        {label: "Identity Federation and Assertion Requirements", type: "p"},
        {label: "Identity Assertion Configuration Evidence", type: "e"}
      ] },
      { num: "PR.AA-05", deliverables: [
        {label: "Access Control Policy", type: "p"},
        {label: "Access Review and Approval Records", type: "e"}
      ] },
      { num: "PR.AA-06", deliverables: [
        {label: "Physical Access Control Procedure", type: "p"},
        {label: "Physical Access Logs and Review Records", type: "e"},
        {label: "Physical Access Controls", type: "o"}
      ] }
    ]
  },
  {
    num: "PR.AT",
    title: "Awareness and Training",
    subs: [
      { num: "PR.AT-01", deliverables: [
        {label: "Cybersecurity Awareness Policy", type: "p"},
        {label: "Workforce Awareness and Training Records", type: "e"}
      ] },
      { num: "PR.AT-02", deliverables: [
        {label: "Role-based Security Training Plan", type: "p"},
        {label: "Specialized Training Records", type: "e"}
      ] }
    ]
  },
  {
    num: "PR.DS",
    title: "Data Security",
    subs: [
      { num: "PR.DS-01", deliverables: [
        {label: "Data Classification and Protection Policy", type: "p"},
        {label: "Data-at-rest Protection Configuration Evidence", type: "e"}
      ] },
      { num: "PR.DS-02", deliverables: [
        {label: "Data Protection and Transfer Requirements", type: "p"},
        {label: "Data-in-transit Protection Configuration Evidence", type: "e"}
      ] },
      { num: "PR.DS-10", deliverables: [
        {label: "Sensitive Data Handling Requirements", type: "p"},
        {label: "Data-in-use Protection Evidence", type: "e"}
      ] },
      { num: "PR.DS-11", deliverables: [
        {label: "Backup and Restoration Policy", type: "p"},
        {label: "Backup and Restoration Test Records", type: "e"}
      ] }
    ]
  },
  {
    num: "PR.PS",
    title: "Platform Security",
    subs: [
      { num: "PR.PS-01", deliverables: [
        {label: "Configuration Management Policy", type: "p"},
        {label: "Approved Configuration Baselines", type: "e"}
      ] },
      { num: "PR.PS-02", deliverables: [
        {label: "Software Maintenance and Patching Procedure", type: "p"},
        {label: "Software Update and Removal Records", type: "e"}
      ] },
      { num: "PR.PS-03", deliverables: [
        {label: "Hardware Maintenance Procedure", type: "p"},
        {label: "Hardware Maintenance and Disposal Records", type: "e"}
      ] },
      { num: "PR.PS-04", deliverables: [
        {label: "Logging and Monitoring Policy", type: "p"},
        {label: "System Log Samples and Review Records", type: "e"},
        {label: "Logging and Monitoring Tools", type: "o"}
      ] },
      { num: "PR.PS-05", deliverables: [
        {label: "Software Installation and Execution Policy", type: "p"},
        {label: "Software Allowlist and Monitoring Evidence", type: "e"}
      ] },
      { num: "PR.PS-06", deliverables: [
        {label: "Secure Development Policy", type: "p"},
        {label: "Development Security Review and Test Records", type: "e"}
      ] }
    ]
  },
  {
    num: "PR.IR",
    title: "Technology Infrastructure Resilience",
    subs: [
      { num: "PR.IR-01", deliverables: [
        {label: "Network Security Policy", type: "p"},
        {label: "Network Access and Segmentation Evidence", type: "e"},
        {label: "Network Security Controls", type: "o"}
      ] },
      { num: "PR.IR-02", deliverables: [
        {label: "Environmental Protection Requirements", type: "p"},
        {label: "Facility Protection and Inspection Records", type: "e"},
        {label: "Facility Environmental Controls", type: "o"}
      ] },
      { num: "PR.IR-03", deliverables: [
        {label: "Resilience and Continuity Requirements", type: "p"},
        {label: "Resilience Test and Exercise Records", type: "e"}
      ] },
      { num: "PR.IR-04", deliverables: [
        {label: "Capacity Management Procedure", type: "p"},
        {label: "Capacity Monitoring and Review Records", type: "e"}
      ] }
    ]
  }
];

const nistCsfDetectData = [
  {
    num: "DE.CM",
    title: "Continuous Monitoring",
    subs: [
      { num: "DE.CM-01", deliverables: [
        {label: "Network Monitoring Procedure", type: "p"},
        {label: "Network Monitoring Alerts and Review Records", type: "e"},
        {label: "Network Monitoring Tools", type: "o"}
      ] },
      { num: "DE.CM-02", deliverables: [
        {label: "Physical Security Monitoring Procedure", type: "p"},
        {label: "Facility Monitoring Logs and Review Records", type: "e"},
        {label: "Physical Security Monitoring", type: "o"}
      ] },
      { num: "DE.CM-03", deliverables: [
        {label: "Workforce Activity Monitoring Requirements", type: "p"},
        {label: "Monitoring Alerts and Investigation Records", type: "e"}
      ] },
      { num: "DE.CM-06", deliverables: [
        {label: "Supplier Monitoring Requirements", type: "p"},
        {label: "Supplier Service Review Records", type: "e"}
      ] },
      { num: "DE.CM-09", deliverables: [
        {label: "Endpoint and System Monitoring Procedure", type: "p"},
        {label: "Monitoring Alerts and Review Records", type: "e"},
        {label: "Endpoint Monitoring Tools", type: "o"}
      ] }
    ]
  },
  {
    num: "DE.AE",
    title: "Adverse Event Analysis",
    subs: [
      { num: "DE.AE-02", deliverables: [
        {label: "Event Analysis Procedure", type: "p"},
        {label: "Event Investigation Records", type: "e"}
      ] },
      { num: "DE.AE-03", deliverables: [
        {label: "Event Correlation and Analysis Procedure", type: "p"},
        {label: "Correlated Event Investigation Records", type: "e"}
      ] },
      { num: "DE.AE-04", deliverables: [
        {label: "Incident Impact Assessment Criteria", type: "p"},
        {label: "Incident Scope and Impact Assessments", type: "e"}
      ] },
      { num: "DE.AE-06", deliverables: [
        {label: "Event Escalation and Notification Procedure", type: "p"},
        {label: "Event Notification Records", type: "e"}
      ] },
      { num: "DE.AE-07", deliverables: [
        {label: "Threat Intelligence Analysis Procedure", type: "p"},
        {label: "Threat Context in Event Analysis Records", type: "e"}
      ] },
      { num: "DE.AE-08", deliverables: [
        {label: "Incident Declaration Criteria", type: "p"},
        {label: "Incident Classification and Declaration Records", type: "e"}
      ] }
    ]
  }
];

const nistCsfRespondData = [
  {
    num: "RS.MA",
    title: "Incident Management",
    subs: [
      { num: "RS.MA-01", deliverables: [
        {label: "Incident Response Plan", type: "p"},
        {label: "Coordinated Response Records", type: "e"}
      ] },
      { num: "RS.MA-02", deliverables: [
        {label: "Incident Triage Procedure", type: "p"},
        {label: "Incident Intake and Validation Records", type: "e"}
      ] },
      { num: "RS.MA-03", deliverables: [
        {label: "Incident Classification and Prioritization Criteria", type: "p"},
        {label: "Incident Register", type: "e"}
      ] },
      { num: "RS.MA-04", deliverables: [
        {label: "Incident Escalation Procedure", type: "p"},
        {label: "Incident Escalation Records", type: "e"}
      ] },
      { num: "RS.MA-05", deliverables: [
        {label: "Incident Recovery Activation Criteria", type: "p"},
        {label: "Recovery Activation Decision Records", type: "e"}
      ] }
    ]
  },
  {
    num: "RS.AN",
    title: "Incident Analysis",
    subs: [
      { num: "RS.AN-03", deliverables: [
        {label: "Incident Investigation Procedure", type: "p"},
        {label: "Investigation and Root Cause Reports", type: "e"}
      ] },
      { num: "RS.AN-06", deliverables: [
        {label: "Incident Evidence Handling Procedure", type: "p"},
        {label: "Investigation Activity and Evidence Logs", type: "e"}
      ] },
      { num: "RS.AN-07", deliverables: [
        {label: "Incident Data Collection Procedure", type: "p"},
        {label: "Collected Incident Data and Integrity Records", type: "e"}
      ] },
      { num: "RS.AN-08", deliverables: [
        {label: "Incident Impact Assessment Criteria", type: "p"},
        {label: "Incident Magnitude Assessment Records", type: "e"}
      ] }
    ]
  },
  {
    num: "RS.CO",
    title: "Incident Response Reporting and Communication",
    subs: [
      { num: "RS.CO-02", deliverables: [
        {label: "Incident Notification and Communications Plan", type: "p"},
        {label: "Stakeholder Notification Records", type: "e"}
      ] },
      { num: "RS.CO-03", deliverables: [
        {label: "Incident Information Sharing Procedure", type: "p"},
        {label: "Incident Communications and Sharing Records", type: "e"}
      ] }
    ]
  },
  {
    num: "RS.MI",
    title: "Incident Mitigation",
    subs: [
      { num: "RS.MI-01", deliverables: [
        {label: "Incident Containment Procedure", type: "p"},
        {label: "Containment Action Records", type: "e"}
      ] },
      { num: "RS.MI-02", deliverables: [
        {label: "Incident Eradication Procedure", type: "p"},
        {label: "Eradication and Validation Records", type: "e"}
      ] }
    ]
  }
];

const nistCsfRecoverData = [
  {
    num: "RC.RP",
    title: "Incident Recovery Plan Execution",
    subs: [
      { num: "RC.RP-01", deliverables: [
        {label: "Business and Incident Recovery Plan", type: "p"},
        {label: "Recovery Activation Records", type: "e"}
      ] },
      { num: "RC.RP-02", deliverables: [
        {label: "Recovery Prioritization Criteria", type: "p"},
        {label: "Recovery Action Tracking Records", type: "e"}
      ] },
      { num: "RC.RP-03", deliverables: [
        {label: "Backup Integrity Verification Procedure", type: "p"},
        {label: "Backup Verification Records", type: "e"}
      ] },
      { num: "RC.RP-04", deliverables: [
        {label: "Post-incident Operational Plans", type: "p"},
        {label: "Critical Service Recovery Priorities", type: "i"}
      ] },
      { num: "RC.RP-05", deliverables: [
        {label: "System Restoration and Validation Procedure", type: "p"},
        {label: "Restoration and Service Validation Records", type: "e"}
      ] },
      { num: "RC.RP-06", deliverables: [
        {label: "Recovery Completion Criteria", type: "p"},
        {label: "Recovery Closure and Lessons Learned Records", type: "e"}
      ] }
    ]
  },
  {
    num: "RC.CO",
    title: "Incident Recovery Communication",
    subs: [
      { num: "RC.CO-03", deliverables: [
        {label: "Recovery Communications Plan", type: "p"},
        {label: "Recovery Status Updates", type: "e"}
      ] },
      { num: "RC.CO-04", deliverables: [
        {label: "Approved Public Communications Process", type: "p"},
        {label: "Public Recovery Communications Records", type: "e"}
      ] }
    ]
  }
];

const standardPages = [
  {
    id: "iso27001",
    treeGroups: [
      { label: "Clause", data: clauseData },
      { label: "Annex", data: annexData }
    ]
  },
  {
    id: "nistCsf",
    treeGroups: [
      { label: "Govern", data: nistCsfGovernData },
      { label: "Identify", data: nistCsfIdentifyData},
      { label: "Protect", data: nistCsfProtectData},
      { label: "Detect", data: nistCsfDetectData},
      { label: "Respond", data: nistCsfRespondData},
      { label: "Recover", data: nistCsfRecoverData}
    ]
  }
];

let activeStandardId = standardPages[0].id;