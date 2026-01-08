import React, { useState } from 'react';
import { FileText, Cpu, Eye, Download, X, CheckCircle } from 'lucide-react';
import { reports } from '../data/mockData';

const ReportsView = () => {
  const [selectedReport, setSelectedReport] = useState(null);
  const [showAdHocModal, setShowAdHocModal] = useState(false);
  const [notification, setNotification] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = (report) => {
    setNotification({ type: 'success', message: `Downloading ${report.title}.${report.type.toLowerCase()}...` });
    setTimeout(() => setNotification(null), 3000);
  };

  const handlePreview = (report) => {
    setSelectedReport(report);
  };

  const handleGenerateReport = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setShowAdHocModal(false);
      setNotification({ type: 'success', message: 'Report generated successfully!' });
      setTimeout(() => setNotification(null), 3000);
    }, 2000);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-fade-in">
      {/* Notification */}
      {notification && (
        <div className="fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg bg-green-500 text-white">
          <CheckCircle size={18} />
          {notification.message}
        </div>
      )}

      {/* Report Preview Modal */}
      {selectedReport && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-3xl w-full max-h-[80vh] overflow-auto shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-white">
              <h2 className="text-xl font-bold text-slate-900">{selectedReport.title}</h2>
              <button onClick={() => setSelectedReport(null)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6">
              <div className="bg-slate-50 border border-slate-200 rounded-lg p-6 min-h-[300px]">
                <div className="text-center text-slate-500 mb-4">
                  <FileText size={48} className="mx-auto mb-2 text-slate-400" />
                  <p className="font-medium">{selectedReport.title}</p>
                  <p className="text-sm">{selectedReport.desc}</p>
                </div>
                <div className="border-t border-slate-200 pt-4 mt-4">
                  <h4 className="font-bold text-slate-800 mb-2">Report Preview</h4>
                  <table className="w-full text-sm">
                    <thead className="bg-slate-100">
                      <tr>
                        <th className="px-3 py-2 text-left">Site ID</th>
                        <th className="px-3 py-2 text-left">Metric</th>
                        <th className="px-3 py-2 text-left">Value</th>
                        <th className="px-3 py-2 text-left">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b">
                        <td className="px-3 py-2">S-101</td>
                        <td className="px-3 py-2">DQI Score</td>
                        <td className="px-3 py-2">98%</td>
                        <td className="px-3 py-2"><span className="text-green-600">✓ Pass</span></td>
                      </tr>
                      <tr className="border-b">
                        <td className="px-3 py-2">S-204</td>
                        <td className="px-3 py-2">DQI Score</td>
                        <td className="px-3 py-2">76%</td>
                        <td className="px-3 py-2"><span className="text-red-600">⚠ Review</span></td>
                      </tr>
                      <tr>
                        <td className="px-3 py-2">S-305</td>
                        <td className="px-3 py-2">DQI Score</td>
                        <td className="px-3 py-2">99%</td>
                        <td className="px-3 py-2"><span className="text-green-600">✓ Pass</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="flex gap-3 mt-4">
                <button 
                  onClick={() => { handleDownload(selectedReport); setSelectedReport(null); }}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2"
                >
                  <Download size={16} /> Download {selectedReport.type}
                </button>
                <button 
                  onClick={() => setSelectedReport(null)}
                  className="px-6 bg-slate-100 text-slate-700 py-2 rounded-lg font-medium hover:bg-slate-200"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Ad-hoc Report Modal */}
      {showAdHocModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-md w-full shadow-2xl">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-xl font-bold text-slate-900">Generate Ad-hoc Report</h2>
              <button onClick={() => setShowAdHocModal(false)} className="p-2 hover:bg-slate-100 rounded-lg">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Report Type</label>
                <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500">
                  <option>Site Performance Summary</option>
                  <option>Query Resolution Status</option>
                  <option>Visit Compliance Report</option>
                  <option>Safety Metrics Overview</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date Range</label>
                <select className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:border-blue-500">
                  <option>Last 7 Days</option>
                  <option>Last 30 Days</option>
                  <option>Last 90 Days</option>
                  <option>Custom Range</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Format</label>
                <div className="flex gap-2">
                  <button className="flex-1 border-2 border-blue-500 bg-blue-50 text-blue-600 py-2 rounded-lg font-medium">XLSX</button>
                  <button className="flex-1 border border-slate-300 text-slate-600 py-2 rounded-lg font-medium hover:bg-slate-50">PDF</button>
                  <button className="flex-1 border border-slate-300 text-slate-600 py-2 rounded-lg font-medium hover:bg-slate-50">CSV</button>
                </div>
              </div>
              <button 
                onClick={handleGenerateReport}
                disabled={isGenerating}
                className={`w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center justify-center gap-2 ${isGenerating ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                {isGenerating ? (
                  <>
                    <Cpu size={16} className="animate-spin" /> Generating...
                  </>
                ) : (
                  <>
                    <Cpu size={16} /> Generate Report
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Generated Reports</h1>
          <p className="text-slate-500">Access automated reports based on the latest data snapshot.</p>
        </div>
        <button 
          onClick={() => setShowAdHocModal(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 flex items-center gap-2 shadow-md"
        >
          <Cpu size={16} /> Run Ad-hoc Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report, idx) => (
          <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex justify-between items-start group hover:border-blue-300 transition-colors">
            <div className="flex items-start gap-4">
               <div className="bg-blue-50 text-blue-600 p-3 rounded-lg">
                 <FileText size={24} />
               </div>
               <div>
                 <h3 className="font-bold text-slate-800 group-hover:text-blue-700 transition-colors">{report.title}</h3>
                 <p className="text-sm text-slate-500 mt-1 mb-2 max-w-xs">{report.desc}</p>
                 <div className="flex items-center gap-3">
                   <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200">{report.type}</span>
                   <span className="text-xs text-slate-400">{report.date}</span>
                 </div>
               </div>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => handlePreview(report)}
                className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                title="Preview"
              >
                <Eye size={18} />
              </button>
              <button 
                onClick={() => handleDownload(report)}
                className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                title="Download"
              >
                <Download size={18} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsView;
