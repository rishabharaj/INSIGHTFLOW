// Mock data for InsightFlow application

export const mockMetrics = {
  totalPatients: 1240,
  activeSites: 45,
  openQueries: 182,
  cleanDataRate: 88.5,
  dataQualityIndex: 92.3,
  missingVisits: 34,
};

export const sitePerformance = [
  { id: 'S-101', region: 'NA', country: 'USA', enrollment: 95, queries: 12, quality: 98, status: 'High' },
  { id: 'S-204', region: 'EU', country: 'Germany', enrollment: 88, queries: 45, quality: 76, status: 'Risk' },
  { id: 'S-305', region: 'APAC', country: 'India', enrollment: 92, queries: 8, quality: 99, status: 'High' },
  { id: 'S-109', region: 'NA', country: 'Canada', enrollment: 70, queries: 28, quality: 85, status: 'Medium' },
];

export const missingVisitsData = [
  { subject: '101-004', visit: 'Week 12', overdue: 15, site: 'S-101' },
  { subject: '204-012', visit: 'Month 6', overdue: 8, site: 'S-204' },
  { subject: '305-009', visit: 'Screening', overdue: 3, site: 'S-305' },
];

export const integrationSources = [
  { name: "Rave EDC", status: "Active", lastSync: "2 mins ago", type: "Clinical Data", color: "text-blue-600" },
  { name: "Central Lab", status: "Syncing...", lastSync: "Processing", type: "Lab Results", color: "text-purple-600" },
  { name: "CTMS", status: "Active", lastSync: "1 hr ago", type: "Operational", color: "text-green-600" },
];

export const ingestionLogs = [
  { source: "Rave EDC", time: "10:42:15 AM", type: "Visit Data", records: "1,204", status: "Success" },
  { source: "Central Lab", time: "10:42:10 AM", type: "Hematology", records: "850", status: "Processing" },
  { source: "eSAE Safety", time: "10:38:00 AM", type: "Adverse Events", records: "12", status: "Flagged" },
  { source: "CTMS", time: "09:30:00 AM", type: "Site Metrics", records: "45", status: "Success" },
];

export const reports = [
  { title: "CPID EDC Metrics", desc: "Comprehensive overview of Subject Level Metrics and Data Entry.", date: "Today, 09:00 AM", type: "XLSX" },
  { title: "Global Missing Pages", desc: "Details missing CRF pages at visit level for targeted follow-up.", date: "Today, 08:30 AM", type: "PDF" },
  { title: "Visit Projection Tracker", desc: "Projected subject visits including overdue calculations.", date: "Yesterday", type: "CSV" },
  { title: "SAE Dashboard Export", desc: "Status of SAE discrepancies and Safety Team reviews.", date: "Yesterday", type: "XLSX" },
  { title: "Global Coding Report (MedDRA)", desc: "Medical terms requiring coding or review.", date: "2 days ago", type: "XLSX" },
  { title: "Missing Lab Ranges", desc: "Instances where local lab ranges are missing.", date: "3 days ago", type: "CSV" },
];
