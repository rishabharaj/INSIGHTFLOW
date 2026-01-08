import React from 'react';
import {
  Database,
  Activity,
  AlertTriangle,
  Code,
  RefreshCw,
  Server,
  Brain,
  BarChart2,
  Bot,
  LayoutDashboard,
  ArrowDown
} from 'lucide-react';

const ArchitectureDiagram = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">System Architecture</h2>
          <p className="mt-4 text-slate-600">High-level design of the Integrated Clinical Trial Intelligence Platform</p>
        </div>

        <div className="relative flex flex-col items-center gap-8">
          
          {/* Layer 1: Sources */}
          <div className="w-full">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "EDC Data", sub: "(Rave EDC)", icon: Database, color: "bg-blue-50 border-blue-200 text-blue-700" },
                { title: "Lab Data", sub: "(LNR)", icon: Activity, color: "bg-purple-50 border-purple-200 text-purple-700" },
                { title: "SAE Data", sub: "(Dashboard)", icon: AlertTriangle, color: "bg-red-50 border-red-200 text-red-700" },
                { title: "Coding Data", sub: "(MedDRA/WHO)", icon: Code, color: "bg-green-50 border-green-200 text-green-700" },
              ].map((item, idx) => (
                <div key={idx} className={`p-4 rounded-lg border-2 ${item.color} flex flex-col items-center text-center shadow-sm`}>
                  <item.icon size={24} className="mb-2" />
                  <span className="font-bold text-sm">{item.title}</span>
                  <span className="text-xs opacity-75">{item.sub}</span>
                </div>
              ))}
            </div>
          </div>

          <ArrowDown className="text-slate-300" size={32} />

          {/* Layer 2: Integration */}
          <div className="w-full p-6 rounded-xl border-2 border-indigo-200 bg-indigo-50 shadow-sm text-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
            <h3 className="font-bold text-lg text-indigo-900 mb-2 flex justify-center items-center gap-2">
              <RefreshCw size={20} /> DATA INTEGRATION LAYER (ETL/ELT)
            </h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-indigo-700">
              <span className="px-3 py-1 bg-white rounded-full border border-indigo-100 shadow-sm">• Real-time data ingestion</span>
              <span className="px-3 py-1 bg-white rounded-full border border-indigo-100 shadow-sm">• Schema harmonization</span>
              <span className="px-3 py-1 bg-white rounded-full border border-indigo-100 shadow-sm">• Data validation</span>
            </div>
          </div>

          <ArrowDown className="text-slate-300" size={32} />

          {/* Layer 3: Warehouse */}
          <div className="w-full p-6 rounded-xl border-2 border-slate-300 bg-slate-100 shadow-sm text-center relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-slate-600"></div>
            <h3 className="font-bold text-lg text-slate-800 mb-2 flex justify-center items-center gap-2">
              <Server size={20} /> UNIFIED DATA WAREHOUSE
            </h3>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-600">
              <span className="px-3 py-1 bg-white rounded-full border border-slate-200">• Patient-centric model</span>
              <span className="px-3 py-1 bg-white rounded-full border border-slate-200">• Site-level aggregations</span>
              <span className="px-3 py-1 bg-white rounded-full border border-slate-200">• Temporal tracking</span>
            </div>
          </div>

          <ArrowDown className="text-slate-300" size={32} />

          {/* Layer 4: AI Engine */}
          <div className="w-full p-8 rounded-xl border-2 border-violet-200 bg-violet-50 shadow-sm text-center relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-violet-500"></div>
            <h3 className="font-bold text-lg text-violet-900 mb-6 flex justify-center items-center gap-2">
              <Brain size={24} /> ANALYTICS & AI ENGINE
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "DQI Calculator", icon: BarChart2 },
                { title: "Anomaly Detection", icon: AlertTriangle },
                { title: "Predictive Analytics", icon: Activity },
                { title: "Agentic AI", icon: Bot },
              ].map((item, idx) => (
                <div key={idx} className="bg-white p-4 rounded-lg border border-violet-100 shadow-sm flex flex-col items-center hover:-translate-y-1 transition-transform">
                  <div className="p-2 bg-violet-100 rounded-full mb-2 text-violet-600">
                    <item.icon size={20} />
                  </div>
                  <span className="font-medium text-sm text-violet-800">{item.title}</span>
                </div>
              ))}
            </div>
          </div>

          <ArrowDown className="text-slate-300" size={32} />

          {/* Layer 5: Presentation */}
          <div className="w-full p-6 rounded-xl border-2 border-teal-200 bg-teal-50 shadow-sm text-center relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-teal-500"></div>
            <h3 className="font-bold text-lg text-teal-900 mb-2 flex justify-center items-center gap-2">
              <LayoutDashboard size={20} /> PRESENTATION & COLLABORATION LAYER
            </h3>
            <div className="flex flex-wrap justify-center gap-4 text-teal-700 text-sm">
              <span className="px-3 py-1 bg-white rounded-full border border-teal-100 shadow-sm">• Interactive Dashboards</span>
              <span className="px-3 py-1 bg-white rounded-full border border-teal-100 shadow-sm">• Natural Language Query</span>
              <span className="px-3 py-1 bg-white rounded-full border border-teal-100 shadow-sm">• Alerts & Actions</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;
