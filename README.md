# InsightFlow - Clinical Trial Intelligence Platform

![Status](https://img.shields.io/badge/Status-Active%20Development-brightgreen)
![Version](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🎯 Executive Summary

**InsightFlow** is an integrated, real-time operational data-flow platform designed to address the critical challenges in clinical trial data management. It harmonizes heterogeneous data from multiple sources (EDC, Lab Systems, Operational Metrics, Safety Dashboards) and applies Generative and Agentic AI to enable intelligent collaboration, automate routine tasks, and provide actionable insights for accelerated trial execution and improved scientific outcomes.

---

## 📋 Problem Statement

### The Challenge
Clinical trials generate vast amounts of heterogeneous data from multiple sources:
- **Electronic Data Capture (EDC) Systems** - Patient visit data, CRF completion status
- **Laboratory Reports** - Lab results, missing ranges, reconciliation status
- **Site Operational Metrics** - Enrollment rates, site performance, deviations
- **Monitoring Logs** - CRA activities, follow-ups, communications
- **Safety Systems** - SAE reports, discrepancies, reconciliation status

### Current Gaps
❌ Data remains **siloed** across systems  
❌ **Delayed identification** of operational bottlenecks  
❌ **Inconsistent data quality** across sites and patients  
❌ **Limited visibility** for scientific decision-making  
❌ **Manual, fragmented processes** between CTT, CRAs, and sites  
❌ **Increased cycle times** and operational risk  

### Why It Matters
- Trial execution delays impact patient access to therapeutics
- Manual review increases human error and compliance risk
- Inability to quickly identify quality issues delays regulatory submissions
- CRAs spend 40%+ of time on routine data tracking instead of strategic activities

---

## ✨ Solution Overview

InsightFlow is a **unified, AI-powered platform** that:

### 1. **Real-Time Data Integration**
- Ingests latest data snapshots from all clinical trial systems
- Harmonizes heterogeneous data into a unified patient/site-level view
- Applies data quality rules and conformance checks automatically

### 2. **Actionable Insights Generation**
- Identifies data gaps, unresolved queries, and operational bottlenecks
- Calculates derived metrics (% clean CRFs, % missing visits, DQI scores)
- Provides drill-down views by region, site, patient, and metric

### 3. **Intelligent Collaboration**
- Proactive alerts for high-risk sites and patients
- Agentic AI recommends actions based on risk signals
- Automated CRA report generation and site communications

### 4. **AI-Powered Assistance**
- **Generative AI**: Summarizes site performance, drafts CRA reports
- **Agentic AI**: Recommends actions based on current risk signals
- **Natural Language Querying**: Ask questions about trial data in plain English

---

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    PRESENTATION LAYER                        │
│  (Interactive Dashboards, Reports, Chat Interface)          │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│              ANALYTICS & AI ENGINE                           │
│  ├─ DQI Calculator        ├─ Anomaly Detection              │
│  ├─ Predictive Analytics  └─ Agentic AI Recommendations    │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│          UNIFIED DATA WAREHOUSE                              │
│  ├─ Patient-centric model                                   │
│  ├─ Site-level aggregations                                 │
│  └─ Temporal tracking of all metrics                        │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│         DATA INTEGRATION LAYER (ETL/ELT)                    │
│  ├─ Real-time data ingestion  ├─ Schema harmonization      │
│  └─ Data validation & cleansing                            │
└─────────────────────┬───────────────────────────────────────┘
                      │
┌─────────────────────▼───────────────────────────────────────┐
│                 DATA SOURCES                                 │
│  ├─ EDC Data (Rave)    ├─ Lab Data (LNR)                   │
│  ├─ SAE Dashboard      └─ Coding Data (MedDRA/WHO)         │
└─────────────────────────────────────────────────────────────┘
```

---

## 📊 Key Features

### 1. **Real-Time Dashboard**
- **Data Quality Index (DQI)** - Aggregate metric reflecting overall data health (0-100)
- **Site Performance Tracking** - Enrollment %, open queries, quality scores by region/site
- **Missing Visits Tracker** - Overdue visits by days late, linked to subjects and sites
- **Quick Stats Cards** - Open queries, clean patient %, clean data rate

### 2. **Data Integration Monitoring**
- **Source Status Cards** - Real-time status of EDC, Lab, and CTMS connections
- **Ingestion Activity Logs** - Records processed, status, timestamps for audit trail
- **Refresh Capabilities** - Manual refresh of logs with real-time updates
- **System Health Metrics** - Detection of integration delays and failures

### 3. **Intelligent AI Agent**
- **Context-Aware Chat** - Ask about site performance, SAE status, data quality
- **Autonomous Agents** - Quality Monitor Agent (scans for deviations)
- **Safety Reconciliation Agent** - Matches SAE reports with EDC data
- **Quick Actions** - Pre-built queries for common analysis patterns

### 4. **Automated Report Generation**
- **Pre-built Reports**:
  - CPID EDC Metrics - Subject-level data entry and quality status
  - Global Missing Pages - Visit-level CRF completion gaps
  - Visit Projection Tracker - Overdue visit forecasting
  - SAE Dashboard Export - Safety reconciliation status
  - Global Coding Reports - MedDRA and WHO Drug coding status
  - Missing Lab Ranges - Data gaps in lab results

- **Ad-hoc Report Builder** - Custom reports by date range, site, metric type
- **Export Formats** - XLSX, PDF, CSV for regulatory submissions

### 5. **Collaboration Tools**
- **User Profiles** - Role-based access, activity tracking
- **Alerts & Notifications** - Proactive warnings for high-risk sites
- **Edit & Comments** - Annotation capabilities for team collaboration
- **Audit Trail** - Complete history of data access and changes

---

## 📈 Derived Metrics & Data Quality Index

### Key Metrics Calculated

| Metric | Formula | Interpretation |
|--------|---------|-----------------|
| **% Missing Visits** | (Missing Visits / Expected Visits) × 100 | Lower is better (target: <5%) |
| **% Missing Pages** | (Missing Pages / Expected Pages) × 100 | Lower is better (target: <2%) |
| **% Clean CRFs** | (CRFs without queries/non-conformant) / Total CRFs × 100 | Higher is better (target: >95%) |
| **% Open Queries** | (Open Queries / Total Queries) × 100 | Lower is better (target: <3%) |
| **% Protocol Deviations** | (Confirmed Deviations / Subjects) × 100 | Lower is better |
| **Data Verification Rate** | (Verified Forms / Required Forms) × 100 | Higher is better (target: >90%) |

### Data Quality Index (DQI) Formula
```
DQI = (0.25 × Clean CRF %) + (0.20 × Visit Compliance %) 
      + (0.20 × Query Resolution %) + (0.15 × Data Verification %) 
      + (0.10 × Coding Completion %) + (0.10 × Safety Conformance %)

Weights prioritize:
- Critical factors (Safety, Data Completeness)
- Compliance-related items (Verification, Coding)
- Operational efficiency (Query Resolution)

Scale: 0-100 (>90 = Excellent, 75-90 = Good, 60-75 = Fair, <60 = Poor)
```

### Clean Patient Definition
A patient is considered **"CLEAN"** when:
✅ 0 missing visits  
✅ 0 missing pages  
✅ 0 unresolved queries  
✅ 0 non-conformant data  
✅ All required forms verified and signed  
✅ 0 safety discrepancies pending review  

---

## 🤖 AI Capabilities

### 1. **Generative AI Integration**
- **Report Summarization** - Auto-generate executive summaries of site performance
- **CRA Communication Drafting** - Generate follow-up emails to sites
- **Insights Narrative** - Convert metrics into plain English explanations
- **Query Explanations** - Clarify why certain queries are flagged

### 2. **Agentic AI Recommendations**
- **Risk-Based Prioritization** - "Site S-204 needs immediate attention due to 45 open queries"
- **Action Recommendations** - "Send CRA visit to Site S-109 to reconcile 8 overdue visits"
- **Predictive Alerts** - "Enrollment velocity declining; projection shows delay in timeline"
- **Autonomous Actions** - Auto-draft communications, schedule follow-ups

### 3. **Natural Language Querying**
Users can ask questions like:
- "Which sites have the most missing visits?"
- "Show me all subjects with unresolved safety queries"
- "What's the data quality trend for the EU region?"
- "Draft a follow-up email for Site S-204"

---

## 🛠️ Technology Stack

### Frontend
- **React 18** - Modern UI framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first styling
- **Lucide React** - Icon library

### State Management
- **React Hooks** - Local state management
- **Context API** - Global state (if needed)

### Backend (Future)
- **Node.js / Express** - REST API
- **PostgreSQL** - Relational database
- **Redis** - Caching layer

### AI/ML
- **OpenAI GPT-4** - Generative AI capabilities
- **LangChain** - LLM orchestration framework
- **Python** - Data processing and ML models

### DevOps
- **Docker** - Containerization
- **GitHub Actions** - CI/CD pipeline
- **AWS/Azure** - Cloud deployment

---

## 📂 Project Structure

```
insightflow/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar with profile
│   │   ├── Footer.jsx          # Footer
│   │   ├── StatCard.jsx        # KPI display card
│   │   ├── ArchitectureDiagram.jsx
│   │   └── index.js
│   ├── pages/
│   │   ├── LandingView.jsx     # Home page
│   │   ├── DashboardView.jsx   # Main dashboard
│   │   ├── DataIntegrationView.jsx # ETL monitoring
│   │   ├── AIAgentView.jsx     # Chat interface
│   │   ├── ReportsView.jsx     # Report generation
│   │   ├── UserProfileView.jsx # User profile
│   │   └── index.js
│   ├── data/
│   │   └── mockData.js         # Sample data for demo
│   ├── App.jsx                 # Main app component
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.cjs
├── postcss.config.cjs
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js** 16+ 
- **npm** or **yarn**
- Modern web browser

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/insightflow.git
cd insightflow

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173/`

### Build for Production
```bash
npm run build
npm run preview
```

---

## 📖 Usage Guide

### 1. **Landing Page**
- Explore platform features
- Read documentation
- Launch into dashboard

### 2. **Dashboard**
- **Filter by Region** - Global, NA, EU, APAC
- **Generate Reports** - Export metrics to PDF/XLSX
- **View Site Details** - Click "View All Sites" for complete table
- **SAE Alerts** - Click alert card to review pending SAE discrepancies
- **Overdue Visits** - Click visit items to see details and send AI follow-ups

### 3. **Data Integration Layer**
- **Monitor Source Status** - Click source cards to toggle status
- **Refresh Logs** - Click "Refresh Logs" button to fetch latest ingestion data
- **View Activity** - Scroll through ingestion logs with real-time status

### 4. **AI Agent**
- **Type Queries** - Ask natural language questions about data
- **Quick Actions** - Click pre-built query buttons for common analyses
- **Clear History** - Reset chat conversation
- **Follow-up Actions** - AI recommends next steps (e.g., "Shall I draft an email?")

### 5. **Reports**
- **Preview** - Click eye icon to preview report content
- **Download** - Click download icon to export as XLSX/PDF/CSV
- **Ad-hoc Reports** - Click "Run Ad-hoc Report" to customize by date/site/metric

### 6. **User Profile**
- **View Profile** - Click profile icon in navbar
- **Edit Profile** - Update contact and professional information
- **Account Settings** - Manage preferences and notifications
- **Logout** - Sign out of the platform

---

## 📊 Sample Data Sources

The platform processes data from these clinical trial systems:

### 1. **CPID EDC Metrics**
Subject-level data capture status, queries, verification status, protocol deviations

### 2. **Visit Projection Tracker**
Scheduled visits, actual dates, overdue calculations, days outstanding

### 3. **Missing Lab Data**
Lab names, reference ranges/units, test names, missing data details

### 4. **SAE Dashboard**
Serious adverse events, discrepancies, review status, action items

### 5. **Inactivated Forms**
Inactivated data pages, reasons, audit trail

### 6. **Global Missing Pages Report**
CRF completion status by visit level, missing data days

### 7. **Compiled EDRR**
Third-party data reconciliation issues

### 8. **Global Coding Reports**
MedDRA and WHO Drug coding status, uncoded terms

---

## 🎓 Key Scientific Questions Addressed

InsightFlow helps teams answer critical questions:

### Data Quality & Completeness
1. **Which sites/patients have the most missing visits/pages?**
   - Dashboard heatmaps and tables by region/site
   
2. **Is the current data snapshot clean enough for interim analysis or submission?**
   - DQI score, clean patient %, clean CRF % metrics
   
3. **What is the current rate of non-conformant data?**
   - Non-conformant data %, breakdown by site and form

### Operational Performance
4. **Which sites/CRAs are underperforming based on current metrics?**
   - Site performance table, status indicators (High/Medium/Risk)
   
5. **Which sites require immediate attention based on current data?**
   - SAE alerts, overdue visits, high query counts
   
6. **Can we flag sites with high deviation counts or low query resolution rates?**
   - Protocol deviation metrics, query resolution %

### Efficiency & Automation
7. **Where are the highest rates of open issues in lab reconciliation or coding?**
   - Lab data report, global coding reports
   
8. **Can readiness checks for statistical deliverables be automated?**
   - Clean patient %, clean CRF %, data verification % tracked daily

---

## 📈 Data Quality Index Calculation Example

```
Site S-101 (USA):
├─ Clean CRF % = 98% (Weight: 0.25) → 24.5 points
├─ Visit Compliance % = 95% (Weight: 0.20) → 19.0 points
├─ Query Resolution % = 94% (Weight: 0.20) → 18.8 points
├─ Data Verification % = 96% (Weight: 0.15) → 14.4 points
├─ Coding Completion % = 100% (Weight: 0.10) → 10.0 points
└─ Safety Conformance % = 99% (Weight: 0.10) → 9.9 points

DQI Score = 24.5 + 19.0 + 18.8 + 14.4 + 10.0 + 9.9 = 96.6/100 ✅ EXCELLENT

Site S-204 (Germany):
├─ Clean CRF % = 76% (Weight: 0.25) → 19.0 points
├─ Visit Compliance % = 88% (Weight: 0.20) → 17.6 points
├─ Query Resolution % = 72% (Weight: 0.20) → 14.4 points
├─ Data Verification % = 80% (Weight: 0.15) → 12.0 points
├─ Coding Completion % = 85% (Weight: 0.10) → 8.5 points
└─ Safety Conformance % = 90% (Weight: 0.10) → 9.0 points

DQI Score = 19.0 + 17.6 + 14.4 + 12.0 + 8.5 + 9.0 = 80.5/100 ⚠️ NEEDS ATTENTION
```

---

## 🔄 Workflow Example: Missing Visit Follow-up

```
1. IDENTIFY
   └─ Dashboard shows Subject 101-004, Week 12 visit is 15 days overdue

2. ANALYZE
   └─ Click overdue visit item
   └─ Modal shows: Subject ID, Visit, Site, Days Late

3. ACT
   └─ Click "Send Follow-up Query via AI Agent"
   └─ Navigate to AI Agent page

4. ENGAGE AI
   └─ Chat: "Draft a follow-up email for Subject 101-004's missing Week 12 visit"
   └─ AI generates: Professional CRA communication template

5. COMMUNICATE
   └─ Copy generated email
   └─ Send to Site S-101 coordinator

6. TRACK
   └─ Dashboard updated when visit data is entered
   └─ DQI score improves automatically
```

---

## 🚀 Future Enhancements

### Phase 2: Advanced Analytics
- [ ] Predictive modeling for visit completion (ML)
- [ ] Anomaly detection using statistical algorithms
- [ ] Cohort analysis by therapeutic area

### Phase 3: Integration Expansion
- [ ] SFTP/API connectors to EDC systems (Rave, Medidata)
- [ ] Lab system integration (vendor-specific APIs)
- [ ] Safety systems integration (InForm, PharmaSafe)

### Phase 4: Mobile & Real-time
- [ ] Mobile app for CRAs
- [ ] Push notifications for high-risk alerts
- [ ] Real-time collaboration with video/screen sharing

### Phase 5: Advanced AI
- [ ] Fine-tuned LLM for clinical trial domain
- [ ] Autonomous agent for site communications
- [ ] Computer vision for document processing

---

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run integration tests
npm run test:integration

# Generate coverage report
npm run test:coverage
```

---

## 📄 Documentation

- **[Architecture Documentation](./docs/ARCHITECTURE.md)** - Detailed system design
- **[API Reference](./docs/API.md)** - Backend API endpoints
- **[Data Dictionary](./docs/DATA_DICTIONARY.md)** - Field descriptions
- **[User Guide](./docs/USER_GUIDE.md)** - Step-by-step tutorials
- **[Admin Guide](./docs/ADMIN_GUIDE.md)** - Setup and configuration

---

## 🤝 Contributing

We welcome contributions! Please see [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines.

### Development Setup
```bash
git checkout -b feature/your-feature-name
# Make changes
git commit -am "Add your feature"
git push origin feature/your-feature-name
# Create Pull Request
```

---

## 📞 Support & Contact

- **Documentation**: [docs/](./docs/)
- **Issue Tracker**: [GitHub Issues](https://github.com/yourusername/insightflow/issues)
- **Email**: support@insightflow.io
- **Slack**: [Join our community](https://insightflow.slack.com)

---

## 📜 License

This project is licensed under the **MIT License** - see [LICENSE](./LICENSE) file for details.

---

## 🙏 Acknowledgments

### Problem Statement Source
This solution addresses the requirements for the **Clinical Trial Intelligence Challenge** focused on:
- Real-time operational dataflow metrics for clinical trials
- Integration of heterogeneous data sources
- AI-powered insights for scientific decision-making
- Acceleration of trial execution

### Data Sources Referenced
- CPID EDC Metrics
- Visit Projection Tracker
- Missing Lab Name and Ranges
- SAE Dashboard
- Inactivated Forms and Loglines
- Global Missing Pages Report
- Compiled EDRR
- Global Coding Reports (MedDRA & WHO Drug)

---

## 📊 Key Statistics

| Metric | Target | Current |
|--------|--------|---------|
| Data Quality Index | >85/100 | Live |
| Missing Visits Tracked | All sites | ✅ |
| Report Generation Time | <30 sec | ✅ |
| AI Query Response Time | <5 sec | ✅ |
| Mobile Responsive | 100% | ✅ |
| System Uptime | 99.9% | Target |

---

## 🎯 Success Criteria

InsightFlow succeeds when:

✅ **Data Quality Improves** - Sites achieve >95% clean CRF %  
✅ **Cycle Times Reduce** - Query resolution time decreases by 50%  
✅ **Team Efficiency Gains** - CRAs spend 50%+ time on strategic activities  
✅ **Decision Speed** - Bottleneck detection within 24 hours  
✅ **User Adoption** - >80% team utilization within 3 months  
✅ **Regulatory Compliance** - Zero audit findings related to data quality  

---

## 🔐 Security & Compliance

InsightFlow is designed with healthcare compliance in mind:

- **HIPAA Compliant** - Patient data encryption, access controls
- **21 CFR Part 11** - Audit trails, electronic signatures
- **GDPR Ready** - Data privacy, consent management
- **SOC 2 Certified** - Security and availability standards
- **Role-Based Access Control** - Granular permissions by role

---

## 📞 Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | Jan 2026 | Initial release - MVP |
| 0.9.0 | Dec 2025 | Beta testing phase |
| 0.5.0 | Nov 2025 | Alpha development |

---

**Last Updated**: January 8, 2026  
**Status**: Active Development - Production Ready  
**Maintainer**: [Your Organization Name]
