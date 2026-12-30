import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Terminal, 
  Search, 
  Copy, 
  Check, 
  Star, 
  BookmarkCheck, 
  Share2, 
  BookOpen, 
  ChevronRight, 
  Award, 
  HelpCircle,
  Lightbulb,
  X,
  RefreshCcw
} from 'lucide-react';

interface HackItem {
  id: string;
  topic: string;
  category: 'ports' | 'osi' | 'protocols' | 'troubleshooting' | 'subnet';
  mnemonicTitle: string;
  mnemonic: string;
  explanation: string;
  domain: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  examRelevance: string;
  details: { label: string; value: string; extra?: string }[];
  quiz: {
    question: string;
    options: string[];
    correct: string;
    explanation: string;
  };
}

const CHEAT_SHEETS: HackItem[] = [
  {
    id: 'osi-mnemonic',
    topic: 'OSI Model Layers 1-7',
    category: 'osi',
    mnemonicTitle: 'OSI Mnemonic (Top-Down)',
    mnemonic: '“All People Seem To Need Data Processing”',
    explanation: 'Helps remember the 7 layers of the Open Systems Interconnection model from Application down to Physical.',
    domain: '1.0 Network Architecture',
    difficulty: 'Easy',
    examRelevance: 'Critical for section 1.1. Frequently covered in drag-and-drop boundary scenarios.',
    details: [
      { label: 'Layer 7 - Application (All)', value: 'Data • HTTP, HTTPS, DNS, SMTP, FTP, SSH, SNMP, SIP' },
      { label: 'Layer 6 - Presentation (People)', value: 'Data • SSL, TLS, IPsec, GIF, JPEG, Compression' },
      { label: 'Layer 5 - Session (Seem)', value: 'Data • NetBIOS, PPTP, RPC, Sockets, Session Setup' },
      { label: 'Layer 4 - Transport (To)', value: 'Segments • TCP, UDP, Flow Control, Port addressing' },
      { label: 'Layer 3 - Network (Need)', value: 'Packets • IP, ICMP, IPsec, Routers, Layer 3 Switches, RIP, OSPF' },
      { label: 'Layer 2 - Data Link (Data)', value: 'Frames • MAC, ARP, LLC, VLANs, Switches, Bridge, Frame Relay' },
      { label: 'Layer 1 - Physical (Processing)', value: 'Bits • Cables (Cat6, Fiber), Hub, Repeaters, DSL, RJ-45, PON' },
    ],
    quiz: {
      question: "Which layer is responsible for routing packets across network boundaries?",
      options: ["Layer 4 (Transport)", "Layer 3 (Network)", "Layer 2 (Data Link)", "Layer 5 (Session)"],
      correct: "Layer 3 (Network)",
      explanation: "Layer 3 (Network) handles logical addressing and routing using IP packets."
    }
  },
  {
    id: 'syslog-severity',
    topic: 'Syslog Severity Levels (0-7)',
    category: 'troubleshooting',
    mnemonicTitle: 'Syslog Severity Mnemonic',
    mnemonic: '“Every Awesome Cisco Engineer Will Need Ice Cream Daily”',
    explanation: 'Helps remember the Cisco Syslog severity levels from Emergency (0) down to Debug (7).',
    domain: '5.0 Network Troubleshooting',
    difficulty: 'Medium',
    examRelevance: 'Regularly featured on level definitions and parsing log headers under pressure.',
    details: [
      { label: 'Code 0 - Emergency (Every)', value: 'System is completely unusable / kernel panic / dead state' },
      { label: 'Code 1 - Alert (Awesome)', value: 'Immediate corrective action required across critical paths' },
      { label: 'Code 2 - Critical (Cisco)', value: 'Critical hardware/software conditions (e.g., severe link Down)' },
      { label: 'Code 3 - Error (Engineer)', value: 'Standard error conditions, localized component failure' },
      { label: 'Code 4 - Warning (Will)', value: 'Soon-to-be failure or abnormal state detected' },
      { label: 'Code 5 - Notice (Need)', value: 'Normal but significant system-wide status adjustments' },
      { label: 'Code 6 - Informational (Ice Cream)', value: 'Standard, healthy operating log telemetry feed' },
      { label: 'Code 7 - Debugging (Daily)', value: 'Real-time granular diagnostic traces & CPU execution feed' }
    ],
    quiz: {
      question: "What severity code level is associated with standard Log Events of 'Warning'?",
      options: ["Code 2", "Code 3", "Code 4", "Code 5"],
      correct: "Code 4",
      explanation: "Warning levels are designated under Syslog severity Code 4 ('Will' in the mnemonic)."
    }
  },
  {
    id: 'ports-web',
    topic: 'Web Services & Central Directory',
    category: 'ports',
    mnemonicTitle: 'Security, Directory & Web Ports',
    mnemonic: 'HTTP (80), HTTPS (443), LDAP (389), LDAPS (636)',
    explanation: 'Critical secure/unsecure port pairs on the exam for internet routing and directory authentication.',
    domain: '1.4 Network Ports & Protocols',
    difficulty: 'Easy',
    examRelevance: 'Exam N10-009 expects instant knowledge of secure vs unsecure protocols.',
    details: [
      { label: 'HTTP (Web Server)', value: 'Port 80 • Cleartext, vulnerable to packet sniffing' },
      { label: 'HTTPS (Secure Web)', value: 'Port 443 • Encrypted via TLS/SSL, secure transaction delivery' },
      { label: 'LDAP (Directory queries)', value: 'Port 389 • Active Directory query mechanism, unencrypted' },
      { label: 'LDAPS (Secure Directory)', value: 'Port 636 • LDAP wrapped in TLS, secure directory logins' }
    ],
    quiz: {
      question: "Which port does LDAPS (Secure Lightweight Directory Access Protocol) operate on?",
      options: ["Port 389", "Port 443", "Port 636", "Port 993"],
      correct: "Port 636",
      explanation: "Standard LDAP runs on 389, while LDAPS runs over TLS on port 636."
    }
  },
  {
    id: 'ports-transfer',
    topic: 'File Transfer & Shell Administration',
    category: 'ports',
    mnemonicTitle: 'Administration & Sharing Ports',
    mnemonic: 'FTP (20/21), SSH/SFTP (22), Telnet (23), TFTP (69)',
    explanation: 'Secure vs unsecure file movement and remote hardware host logins.',
    domain: '1.4 Network Ports & Protocols',
    difficulty: 'Medium',
    examRelevance: 'Critical for selecting secure remote administration options.',
    details: [
      { label: 'FTP (Control/Data)', value: 'Control: Port 21 • Data: Port 20 | Fast unencrypted transfers' },
      { label: 'SSH (Secure Shell)', value: 'Port 22 • Secure command shell and terminal forwarding' },
      { label: 'SFTP (Secure FTP)', value: 'Port 22 • SSH-integrated secure binary transfers' },
      { label: 'Telnet (Teletype)', value: 'Port 23 • Cleartext unencrypted remote host access (Insecure!)' },
      { label: 'TFTP (Trivial FTP)', value: 'Port 69 • Minimal UDP transfers, no user authorization needed' }
    ],
    quiz: {
      question: "Which secure protocol shares Port 22 with SSH?",
      options: ["FTPS", "SFTP", "TFTP", "HTTPS"],
      correct: "SFTP",
      explanation: "SFTP runs completely encapsulated as a subsystem of SSH on port 22."
    }
  },
  {
    id: 'ports-management',
    topic: 'IP Allocation, Sync & Monitoring',
    category: 'ports',
    mnemonicTitle: 'Core Network Ops Services',
    mnemonic: 'DHCP (67/68), DNS (53), NTP (123), SNMP (161/162)',
    explanation: 'The automatic services that build network addressing, synchronicity, and telemetry.',
    domain: '1.4 Network Ports & Protocols',
    difficulty: 'Medium',
    examRelevance: 'Highly relevant for port listing queries and device debugging settings.',
    details: [
      { label: 'DHCP (IP Address Allocation)', value: 'Port 67 (Server UDP) & Port 68 (Client UDP)' },
      { label: 'DNS (Domain Name Service)', value: 'Port 53 • Hostname-to-IP directory services' },
      { label: 'NTP (Network Time Protocol)', value: 'Port 123 • Heavy UDP service coordinating node clocks' },
      { label: 'SNMP (Simple Network Mgmt)', value: 'Port 161 (Manager queries) & Port 162 (Agent trap alarms)' }
    ],
    quiz: {
      question: "What core ports does DHCP use for client and server handshakes?",
      options: ["Ports 67 and 68", "Ports 161 and 162", "Ports 20 and 21", "Ports 137 and 138"],
      correct: "Ports 67 and 68",
      explanation: "DHCP server listens on port 67, and the client receives on port 68."
    }
  },
  {
    id: 'subnet-cidr',
    topic: 'CIDR Subnet Host Counting Table',
    category: 'subnet',
    mnemonicTitle: 'Subnet CIDR Prefix Host Math',
    mnemonic: 'Formula: 2^H - 2 | Prefixes /24 to /30',
    explanation: 'Quick mental maps of IPv4 subnets under /24 through /30 boundary layouts.',
    domain: '1.4 Network Addressing Subnets',
    difficulty: 'Hard',
    examRelevance: 'Solving subnet host budgeting requirements instantly under 60 seconds.',
    details: [
      { label: '/24 Prefix', value: '255.255.255.0 • 256 absolute IPs • 254 useable hosts' },
      { label: '/25 Prefix', value: '255.255.255.128 • 128 absolute IPs • 126 useable hosts' },
      { label: '/26 Prefix', value: '255.255.255.192 • 64 absolute IPs • 62 useable hosts' },
      { label: '/27 Prefix', value: '255.255.255.224 • 32 absolute IPs • 30 useable hosts' },
      { label: '/28 Prefix', value: '255.255.255.240 • 16 absolute IPs • 14 useable hosts' },
      { label: '/29 Prefix', value: '255.255.255.248 • 8 absolute IPs • 6 useable hosts' },
      { label: '/30 Prefix', value: '255.255.255.252 • 4 absolute IPs • 2 useable hosts (Point-to-Point)' }
    ],
    quiz: {
      question: "How many useable hosts are available in a /28 subnet prefix network?",
      options: ["30", "14", "6", "2"],
      correct: "14",
      explanation: "A /28 subnet leaves 4 host bits (32 - 28 = 4). 2^4 - 2 = 16 - 2 = 14 available hosts."
    }
  },
  {
    id: 'ieee-standards',
    topic: 'IEEE LAN/WAN Standards (802)',
    category: 'protocols',
    mnemonicTitle: 'IEEE 802.1, 802.3, 802.11 Standards Suite',
    mnemonic: '802.1 (Bridges/VLAN), 802.3 (Ethernet), 802.11 (Wireless)',
    explanation: 'Underlying hardware level specifications standardized by the IEEE.',
    domain: '1.3 Cables & Network Topologies',
    difficulty: 'Medium',
    examRelevance: 'Commonly queried in protocol capabilities and hardware choice constraints.',
    details: [
      { label: 'IEEE 802.1', value: 'Bridging, Spanning Tree (STP, 802.1D) & Virtual Local Networking (802.1Q)' },
      { label: 'IEEE 802.3', value: 'Carrier copper and fiber Ethernet standardizations with Collision controls' },
      { label: 'IEEE 802.11', value: 'Wireless Local Area Network standard (802.11ac, 802.11ax, 802.11be suites)' }
    ],
    quiz: {
      question: "Which IEEE 802 specification sets standards for Virtual Local Area Networks (VLAN trunks)?",
      options: ["802.1Q", "802.3", "802.11", "802.15"],
      correct: "802.1Q",
      explanation: "IEEE 802.1Q defines frame VLAN tagging for routing multiple broadcast domains on one switch trunk."
    }
  },
  {
    id: 'ports-sharing',
    topic: 'Voice, File Sharing & SQL Services',
    category: 'ports',
    mnemonicTitle: 'Advanced Application Ports',
    mnemonic: 'SMB (445), SQL Server (1433), SIP (5060/5061), RDP (3389)',
    explanation: 'Application-level services handling directory storage shares, VoIP sessions, and databases.',
    domain: '1.4 Network Ports & Protocols',
    difficulty: 'Medium',
    examRelevance: 'Often tested under firewall configurations and access control authorization rules.',
    details: [
      { label: 'SMB (File Shares)', value: 'Port 445 • Server Message Block over TCP/IP for file/print access' },
      { label: 'SQL Server', value: 'Port 1433 • Database connection pipelines for client logins' },
      { label: 'SIP (VoIP)', value: 'Ports 5060 (UDP/TCP clear) & 5061 (TLS) • Voice session setup' },
      { label: 'RDP (Remote Desktop)', value: 'Port 3389 • Graphic terminal connection service' }
    ],
    quiz: {
      question: "Which port does Microsoft Server Message Block (SMB) operate on for direct TCP session sharing?",
      options: ["Port 389", "Port 443", "Port 445", "Port 1433"],
      correct: "Port 445",
      explanation: "Modern directory SMB runs straight over port 445 (historically NetBIOS ran on ports 137-139)."
    }
  }
];

