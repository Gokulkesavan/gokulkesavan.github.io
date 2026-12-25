/* =====================================================================
    CONTENT  -  the ONLY file you need to edit for text changes.
    Commit it to GitHub and the site re-renders itself on the next load.

    Rules of thumb
    - Each list ( [ ... ] ) is one section. Copy an existing { ... } block,
      paste it next to the others, change the text. Don't forget the comma.
    - Delete a block to remove it. Empty a list ( [] ) to hide its section.
    - Write **double asterisks** around text to make it bold.
    - Write plain "&"  -  no need for &amp;.
    - Order on the page = order in the list (put newest experience first).
    ===================================================================== */
window.SITE = {

  /* ---- Browser tab title + search-engine description ---- */
  meta: {
    title: "Voice Core Engineer | SIP/IMS & SBCs | Kesavagokul R",
    description: "VoIP and voice-core engineer with 10+ years of experience in SIP/RTP, SBCs, IMS, NSS/OSS functions, TLS signalling, Linux and cloud deployments."
  },

  /* ---- Personal details (reused in header, hero, contact, footer) ---- */
  person: {
    name: "Kesavagokul R",
    photo: "IMG_2013.jpg",                       // remove this line to show initials instead
    location: "Chennai, India",                  // footer
    locationFull: "Chennai, Tamil Nadu, India",  // hero
    email: "info@kesavagokul.com",
    phone: "+91 98941 89150",
    linkedin: "https://www.linkedin.com/in/kesavagokul-r-75803b95/",
    github: "https://github.com/gokulkesavan"
  },

  /* ---- Top of the page ---- */
  hero: {
    eyebrow: "",
    title: "Works @ Lyca Mobile as Lead Voice Core",
    tagline: "Voice Core Engineering · SIP/IMS · SBCs · IP Backbone & Routing",
    summary: "I offer problem-based solutions across VoIP/IMS, SIP signalling, SBCs and IP networks. I can take on leadership responsibilities while collaborating effectively with cross-functional teams to deliver reliable voice services.",
  },

  /* ---- Summary section: one string per paragraph ---- */
  summary: [
    "Telecommunications engineer with **10+ years of VoIP and voice-core experience**, covering SIP/RTP troubleshooting, SBC operations, IMS integration and service assurance across protocol, platform and infrastructure layers. Familiar with the blend of **NSS and OSS functions** across network operations, service assurance and fault management.",
    "Currently working with **Lyca Mobile, an MVNO network spanning across Europe**, leading voice-core and fault-management activities across SBC infrastructure, network integration, service resilience and production change delivery. Experience includes **Linux and cloud environments for deployments**, and **TLS-secured end-to-end signalling between peer nodes**.",
    "Bring a strong practical understanding of **IP backbone networks and routing protocols** alongside SIP, RTP, DNS, IPsec and **TLS for end-to-end signalling security between peer nodes**. Experienced in **Linux and cloud environments for deployments**, with exposure to the blend of **NSS and OSS functions** supporting network operations, service assurance and fault management. Currently exploring **Kubernetes and cloud-native technologies**."
  ],

  /* ---- Skills: one card per group. 'note' is optional. ---- */
  skills: [
    { title: "Protocols",
      items: ["SIP", "RTP/RTCP", "SDP", "SS7", "IMS (P-CSCF, I-CSCF, S-CSCF)", "Diameter (Gx, Cx, Rx, S6a)", "DNS", "IPsec", "TLS"] },
    { title: "Platforms",
      items: ["Oracle SBC", "Oracle Communications Session Monitor (OCSM)", "Perimeta SBC", "ng-voice IMS", "Huawei ENUM", "Huawei MSX3000", "B2BUA Soft Switches"] },
    { title: "Tools",
      items: ["Wireshark", "Empirix", "Perimeta SAZ", "Oracle Session Monitor", "RADCOM", "Nagios", "SIPp", "Kamailio"],
      note: "Deep packet inspection & infrastructure monitoring." }
  ],

  /* ---- Projects ---- */
  projects: {
    lead: "Brownfield deployments driving infrastructure modernization and operational resilience.",
    items: [
      { date: "12 / 2026", title: "STIR/SHAKEN implementation",
        text: "Mitigated Robo/Spam calls for LM France by signing & certifying - in compliance with France's regulatory body - APNF" },
      { date: "02 / 2025", title: "Datacenter Migration - London",
        text: "Performed zero-downtime cutover of production SBCs, softswitch, and L2/L3 devices - maintaining 100% service continuity across voice infrastructure." },
      { date: "01 / 2024", title: "VoLTE Integration",
        text: "Integrated our in-house IMS platform with existing NSA infrastructure for Lyca Mobile - enabling seamless VoLTE service delivery for European countries." },
      { date: "06 / 2022", title: "Media Anchoring Modernization",
        text: "Migrated media relay from TDM to IP networks - eliminating legacy interconnects and reducing operational complexity." }
    ],
    opensource: []
  },

  /* ---- Experience: newest first. Each bullet is one string. ---- */
  experience: [
    { role: "Lead Engineer",
      company: "Lyca Mobile · Chennai, IN",
      period: "03/2023 – Present",
      bullets: [
        "Planned, deployed, and maintained COTS Oracle SBCs 6350 - a highly available IPX border connecting all our inter-connects",
        "Provisioned and maintained IPSec/VPN tunnel for remote endpoints over untrusted network - securing control & media plane",
        "Implemented SIP on TLS and SRTP on DTLS for access networks - providing encryption, integrity, and authentication",
        "Scoping, Authoring & Governing architecture artifacts (HLD/LLD) - driving cross-functional alignment and sign-off.",
        "Technical coordinator and Liaison for Lawful Interception systems by Nexburg for LM Switerland and regulatory body.",
        "Acted as change owner for the controlled changes in the network - allowing smoother rollout and rollback."
      ] },
    { role: "Technical Delivery Professional",
      company: "BT · Bangalore, IN",
      period: "10/2022 – 02/2023",
      bullets: [
        "Part of global RCE team managing international toll-free and GSIP voice services in 24x7 environment.",
        "Resolved customer incidents using NOAS and Meta SBC within strict SLA windows.",
        "Leveraged Empirix, RADCOM, and Nagios for proactive monitoring and incident detection.",
        "Coordinated with L3 and vendor teams - escalating complex technical issues for resolution."
      ] },
    { role: "Voice Config Specialist",
      company: "Liquid Intelligent Technologies · Pune, IN",
      period: "06/2021 – 09/2022",
      bullets: [
        "L2 NOC engineer delivering enterprise and wholesale customer configurations.",
        "Provisioned L2, L3, VoIP, and POI services across Huawei IMS, NGN, and Perimeta SBC platforms.",
        "Managed OneAccess CPE devices for service delivery and enhancement.",
        "Handled critical incidents in 24x7 environment - maintaining high availability."
      ] },
    { role: "L2 Support Engineer",
      company: "Phonology IT Solutions · Bangalore, IN",
      period: "03/2018 – 05/2021",
      bullets: [
        "Provisioned SIP trunking solutions for enterprise, retail, and SMB customers using Telinta softswitch.",
        "Delivered full-stack UCaaS solutions - cloud PBX, IVRs, conferencing, unified messaging, and call analytics."
      ] },
    { role: "Technical Support Engineer",
      company: "Microvillage Communications · Bangalore, IN",
      period: "02/2016 – 02/2018",
      bullets: [
        "Support engineer for IP-PBX, IP phones, and voice gateways across multiple vendors.",
        "Designed call center architectures and integrated customer networks with CRM ecosystems."
      ] }
  ],

  /* ---- Credentials ('issuer' is optional) ---- */
  certifications: [
    { title: "Certified SIP School Associate (SSCA)", issuer: "SIP School", logo: "", certificateUrl: "https://drive.google.com/file/d/183rBuzgRayKwqY33Rzwbof_OH4COQGIh/view", date: "03 / 2022" },
    { title: "Perimeta MCT Theory Exam", issuer: "Perimeta · Metaswitch Networks", logo: "", certificateUrl: "https://drive.google.com/file/d/1gw3Czy2fq1-4Iz3d69S7qNuepfhKoPR4/view", date: "08 / 2021" },
    { title: "Certified UC Specialist", issuer: "Grandstream Networks", logo: "", certificateUrl: "https://drive.google.com/file/d/1DVPdztht-MfCEIwZXGijar8baL31Yzuo/view", date: "02 / 2018" }
  ],

  education: [
    { degree: "Bachelor's in Computer Science",
      school: "K.S. Rangasamy College of Technology",
      period: "08/2011 – 04/2015" }
  ],

  languages: [
    { level: "Native", name: "Tamil" },
    { level: "Proficient", name: "English" },
    { level: "Spoken", name: "Telugu" },
    { level: "Spoken", name: "Kannada" }
  ],

  interests: [
    "Cricket and kabaddi",
    "Professional drone videography",
    "Reading and participating in technical communities across platforms",
    "Exploring Kubernetes and cloud-native technologies",
    "Technology & innovation content",
    "Social awareness volunteering"
  ],

  /* ---- Contact section (email/phone/LinkedIn/GitHub come from 'person') ---- */
  contact: {
    lead: "For professional discussions about voice-core engineering, SIP/IMS, SBCs, IP networking and service-provider troubleshooting. Based in Chennai, India.",
    cta: "Let's connect about voice-core engineering, SIP/IMS and network troubleshooting.",
    extra: []   // optional more cards, e.g. { label: "Blog", value: "example.com", href: "https://example.com" }
  },

  /* ---- Header dropdown (tools/repos). Set items: [] to hide it. ---- */
  dropdown: {
    label: "GitHub",
    source: "github",
    username: "Gokulkesavan",
    items: []
  }
};
