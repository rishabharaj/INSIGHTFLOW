import React, { useState } from 'react';
import { Database, Activity, Server, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react';
import { integrationSources, ingestionLogs } from '../data/mockData';

const DataIntegrationView = () => {
  const [sources, setSources] = useState(integrationSources);
  const [logs, setLogs] = useState(ingestionLogs);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [notification, setNotification] = useState(null);

  // Icon mapping for sources
  const iconMap = {
    "Rave EDC": Database,
    "Central Lab": Activity,
    "CTMS": Server
  };

  const handleRefresh = () => {
    setIsRefreshing(true);
    setNotification({ type: 'info', message: 'Refreshing logs...' });
    
    setTimeout(() => {
      // Simulate new log entry
      const newLog = {
        source: "Rave EDC",
        time: new Date().toLocaleTimeString(),
        type: "Visit Data",
        records: Math.floor(Math.random() * 500 + 100).toLocaleString(),
        status: "Success"
      };
      setLogs([newLog, ...logs.slice(0, 3)]);
      setIsRefreshing(false);
      setNotification({ type: 'success', message: 'Logs refreshed successfully!' });
      
      setTimeout(() => setNotification(null), 3000);
    }, 1500);
  };

  const handleSourceClick = (sourceName) => {
    setSources(sources.map(source => {
      if (source.name === sourceName) {
        const newStatus = source.status === 'Active' ? 'Syncing...' : 'Active';
        setNotification({ 
          type: 'info', 
          message: `${sourceName} status changed to ${newStatus}` 
        });
        setTimeout(() => setNotification(null), 3000);
        return { ...source, status: newStatus, lastSync: 'Just now' };
      }
      return source;
    }));
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8 animate-fade-in">
      {/* Notification */}
      {notification && (
        <div className={`fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg ${
          notification.type === 'success' ? 'bg-green-500 text-white' : 'bg-blue-500 text-white'
        }`}>
          {notification.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
          {notification.message}
        </div>
      )}

      <div>
        <h1 className="text-2xl font-bold text-slate-900">Data Integration Layer</h1>
        <p className="text-slate-500">Managing ingestion streams from heterogeneous sources.</p>
      </div>

      {/* Integration Status Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {sources.map((source, idx) => {
          const IconComponent = iconMap[source.name] || Database;
          return (
            <div 
              key={idx} 
              onClick={() => handleSourceClick(source.name)}
              className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-center gap-4 cursor-pointer hover:shadow-md hover:border-blue-200 transition-all"
            >
              <div className={`p-4 rounded-full bg-slate-50 ${source.color}`}>
                <IconComponent size={28} />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-slate-800">{source.name}</h3>
                <p className="text-xs text-slate-500 uppercase">{source.type}</p>
                <div className="mt-2 flex items-center gap-2 text-sm">
                  <span className={`w-2 h-2 rounded-full ${source.status === 'Active' ? 'bg-green-500' : 'bg-amber-500 animate-pulse'}`}></span>
                  <span className={source.status === 'Active' ? 'text-green-600 font-medium' : 'text-amber-600 font-medium'}>
                    {source.status}
                  </span>
                  <span className="text-slate-400 text-xs ml-auto">{source.lastSync}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ingestion Log */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-lg text-slate-800">Recent Ingestion Activity</h3>
          <button 
            onClick={handleRefresh}
            disabled={isRefreshing}
            className={`flex items-center gap-2 text-sm text-blue-600 font-medium hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <RefreshCw size={14} className={isRefreshing ? 'animate-spin' : ''} /> 
            {isRefreshing ? 'Refreshing...' : 'Refresh Logs'}
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 uppercase text-xs">
              <tr>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Timestamp</th>
                <th className="px-4 py-3">Data Type</th>
                <th className="px-4 py-3">Records Processed</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {logs.map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900">{log.source}</td>
                  <td className="px-4 py-3 text-slate-500">{log.time}</td>
                  <td className="px-4 py-3">{log.type}</td>
                  <td className="px-4 py-3">{log.records}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-semibold ${
                      log.status === 'Success' ? 'bg-green-100 text-green-700' : 
                      log.status === 'Processing' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataIntegrationView;