interface CheatSheetReferenceProps {
  onClose?: () => void;
}

export default function CheatSheetReference({ onClose }: CheatSheetReferenceProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState<'all' | 'ports' | 'osi' | 'protocols' | 'troubleshooting' | 'subnet' | 'favorites' | 'mastered'>('all');
  const [studyMode, setStudyMode] = useState<'list' | 'single'>('list');
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [favorites, setFavorites] = useState<string[]>([]);
  const [mastered, setMastered] = useState<string[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [quizState, setQuizState] = useState<Record<string, { selected: string | null; answered: boolean; correct: boolean | null }>>({});
  const [currentSingleIndex, setCurrentSingleIndex] = useState(0);

  // Load preferences from localStorage on mount
  useEffect(() => {
    try {
      const savedFavorites = localStorage.getItem('n10_009_cheat_favorites');
      const savedMastered = localStorage.getItem('n10_009_cheat_mastered');
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
      if (savedMastered) setMastered(JSON.parse(savedMastered));
    } catch (e) {
      console.error(e);
    }
  }, []);

  const saveFavorites = (newFavs: string[]) => {
    setFavorites(newFavs);
    localStorage.setItem('n10_009_cheat_favorites', JSON.stringify(newFavs));
  };

  const saveMastered = (newMastered: string[]) => {
    setMastered(newMastered);
    localStorage.setItem('n10_009_cheat_mastered', JSON.stringify(newMastered));
  };

  const toggleFavorite = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = favorites.includes(id) 
      ? favorites.filter(f => f !== id) 
      : [...favorites, id];
    saveFavorites(next);
  };

  const toggleMastered = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const next = mastered.includes(id) 
      ? mastered.filter(m => m !== id) 
      : [...mastered, id];
    saveMastered(next);
  };

  const copyMnemonic = (item: HackItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const textToCopy = `${item.mnemonicTitle}:\n${item.mnemonic}\n\nExplanation: ${item.explanation}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const shareMnemonic = (item: HackItem, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const shareText = `CompTIA N10-009 revision hack:\n*${item.topic}*\nMnemonic: ${item.mnemonic}\nDetails:\n${item.details.map(d => `- ${d.label}: ${d.value}`).join('\n')}`;
    navigator.clipboard.writeText(shareText).then(() => {
      alert("Study summary copied as clean Markdown list! Ready to paste in notes.");
    });
  };

  const toggleExpand = (id: string) => {
    setExpandedCards(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleQuizAnswer = (itemId: string, option: string, correctOption: string) => {
    const isCorrect = option === correctOption;
    setQuizState(prev => ({
      ...prev,
      [itemId]: {
        selected: option,
        answered: true,
        correct: isCorrect
      }
    }));
    
    if (isCorrect && !mastered.includes(itemId)) {
      // Auto recommend mastering if answered right on first try
      // but let user toggle manually
    }
  };

  const resetQuiz = (itemId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setQuizState(prev => {
      const copy = { ...prev };
      delete copy[itemId];
      return copy;
    });
  };

  // Filtering hack items based on search + selected tab
  const filteredHacks = useMemo(() => {
    return CHEAT_SHEETS.filter(item => {
      // 1. Tab check
      if (activeTab === 'favorites') {
        if (!favorites.includes(item.id)) return false;
      } else if (activeTab === 'mastered') {
        if (!mastered.includes(item.id)) return false;
      } else if (activeTab !== 'all') {
        if (item.category !== activeTab) return false;
      }

      // 2. Search check
      if (!searchTerm.trim()) return true;
      const term = searchTerm.toLowerCase();
      return (
        item.topic.toLowerCase().includes(term) ||
        item.mnemonic.toLowerCase().includes(term) ||
        item.explanation.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.domain.toLowerCase().includes(term) ||
        item.details.some(d => d.label.toLowerCase().includes(term) || d.value.toLowerCase().includes(term))
      );
    });
  }, [searchTerm, activeTab, favorites, mastered]);

  // Handle single card mode indices
  const currentSingleItem = filteredHacks[currentSingleIndex] || null;

  const handlePrevSingle = () => {
    setCurrentSingleIndex(prev => (prev > 0 ? prev - 1 : filteredHacks.length - 1));
  };

  const handleNextSingle = () => {
    setCurrentSingleIndex(prev => (prev < filteredHacks.length - 1 ? prev + 1 : 0));
  };

  // Clean indices whenever filtered list changes
  useEffect(() => {
    setCurrentSingleIndex(0);
  }, [activeTab, searchTerm]);

  return (
    <div className="flex flex-col h-full bg-[#020617] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative text-[#F8FAFC]">
      {/* Top Header */}
      <div className="shrink-0 p-4 border-b border-slate-800 bg-[#070b19] flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20">
            <Terminal size={18} className="text-blue-400" />
          </div>
          <div>
            <h2 className="text-base font-black uppercase tracking-tight text-white flex items-center gap-1.5">
              Exam Cram Hacks <span className="text-[10px] bg-emerald-500/10 text-emerald-400 font-bold px-2 py-0.5 rounded border border-emerald-500/10">N10-009 Active</span>
            </h2>
            <p className="text-[10px] text-slate-400 font-medium">Study cards optimized for high-density rapid recall</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          {/* Study Mode Toggles */}
          <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg p-0.5 text-xs">
            <button
              onClick={() => setStudyMode('list')}
              className={`px-2.5 py-1 rounded font-bold transition-all ${studyMode === 'list' ? 'bg-[#0F172A] text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
            >
              List Stack
            </button>
            <button
              onClick={() => setStudyMode('single')}
              className={`px-2.5 py-1 rounded font-bold transition-all ${studyMode === 'single' ? 'bg-[#0F172A] text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}
              title="Anki-style single card review"
            >
              Anki Mode ({filteredHacks.length})
            </button>
          </div>

          {onClose && (
            <button 
              onClick={onClose}
              className="p-1.5 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors active:scale-95"
              aria-label="Close reference board"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Sticky Quick Search & Filters */}
      <div className="shrink-0 p-3 bg-[#020617] space-y-2 border-b border-slate-900/60 shadow-lg relative z-10 shadow-slate-950/40">
        <div className="relative">
          <Search size={16} className="absolute left-3.5 top-3 text-slate-400 pointer-events-none" />
          <input 
            type="text"
            placeholder="Search port, network protocol, syslog severity, mnemonic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-[#0F172A] text-white placeholder-slate-400 text-sm pl-10 pr-8 py-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-mono"
          />
          {searchTerm && (
            <button 
              onClick={() => setSearchTerm('')}
              className="absolute right-3 top-2.5 text-slate-400 hover:text-white"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Categories Tab Bar */}
        <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 gap-1 overflow-x-auto scrollbar-none snap-x select-none">
          {(
            [
              { id: 'all', label: 'All Hacks' },
              { id: 'ports', label: '1.4 Ports' },
              { id: 'osi', label: 'OSI Model' },
              { id: 'protocols', label: 'IEEE Standards' },
              { id: 'subnet', label: 'CIDR & Syslog' },
              { id: 'favorites', label: '⭐ Saved' },
              { id: 'mastered', label: '✅ Mastered' }
            ] as const
          ).map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`snap-start py-1.5 px-3 text-center text-xs font-bold rounded-lg transition-all whitespace-nowrap ${isActive ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white hover:bg-slate-850'}`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-[#020617] p-4 space-y-4 custom-scrollbar">
        {filteredHacks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-12 h-12 rounded-full bg-slate-900 flex items-center justify-center text-slate-600 border border-slate-800 mb-3">
              <BookOpen size={20} />
            </div>
            <p className="text-slate-300 font-extrabold text-sm">No exam hacks match your criteria</p>
            <p className="text-xs text-slate-500 mt-1">Try resetting filter tabs or checking word typing.</p>
            {(activeTab !== 'all' || searchTerm) && (
              <button
                onClick={() => { setSearchTerm(''); setActiveTab('all'); }}
                className="mt-4 px-3.5 py-1.5 text-xs bg-blue-600 rounded-lg font-bold text-white hover:bg-blue-500 transition-colors"
              >
                Reset All Filters
              </button>
            )}
          </div>
        ) : studyMode === 'single' ? (
          /* Option B: Flashcard Study Mode */
          <div className="h-full flex flex-col justify-between max-w-2xl mx-auto py-1 space-y-4">
            <div className="text-center text-xs text-slate-400 font-mono mt-1 select-none">
              CARD {currentSingleIndex + 1} OF {filteredHacks.length} IN STUDY DECK
            </div>
            
            {currentSingleItem && (
              <div 
                className="flex-1"
                key={currentSingleItem.id}
              >
                <HackCard 
                  item={currentSingleItem}
                  isInitiallyExpanded={true}
                  isFavorite={favorites.includes(currentSingleItem.id)}
                  isMastered={mastered.includes(currentSingleItem.id)}
                  copiedId={copiedId}
                  quizState={quizState[currentSingleItem.id]}
                  onToggleFavorite={(id, e) => toggleFavorite(id, e)}
                  onToggleMastered={(id, e) => toggleMastered(id, e)}
                  onCopy={(item, e) => copyMnemonic(item, e)}
                  onShare={(item, e) => shareMnemonic(item, e)}
                  onQuizAnswer={(id, opt, corr) => handleQuizAnswer(id, opt, corr)}
                  onResetQuiz={(id, e) => resetQuiz(id, e)}
                />
              </div>
            )}

            {/* Quick Slider Page Navigation */}
            <div className="flex items-center justify-between gap-4 pt-2 shrink-0">
              <button
                onClick={handlePrevSingle}
                className="flex-1 py-3 px-4 bg-slate-900 border border-slate-800 rounded-xl font-bold text-sm hover:bg-slate-850 hover:text-white transition-all text-slate-300 text-center active:scale-95"
              >
                ← Previous Hack
              </button>
              
              <button
                onClick={handleNextSingle}
                className="flex-1 py-3 px-4 bg-blue-600 rounded-xl font-bold text-sm hover:bg-blue-500 transition-all text-white text-center active:scale-95 shadow-md shadow-blue-505/10"
              >
                Next Hack →
              </button>
            </div>
          </div>
        ) : (
          /* Option A: Preferred Scrollable Vertical Card Stack */
          <div className="max-w-3xl mx-auto space-y-4">
            {filteredHacks.map(item => (
              <HackCard 
                key={item.id}
                item={item}
                isInitiallyExpanded={expandedCards[item.id] || false}
                isFavorite={favorites.includes(item.id)}
                isMastered={mastered.includes(item.id)}
                copiedId={copiedId}
                quizState={quizState[item.id]}
                onToggleFavorite={(id, e) => toggleFavorite(id, e)}
                onToggleMastered={(id, e) => toggleMastered(id, e)}
                onCopy={(item, e) => copyMnemonic(item, e)}
                onShare={(item, e) => shareMnemonic(item, e)}
                onToggleExpand={(id) => toggleExpand(id)}
                onQuizAnswer={(id, opt, corr) => handleQuizAnswer(id, opt, corr)}
                onResetQuiz={(id, e) => resetQuiz(id, e)}
              />
            ))}
          </div>
        )}
      </div>

      {/* High Intensity Bottom Cram Stats Bar */}
      <div className="shrink-0 p-3 bg-[#070b19] border-t border-slate-800/80 text-xs text-slate-400 font-mono">
        <div className="max-w-3xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <Award size={14} className="text-yellow-400" />
            <span>Mastery Progress:</span>
            <strong className="text-white bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">
              {mastered.length} / {CHEAT_SHEETS.length} Hacks ({Math.round((mastered.length / CHEAT_SHEETS.length) * 100)}%)
            </strong>
          </div>
          <p className="text-[10px] text-slate-500 hidden sm:inline-block">Click cards to reveal port summaries, IEEE values & custom micro-quizzes.</p>
        </div>
      </div>
    </div>
  );
}

// Inner Component: Isolated Hack Card to prevent layout thrashing and preserve Clean States
interface HackCardProps {
  key?: string;
  item: HackItem;
  isInitiallyExpanded: boolean;
  isFavorite: boolean;
  isMastered: boolean;
  copiedId: string | null;
  quizState?: { selected: string | null; answered: boolean; correct: boolean | null };
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  onToggleMastered: (id: string, e: React.MouseEvent) => void;
  onCopy: (item: HackItem, e: React.MouseEvent) => void;
  onShare: (item: HackItem, e: React.MouseEvent) => void;
  onToggleExpand?: (id: string) => void;
  onQuizAnswer: (id: string, option: string, correct: string) => void;
  onResetQuiz: (id: string, e: React.MouseEvent) => void;
}

function HackCard({
  item,
  isInitiallyExpanded,
  isFavorite,
  isMastered,
  copiedId,
  quizState,
  onToggleFavorite,
  onToggleMastered,
  onCopy,
  onShare,
  onToggleExpand,
  onQuizAnswer,
  onResetQuiz
}: HackCardProps) {
  const [localExpanded, setLocalExpanded] = useState(isInitiallyExpanded);
  
  useEffect(() => {
    setLocalExpanded(isInitiallyExpanded);
  }, [isInitiallyExpanded]);

  const handleCardClick = () => {
    if (onToggleExpand) {
      onToggleExpand(item.id);
    } else {
      setLocalExpanded(!localExpanded);
    }
  };

  const difficultyColors = {
    Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    Medium: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
    Hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20'
  };

  return (
    <div 
      className={`bg-[#0F172A] border transition-all ${isMastered ? 'border-emerald-500/40 shadow-emerald-500/5' : 'border-slate-800 hover:border-slate-700 shadow-md'} rounded-2xl overflow-hidden cursor-pointer flex flex-col group select-none`}
      onClick={handleCardClick}
    >
      {/* CARD HEADER */}
      <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#131d35] select-none border-b border-slate-800/50">
        <div className="min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[10px] uppercase font-mono tracking-widest text-slate-400 bg-slate-900 border border-slate-800/80 px-2 py-0.5 rounded-md">
              {item.domain}
            </span>
            <span className={`text-[10px] uppercase font-bold border px-1.5 py-0.5 rounded ${difficultyColors[item.difficulty]}`}>
              {item.difficulty}
            </span>
            {isMastered && (
              <span className="text-[10px] bg-emerald-500/15 text-emerald-400 font-extrabold border border-emerald-500/30 px-2 py-0.5 rounded-full flex items-center gap-1">
                <BookmarkCheck size={10} /> Active Master
              </span>
            )}
          </div>
          <h3 className="text-base sm:text-lg font-black text-white mt-1 group-hover:text-blue-400 transition-colors">
            {item.topic}
          </h3>
        </div>

        {/* Action Controls in Header (no-stretch, high-density targets) */}
        <div className="flex items-center gap-1.5 shrink-0 sm:self-center" onClick={(e) => e.stopPropagation()}>
          {/* Favorite star */}
          <button
            onClick={(e) => onToggleFavorite(item.id, e)}
            className={`p-2 rounded-xl border ${isFavorite ? 'bg-yellow-550/10 text-yellow-400 border-yellow-500/30 hover:bg-yellow-500/20' : 'bg-[#020617] text-slate-500 border-slate-800 hover:text-slate-300 hover:bg-slate-905'} transition-colors active:scale-90`}
            title={isFavorite ? 'Remove bookmark' : 'Bookmark for later review'}
          >
            <Star size={16} fill={isFavorite ? '#facc15' : 'none'} />
          </button>

          {/* Master check mark */}
          <button
            onClick={(e) => onToggleMastered(item.id, e)}
            className={`p-2 rounded-xl border ${isMastered ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-[#020617] text-slate-500 border-slate-800 hover:text-slate-300 hover:bg-slate-905'} transition-colors active:scale-95`}
            title={isMastered ? 'Mark unmastered' : 'Mark as standard mastered'}
          >
            <Check size={16} className={isMastered ? 'stroke-[2.5px]' : ''} />
          </button>

          {/* Copy Mnemonic */}
          <button
            onClick={(e) => onCopy(item, e)}
            className={`p-2 rounded-xl border transition-all ${copiedId === item.id ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40 animate-none' : 'bg-[#020617] text-slate-500 border-slate-800 hover:text-slate-300'} relative active:scale-95`}
            title="Copy mnemonic to clipboard"
          >
            {copiedId === item.id ? <Check size={16} /> : <Copy size={16} />}
            {copiedId === item.id && (
              <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-emerald-500 text-slate-950 font-black text-[9px] uppercase px-1.5 py-0.5 rounded tracking-wide pointer-events-none shadow-md">
                Copied
              </span>
            )}
          </button>

          {/* Markdown detail generator */}
          <button
            onClick={(e) => onShare(item, e)}
            className="p-2 bg-[#020617] border border-slate-800 text-slate-500 hover:text-slate-300 hover:bg-slate-905 rounded-xl transition-colors active:scale-95"
            title="Copy high-density Markdown Study note"
          >
            <Share2 size={16} />
          </button>
        </div>
      </div>

      {/* CARD BODY */}
      <div className="p-4 sm:p-5 space-y-4">
        {/* Prominent high contrast MNEMONIC as requested */}
        <div className="bg-[#020617] border border-slate-800/80 p-4 rounded-xl relative overflow-hidden">
          <div className="absolute right-3 top-3 text-[9px] uppercase font-mono tracking-widest text-slate-600 flex items-center gap-1 select-none">
            <Lightbulb size={12} className="text-yellow-400/70" /> Key revision drill
          </div>
          <span className="text-xs text-slate-500 font-mono select-none block uppercase font-bold mb-1 tracking-wider">
            {item.mnemonicTitle}
          </span>
          <p className="text-lg sm:text-xl md:text-2xl font-black text-white leading-tight font-sans tracking-tight text-blue-400 uppercase">
            {item.mnemonic}
          </p>
        </div>

        {/* Short explanation */}
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-sans">
          {item.explanation}
        </p>

        {/* Collapsed/Expanded detail section */}
        <AnimatePresence initial={false}>
          {localExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
              onClick={(e) => e.stopPropagation()} /* prevent collapsing when clicking detail rows */
            >
              <div className="pt-2 border-t border-slate-800 mt-4 space-y-4">
                
                {/* Visual expansion data rows */}
                <div>
                  <h4 className="text-[11px] uppercase font-mono text-slate-400 mb-2 font-bold tracking-widest flex items-center gap-1 select-none">
                    <Terminal size={12} className="text-blue-500" /> Granular breakdown & mappings
                  </h4>
                  <div className="bg-[#020617] border border-slate-900 rounded-xl divide-y divide-slate-850/60 overflow-hidden">
                    {item.details.map((row, i) => (
                      <div key={i} className="p-3 text-xs flex flex-col xs:flex-row xs:items-center justify-between gap-1.5 transition-all hover:bg-slate-900/40">
                        <span className="font-extrabold text-white shrink-0 min-w-[130px] font-sans">
                          {row.label}
                        </span>
                        <span className="text-slate-300 font-mono text-[11px] text-right xs:text-left truncate-normal">
                          {row.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Exam Relevance explanation */}
                <div className="bg-blue-950/15 border border-blue-900/35 p-3 rounded-xl flex items-start gap-2.5">
                  <Lightbulb size={16} className="text-blue-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[10px] uppercase font-mono text-blue-400 font-extrabold tracking-wider block">Exam-time Relevance</span>
                    <p className="text-xs text-slate-350 leading-relaxed font-sans mt-0.5">
                      {item.examRelevance}
                    </p>
                  </div>
                </div>

                {/* Micro interactive quiz on card! */}
                <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h5 className="text-[11px] uppercase font-mono text-slate-400 font-extrabold tracking-widest flex items-center gap-1.5 select-none">
                      <HelpCircle size={13} className="text-indigo-400" /> Card Micro-Quiz
                    </h5>
                    {quizState?.answered && (
                      <button
                        onClick={(e) => onResetQuiz(item.id, e)}
                        className="text-[10px] uppercase font-extrabold text-blue-400 hover:text-blue-300 font-mono flex items-center gap-1 border border-blue-400/20 px-2 py-0.5 rounded hover:bg-blue-400/5 transition-colors"
                      >
                        <RefreshCcw size={10} /> Reset
                      </button>
                    )}
                  </div>

                  {!quizState?.answered ? (
                    <div className="space-y-3">
                      <p className="text-xs font-bold text-white leading-normal">
                        {item.quiz.question}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {item.quiz.options.map((option, idx) => (
                          <button
                            key={idx}
                            onClick={() => onQuizAnswer(item.id, option, item.quiz.correct)}
                            className="w-full text-left p-2.5 rounded-lg border border-slate-800 text-slate-300 text-xs hover:border-indigo-500 hover:bg-indigo-500/5 active:scale-[0.98] transition-all font-sans font-medium"
                          >
                            {option}
                          </button>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className={`p-2.5 rounded-lg border text-xs leading-normal flex items-start gap-2 ${
                        quizState.correct 
                          ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300' 
                          : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                      }`}>
                        <div className="shrink-0 mt-0.5">
                          {quizState.correct ? <Check size={14} className="stroke-[3px]" /> : <X size={14} className="stroke-[3.5px]" />}
                        </div>
                        <div>
                          <strong className="block mb-0.5">{quizState.correct ? 'Correct Answer!' : 'Incorrect Choice'}</strong>
                          <span className="opacity-90">Your selection: {quizState.selected}</span>
                        </div>
                      </div>
                      <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-800 text-[11px] text-slate-400 leading-normal">
                        <strong className="text-slate-300 font-sans block mb-0.5">Explanatory Lesson:</strong>
                        {item.quiz.explanation}
                      </div>
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Collapsed state cue bar */}
        {!localExpanded && (
          <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono pt-1 select-none mt-2">
            <span className="flex items-center gap-1 text-slate-400">
              <BookOpen size={11} className="text-slate-500" />
              <span>Contains {item.details.length} mappings & interactive card quiz</span>
            </span>
            <span className="text-blue-400 group-hover:translate-x-1 transition-transform flex items-center font-bold">
              Expand details <ChevronRight size={13} />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
