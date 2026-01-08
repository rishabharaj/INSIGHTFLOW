import React, { useState } from 'react';
import { Activity, Database, Brain, ChevronRight, X } from 'lucide-react';
import ArchitectureDiagram from '../components/ArchitectureDiagram';

const LandingView = ({ onGetStarted }) => {
  const [showDocs, setShowDocs] = useState(false);

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Documentation Modal */}
      {showDocs && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[80vh] overflow-auto shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-white">
              <h2 className="text-xl font-bold text-slate-900">InsightFlow Documentation</h2>
              <button onClick={() => setShowDocs(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <section>
                <h3 className="font-bold text-lg text-slate-800 mb-2">Getting Started</h3>
                <p className="text-slate-600">InsightFlow is an enterprise clinical trial intelligence platform that harmonizes data from multiple sources.</p>
              </section>
              <section>
                <h3 className="font-bold text-lg text-slate-800 mb-2">Features</h3>
                <ul className="list-disc list-inside text-slate-600 space-y-1">
                  <li><strong>Dashboard:</strong> Real-time study overview with DQI metrics</li>
                  <li><strong>Data Integration:</strong> Monitor ETL pipelines from EDC, Labs, CTMS</li>
                  <li><strong>AI Agent:</strong> Chat with autonomous agents for insights</li>
                  <li><strong>Reports:</strong> Generate and download automated reports</li>
                </ul>
              </section>
              <section>
                <h3 className="font-bold text-lg text-slate-800 mb-2">Support</h3>
                <p className="text-slate-600">Contact: support@insightflow.io | Version 2.0.1</p>
              </section>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-slate-900 text-white pb-20 pt-10">
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute right-0 top-0 bg-blue-500 w-96 h-96 rounded-full blur-3xl filter transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute left-0 bottom-0 bg-teal-500 w-96 h-96 rounded-full blur-3xl filter transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 space-y-6 animate-fade-in-up">
            <div className="inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-sm font-semibold border border-blue-500/30">
              Enterprise Solution 2026
            </div>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Integrated Data.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-teal-400">
                Actionable Insights.
              </span>
            </h1>
            <p className="text-lg text-slate-300 max-w-xl">
              InsightFlow harmonizes clinical data streams (EDC, Labs, Operational) in real-time. 
              Powered by Agentic AI to detect bottlenecks and automate scientific decision-making.
            </p>
            <div className="flex gap-4 pt-4">
              <button 
                onClick={onGetStarted}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold shadow-lg shadow-blue-600/30 transition-all transform hover:scale-105 flex items-center gap-2"
              >
                Launch Platform <ChevronRight size={18} />
              </button>
              <button 
                onClick={() => setShowDocs(true)}
                className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-lg font-semibold border border-slate-700 transition-all"
              >
                Documentation
              </button>
            </div>
          </div>
          
          <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center relative animate-float">
            <div className="bg-slate-800 p-2 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-lg transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="bg-slate-900 rounded-xl overflow-hidden relative h-64 flex flex-col items-center justify-center border border-slate-700/50">
                 <Activity size={64} className="text-blue-500 mb-4 opacity-80" />
                 <div className="text-slate-400 text-sm font-mono">Ingesting Rave EDC Data...</div>
                 <div className="w-64 h-2 bg-slate-700 rounded-full mt-4 overflow-hidden">
                   <div className="h-full bg-gradient-to-r from-blue-500 to-teal-400 w-3/4 animate-pulse"></div>
                 </div>
                 <div className="mt-2 text-xs text-teal-400 font-mono">100% Secure & Compliant</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Core Capabilities</h2>
          <p className="mt-4 text-slate-600">Addressing the critical challenges with modern tech.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Database,
              title: "Data Harmonization",
              desc: "Ingests heterogeneous data from EDC, Lab Reports, and Monitoring Logs into a unified model."
            },
            {
              icon: Brain,
              title: "Agentic AI Core",
              desc: "Autonomous agents that proactively detect quality issues and draft CRA communications."
            },
            {
              icon: Activity,
              title: "Real-Time Monitoring",
              desc: "Live visibility into operational bottlenecks, missing visits, and protocol deviations."
            }
          ].map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-xl shadow-sm border border-slate-100 hover:shadow-lg transition-shadow group cursor-pointer" onClick={onGetStarted}>
              <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform">
                <feature.icon size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Architecture Diagram Section */}
      <ArchitectureDiagram />

    </div>
  );
};

export default LandingView;
