import React, { useState, useRef, useEffect } from 'react';
import { Brain, Bot, Shield, Send, Trash2 } from 'lucide-react';

const AIAgentView = () => {
  const [messages, setMessages] = useState([
    { role: 'agent', text: 'Hello! I am your InsightFlow Agent. I have detected 3 new operational bottlenecks in the EU region. How would you like to proceed?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // AI Response Generator
  const generateResponse = (userInput) => {
    const lowerInput = userInput.toLowerCase();
    
    if (lowerInput.includes('site') && lowerInput.includes('204')) {
      return "Site S-204 (Germany) is currently flagged as 'At Risk' with 45 open queries and 76% quality index. Main issues: 12 missing lab ranges, 8 overdue visits, and 3 protocol deviations. Shall I draft a follow-up email to the site coordinator?";
    } else if (lowerInput.includes('draft') || lowerInput.includes('email')) {
      return "Here's a draft email:\n\n**Subject: Action Required - Data Quality Follow-up for Site S-204**\n\nDear Site Coordinator,\n\nOur quality monitoring system has identified several data quality items requiring attention:\n\n• 12 missing lab ranges\n• 8 overdue visits\n• 3 protocol deviations\n\nPlease review and address these items within 5 business days.\n\nBest regards,\nInsightFlow System";
    } else if (lowerInput.includes('sae') || lowerInput.includes('safety')) {
      return "Currently there are 2 SAE reports pending reconciliation from Site S-109 (Canada). SAE-2025-0142: Hospitalization for Subject 109-023. SAE-2025-0143: Serious AE for Subject 109-031. Both require immediate safety team review.";
    } else if (lowerInput.includes('quality') || lowerInput.includes('dqi')) {
      return "Current Data Quality Index: 92.3/100 (+2.4% vs last month). Top performing sites: S-305 (99%), S-101 (98%). Sites requiring attention: S-204 (76%). Key improvement areas: Lab range completeness, visit scheduling adherence.";
    } else if (lowerInput.includes('report')) {
      return "I can generate the following reports:\n\n1. CPID EDC Metrics\n2. Global Missing Pages\n3. Visit Projection Tracker\n4. SAE Dashboard Export\n\nWhich report would you like me to prepare?";
    } else if (lowerInput.includes('bottleneck') || lowerInput.includes('eu')) {
      return "EU Region Bottlenecks Detected:\n\n1. **Site S-204 (Germany)**: 45 open queries, enrollment lag\n2. **Protocol Deviation Cluster**: 5 sites with similar data entry errors\n3. **Lab Data Integration**: Central Lab sync delayed by 2 hours\n\nRecommendation: Prioritize S-204 CRA visit and review data entry training materials.";
    } else {
      return "I understand you're asking about \"" + userInput + "\". Based on current trial data, I can help you with:\n\n• Site performance analysis\n• Query management\n• SAE reconciliation status\n• Data quality metrics\n• Report generation\n\nCould you please specify which area you'd like to explore?";
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMessage = input;
    setMessages([...messages, { role: 'user', text: userMessage }]);
    setInput('');
    setIsTyping(true);
    
    // Simulate AI thinking and response
    setTimeout(() => {
      const response = generateResponse(userMessage);
      setMessages(prev => [...prev, { role: 'agent', text: response }]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleClearHistory = () => {
    setMessages([
      { role: 'agent', text: 'Chat history cleared. How can I assist you today?' }
    ]);
  };

  const quickActions = [
    "Analyze Site S-204",
    "Show SAE status",
    "Generate report",
    "Check DQI metrics"
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto h-[calc(100vh-80px)] flex flex-col md:flex-row gap-6 animate-fade-in">
      {/* Left Panel: Active Agents */}
      <div className="md:w-1/3 space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Agent Command Center</h1>
          <p className="text-slate-500 text-sm">Orchestrating autonomous trial oversight.</p>
        </div>
        
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-l-4 border-l-blue-500 border-slate-100">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <Bot size={20} className="text-blue-600" />
                <h3 className="font-bold text-slate-800">Quality Monitor Agent</h3>
              </div>
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            </div>
            <p className="text-xs text-slate-500 mb-3">Continuously scanning for Protocol Deviations and Data Inconsistencies.</p>
            <div className="bg-slate-50 p-2 rounded text-xs text-slate-700 font-mono">
              &gt; Scanning Site S-101...<br/>
              &gt; No anomalies found.<br/>
              &gt; Scanning Site S-204...
            </div>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-sm border border-l-4 border-l-amber-500 border-slate-100">
             <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <Shield size={20} className="text-amber-600" />
                <h3 className="font-bold text-slate-800">Safety Reconciliation Agent</h3>
              </div>
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            </div>
            <p className="text-xs text-slate-500">Matching SAE reports from Safety DB with EDC.</p>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-bold text-slate-800 mb-3">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickActions.map((action, idx) => (
                <button
                  key={idx}
                  onClick={() => { setInput(action); }}
                  className="text-xs bg-slate-50 hover:bg-blue-50 hover:text-blue-600 px-3 py-2 rounded-lg border border-slate-200 transition-colors text-left"
                >
                  {action}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Chat Interface */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
        <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center">
          <div className="flex items-center gap-2">
             <Brain className="text-blue-600" />
             <span className="font-bold text-slate-700">InsightFlow Assistant</span>
          </div>
          <button 
            onClick={handleClearHistory}
            className="text-xs bg-white border border-slate-300 px-2 py-1 rounded hover:bg-slate-100 flex items-center gap-1"
          >
            <Trash2 size={12} /> Clear History
          </button>
        </div>
        
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-[80%] p-3 rounded-lg text-sm whitespace-pre-wrap ${
                msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-br-none' 
                : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none shadow-sm'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-white border border-slate-200 rounded-lg rounded-bl-none shadow-sm p-3">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></span>
                  <span className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-white border-t border-slate-200">
           <div className="relative">
             <input 
               type="text" 
               value={input}
               onChange={(e) => setInput(e.target.value)}
               onKeyPress={(e) => e.key === 'Enter' && handleSend()}
               placeholder="Ask the agent to analyze a site, patient, or metric..." 
               className="w-full pl-4 pr-12 py-3 rounded-lg border border-slate-300 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
             />
             <button 
               onClick={handleSend}
               disabled={!input.trim()}
               className={`absolute right-2 top-2 p-1.5 rounded-md transition-colors ${
                 input.trim() 
                 ? 'bg-blue-100 text-blue-600 hover:bg-blue-200' 
                 : 'bg-slate-100 text-slate-400 cursor-not-allowed'
               }`}
             >
               <Send size={18} />
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AIAgentView;
