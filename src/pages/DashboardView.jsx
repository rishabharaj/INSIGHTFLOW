import React, { useState } from 'react';
import {
  Activity,
  MessageSquare,
  Clock,
  CheckCircle,
  Filter,
  FileText,
  AlertTriangle,
  ArrowUpRight,
  X,
  ChevronDown
} from 'lucide-react';
import StatCard from '../components/StatCard';
import { mockMetrics, sitePerformance, missingVisitsData } from '../data/mockData';

const DashboardView = ({ setActiveTab }) => {
  const [selectedRegion, setSelectedRegion] = useState('Global');
  const [showRegionDropdown, setShowRegionDropdown] = useState(false);
  const [showSiteModal, setShowSiteModal] = useState(false);
  const [showSAEModal, setShowSAEModal] = useState(false);
  const [selectedVisit, setSelectedVisit] = useState(null);

  const regions = ['Global', 'NA', 'EU', 'APAC'];

  const filteredSites = selectedRegion === 'Global' 
    ? sitePerformance 
    : sitePerformance.filter(site => site.region === selectedRegion);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Site Details Modal */}
      {showSiteModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-auto shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-white">
              <h2 className="text-xl font-bold text-slate-900">All Sites Overview</h2>
              <button onClick={() => setShowSiteModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Site ID</th>
                    <th className="px-4 py-3">Region</th>
                    <th className="px-4 py-3">Country</th>
                    <th className="px-4 py-3">Enrollment %</th>
                    <th className="px-4 py-3">Open Queries</th>
                    <th className="px-4 py-3">Quality</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sitePerformance.map((site) => (
                    <tr key={site.id} className="border-b border-slate-100">
                      <td className="px-4 py-3 font-medium">{site.id}</td>
                      <td className="px-4 py-3">{site.region}</td>
                      <td className="px-4 py-3">{site.country}</td>
                      <td className="px-4 py-3">{site.enrollment}%</td>
                      <td className="px-4 py-3 text-red-500">{site.queries}</td>
                      <td className="px-4 py-3">{site.quality}%</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          site.status === 'High' ? 'bg-green-100 text-green-800' : 
                          site.status === 'Risk' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                        }`}>{site.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* SAE Dashboard Modal */}
      {showSAEModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-red-50">
              <h2 className="text-xl font-bold text-red-800 flex items-center gap-2">
                <AlertTriangle size={24} /> SAE Dashboard
              </h2>
              <button onClick={() => setShowSAEModal(false)} className="p-2 hover:bg-red-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                <h3 className="font-bold text-red-800 mb-2">Pending SAE Reports - Site S-109 (Canada)</h3>
                <div className="space-y-3">
                  <div className="bg-white p-3 rounded border border-red-100">
                    <div className="flex justify-between">
                      <span className="font-medium">SAE-2025-0142</span>
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">Pending Review</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">Subject: 109-023 | Event: Hospitalization</p>
                  </div>
                  <div className="bg-white p-3 rounded border border-red-100">
                    <div className="flex justify-between">
                      <span className="font-medium">SAE-2025-0143</span>
                      <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">Pending Review</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">Subject: 109-031 | Event: Serious AE</p>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setShowSAEModal(false)}
                className="w-full bg-red-600 text-white py-2 rounded-lg font-medium hover:bg-red-700"
              >
                Mark as Reviewed
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Visit Detail Modal */}
      {selectedVisit && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Visit Details</h2>
              <button onClick={() => setSelectedVisit(null)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-slate-500">Subject ID</p>
                  <p className="font-medium">{selectedVisit.subject}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Visit</p>
                  <p className="font-medium">{selectedVisit.visit}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Site</p>
                  <p className="font-medium">{selectedVisit.site}</p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Days Overdue</p>
                  <p className="font-medium text-red-600">{selectedVisit.overdue} days</p>
                </div>
              </div>
              <button 
                onClick={() => { setSelectedVisit(null); setActiveTab('AI Agent'); }}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700"
              >
                Send Follow-up Query via AI Agent
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Study Overview: NOV-2025-X</h1>
          <p className="text-slate-500 text-sm">Real-time Snapshot | Last Sync: {new Date().toLocaleTimeString()}</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <button 
              onClick={() => setShowRegionDropdown(!showRegionDropdown)}
              className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-50"
            >
              <Filter size={16} /> Region: {selectedRegion} <ChevronDown size={14} />
            </button>
            {showRegionDropdown && (
              <div className="absolute top-full mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-10 w-full">
                {regions.map(region => (
                  <button 
                    key={region}
                    onClick={() => { setSelectedRegion(region); setShowRegionDropdown(false); }}
                    className={`block w-full text-left px-4 py-2 text-sm hover:bg-slate-50 ${selectedRegion === region ? 'bg-blue-50 text-blue-600' : ''}`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            )}
          </div>
          <button 
            onClick={() => setActiveTab('Reports')}
            className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-700 shadow-md shadow-blue-200"
          >
            <FileText size={16} /> Generate Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Data Quality Index (DQI)" 
          value={`${mockMetrics.dataQualityIndex}/100`} 
          subtext="vs last month" 
          trend={2.4} 
          icon={Activity} 
          color="bg-blue-600"
        />
        <StatCard 
          title="Open Queries" 
          value={mockMetrics.openQueries} 
          subtext="High Priority" 
          trend={-5.2} 
          icon={MessageSquare} 
          color="bg-amber-500"
        />
        <StatCard 
          title="Missing Visits" 
          value={mockMetrics.missingVisits} 
          subtext="Across 12 sites" 
          trend={1.2} 
          icon={Clock} 
          color="bg-red-500"
        />
        <StatCard 
          title="Clean Patients" 
          value={`${mockMetrics.cleanDataRate}%`} 
          subtext="Ready for freeze" 
          trend={8.5} 
          icon={CheckCircle} 
          color="bg-teal-500"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Site Performance Table */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-slate-800">Site Operational Metrics</h3>
              <button 
                onClick={() => setShowSiteModal(true)}
                className="text-sm text-blue-600 font-medium hover:underline"
              >
                View All Sites
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-slate-500 uppercase bg-slate-50">
                  <tr>
                    <th className="px-4 py-3">Site ID</th>
                    <th className="px-4 py-3">Country</th>
                    <th className="px-4 py-3">Enrollment</th>
                    <th className="px-4 py-3">Open Queries</th>
                    <th className="px-4 py-3">Quality Index</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredSites.map((site) => (
                    <tr key={site.id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors cursor-pointer">
                      <td className="px-4 py-3 font-medium text-slate-900">{site.id}</td>
                      <td className="px-4 py-3">{site.country}</td>
                      <td className="px-4 py-3">
                        <div className="w-full bg-slate-200 rounded-full h-2.5 max-w-[100px]">
                          <div className="bg-blue-600 h-2.5 rounded-full" style={{ width: `${site.enrollment}%` }}></div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-red-500 font-medium">{site.queries}</td>
                      <td className="px-4 py-3">
                         <span className={`px-2 py-1 rounded text-xs font-semibold ${
                           site.quality > 90 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                         }`}>
                           {site.quality}%
                         </span>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          site.status === 'High' ? 'bg-green-100 text-green-800' : 
                          site.status === 'Risk' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {site.status === 'Risk' && <AlertTriangle size={10} />}
                          {site.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Alerts & Quick Stats */}
        <div className="space-y-6">
          
          {/* Visit Projection Tracker */}
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
            <h3 className="font-bold text-lg text-slate-800 mb-4 flex items-center gap-2">
              <Clock size={20} className="text-red-500" /> Overdue Visits
            </h3>
            <div className="space-y-4">
              {missingVisitsData.map((item, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setSelectedVisit(item)}
                  className="flex justify-between items-center p-3 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-colors cursor-pointer"
                >
                  <div>
                    <div className="font-semibold text-slate-800">{item.visit}</div>
                    <div className="text-xs text-slate-500">Sub: {item.subject} | Site: {item.site}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-red-600">{item.overdue}</div>
                    <div className="text-[10px] uppercase text-red-400 font-bold">Days Late</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* SAE Alert */}
          <div 
            onClick={() => setShowSAEModal(true)}
            className="bg-gradient-to-br from-red-600 to-red-700 rounded-xl shadow-md p-6 text-white transform hover:scale-[1.02] transition-transform cursor-pointer"
          >
             <div className="flex items-center gap-2 mb-2">
               <AlertTriangle className="text-white" />
               <h3 className="font-bold text-lg">Safety Alert</h3>
             </div>
             <p className="text-red-100 text-sm mb-4">
               2 new SAEs reported in Site S-109 (Canada) pending safety reconciliation.
             </p>
             <button className="w-full bg-white text-red-600 py-2 rounded-lg font-bold text-sm hover:bg-red-50 flex justify-center items-center gap-2">
               Review SAE Dashboard <ArrowUpRight size={14}/>
             </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default DashboardView;
