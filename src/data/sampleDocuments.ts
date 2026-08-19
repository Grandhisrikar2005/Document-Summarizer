import { SampleDocument } from '../types';

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-tech-spec',
    title: 'Cloud Distributed Microservices Architecture Spec',
    category: 'Engineering & Tech',
    description: 'Technical architecture document detailing event-driven streaming, caching layers, and SLA targets.',
    fileName: 'Microservices_Architecture_Spec_v2.4.pdf',
    mimeType: 'application/pdf',
    content: `# Technical Specification: Next-Generation Real-Time Event Processing Architecture
**Author:** Senior Cloud Platform Architect (Data & Infrastructure)
**Version:** 2.4 | **Status:** Under Review | **Target Deployment:** Q4 2026

## 1. Executive Overview & Problem Statement
Our current monolithic ingestion pipeline processes 12,000 transactions per second (TPS) during peak loads, but exhibits unacceptable latency spikes (p99 > 850ms) and high memory saturation on database cluster instances. As customer adoption grows by an estimated 140% year-over-year, the system must scale horizontally to handle 85,000 TPS with p99 latency guaranteed under 65ms, while maintaining strict zero-data-loss guarantees and 99.995% uptime.

## 2. Architectural Design & Core Components
The proposed architecture migrates batch processing to an asynchronous, event-driven reactive microservices model.

### 2.1 Ingestion & Message Broker Layer
- **Apache Kafka Cluster:** Deployed across 3 Availability Zones with a replication factor of 3 and min-insync replicas set to 2.
- **Partitioning Strategy:** Partitioned by \`tenant_id\` and \`customer_hash\` to preserve deterministic ordering while preventing hot partition hotspots.
- **Throughput Target:** 150MB/sec sustained ingestion bandwidth.

### 2.2 In-Memory Caching & State Management
- **Redis Enterprise Cluster:** Multi-master deployment with sub-millisecond read latency.
- **Cache Eviction Policy:** LFU (Least Frequently Used) with dynamic TTL adjustments based on predictive access patterns.
- **Estimated Cache Hit Ratio:** 94.2% based on staging replay simulation.

### 2.3 Persistence & Storage Layer
- **PostgreSQL Read Replicas:** Primary-secondary setup with streaming logical replication for transactional consistency.
- **Cold Storage Tier:** S3 Intelligent-Tiering with Parquet columnar compression for analytics queries, reducing AWS storage expenses by 42%.

## 3. Key Risks & Mitigation Plans
1. **Network Partitioning (Split-Brain Risk):** Mitigated by Raft consensus protocol and automated leader re-election with 3-second quorum timeouts.
2. **Schema Drift:** Enforced Apache Avro schemas registered in Schema Registry with strict backward and forward compatibility checks in the CI/CD pipeline.
3. **Out-of-Memory (OOM) Crashes during Surge:** Implemented dynamic token bucket rate limiters at the edge API Gateway.

## 4. Action Items & Timeline
- [ ] Finalize benchmark tests on 5-node Kafka broker cluster — **Lead: Alex Chen (DevOps)** — *Deadline: Sept 12*
- [ ] Complete database migration rollback runbook — **Lead: Priya Patel (Database Admin)** — *Deadline: Sept 18*
- [ ] Conduct end-to-end security penetration testing & SOC2 compliance audit — **Lead: Marcus Vance (Security)** — *Deadline: Oct 02*
- [ ] Execute Canary deployment in Region US-East-1 — **Lead: Architecture Board** — *Deadline: Oct 20*`,
  },
  {
    id: 'sample-quarterly-report',
    title: 'Q3 Enterprise Financial & SaaS Growth Report',
    category: 'Finance & Business',
    description: 'Executive quarterly performance summary covering revenue metrics, churn, and enterprise sales pipeline.',
    fileName: 'Q3_Financial_Performance_Summary.pdf',
    mimeType: 'application/pdf',
    content: `# Q3 2026 Executive Financial Performance & Strategic Growth Review
**Presented by:** Chief Financial Officer & VP of Growth
**Date:** August 15, 2026 | **Audience:** Board of Directors & Investors

## 1. Key Financial Highlights & Metrics
- **Annual Recurring Revenue (ARR):** Reached $48.6 Million, representing a 34.5% year-over-year increase ($36.2M in Q3 2025).
- **Net Revenue Retention (NRR):** Improved from 116% to 124%, driven by rapid expansion in enterprise tier add-ons.
- **Gross Margin:** 78.4% (up 220 basis points from previous quarter), reflecting optimizations in cloud compute unit economics.
- **Operating Cash Flow:** Positive $4.2 Million, marking the second consecutive quarter of free cash flow sustainability.
- **Customer Acquisition Cost (CAC) Payback:** Reduced from 14.2 months to 9.8 months through product-led inbound channels.
- **Gross Revenue Churn:** 1.8% per quarter, well below SaaS industry benchmark of 3.2%.

## 2. Regional Breakdown & Segment Analysis
- **North America:** $29.8M ARR (61.3% of total revenue) — Growth slowed slightly to 22% YoY due to enterprise procurement scrutiny.
- **EMEA (Europe, Middle East, Africa):** $13.2M ARR (27.2% of total) — Outperformed expectations with 48% YoY growth, driven by financial services customers in the UK and Germany.
- **APAC (Asia-Pacific):** $5.6M ARR (11.5% of total) — Emerging high-velocity market; launched new local data sovereignty cloud pod in Tokyo.

## 3. Headwinds & Operational Challenges
1. **Longer Enterprise Sales Cycles:** Average deal closing cycles lengthened from 54 days to 79 days for contracts exceeding $100,000 ACV.
2. **Talent Acquisition Costs:** Engineering hiring in AI infrastructure remains competitive, resulting in a 12% compensation premium over original FY26 budget projections.

## 4. Strategic Directives for Q4 2026
- Expand outbound SDR team targeting Fortune 500 healthcare and fintech verticals.
- Launch automated self-serve compliance module to accelerate enterprise procurement reviews.
- Prepare audited FY26 annual forecast for December Board meeting.`,
  },
  {
    id: 'sample-scanned-meeting',
    title: 'Scanned Product Board Meeting Minutes & Decisions',
    category: 'Product & Operations',
    description: 'OCR transcript of a handwritten/scanned cross-functional product roadmap and launch readiness meeting.',
    fileName: 'Scanned_Product_Strategy_Meeting_Notes.png',
    mimeType: 'image/png',
    content: `[OCR Scanned Document - Meeting Minutes]
PROJECT TITAN - CROSS-FUNCTIONAL PRODUCT COUNCIL
Date: August 12, 2026 | Location: Conference Room 4B / Hybrid
Attendees: Sarah Connor (Head of Product), Dave Miller (Engineering VP), Lisa Wong (Design Director), Kevin Ross (Marketing VP), Elena Rostova (Legal Counsel)

MEETING AGENDA & DISCUSSIONS:
1. Q4 Feature Prioritization:
- Mobile App Redesign: Lisa presented UX test results (n=45 users). Task completion speed increased by 38% with the new bottom-sheet navigation. Decision: Greenlit for Q4 release.
- Real-time Collaboration Engine: Engineering flagged that supporting offline conflicts requires additional 3 weeks of testing. Decision: Push public beta from October 1 to November 15.

2. Pricing Tier Adjustments:
- Plan to introduce a "Pro Creator" tier at $29/mo to bridge the gap between Free ($0) and Enterprise ($99/seat).
- Marketing projections anticipate 18,000 upgrades within the first 60 days of launch.
- Elena (Legal) noted that EU VAT handling requires updating billing sub-processors in terms of service before release.

3. Customer Feedback on v3.2 Release:
- Positive sentiment on AI summary assistant tool (89% approval rating in NPS survey).
- Main user complaint: Lack of direct export to Markdown and PDF formats.

KEY ACTION ITEMS & OWNERS:
1. Lisa Wong (Design): Deliver final mobile dark mode design tokens to mobile team by Aug 25.
2. Dave Miller (Engineering): Allocate 2 additional backend engineers to offline sync conflict resolution by Aug 20.
3. Elena Rostova (Legal): Complete updated ToS and Data Processing Addendum (DPA) by Sept 05.
4. Kevin Ross (Marketing): Finalize early bird launch email campaign copy and landing page by Sept 15.`,
  },
  {
    id: 'sample-research-paper',
    title: 'Medical AI: Multimodal LLMs in Diagnostic Pathology',
    category: 'Healthcare & Research',
    description: 'Academic research paper abstract and methodology analyzing vision-language models in clinical histology.',
    fileName: 'Multimodal_AI_Clinical_Pathology_Study.pdf',
    mimeType: 'application/pdf',
    content: `# Evaluating Multimodal Large Language Models for Zero-Shot Histopathology Classification and Diagnostic Triage
**Journal of Computational Biomedicine** | **Peer-Reviewed Article**
**Authors:** Dr. Aris Thorne, Ph.D., Dr. Mei-Ling Zhou, M.D., Dr. Jonathan Vance, Ph.D.
**Affiliation:** Center for Translational Artificial Intelligence in Medicine

## Abstract
Accurate histological assessment of whole-slide biopsy images (WSIs) remains a fundamental pillar of oncology diagnosis. However, human pathologist workload and inter-observer variability present significant diagnostic bottlenecks. In this multi-center retrospective study, we benchmarked state-of-the-art multimodal vision-language models (VLMs) across a curated dataset of 14,820 annotated gigapixel biopsy slides representing 8 distinct solid tumor types.

## Key Findings & Quantitative Results
- **Diagnostic Accuracy:** The multimodal model achieved an Area Under the Receiver Operating Characteristic curve (AUROC) of 0.962 (95% CI: 0.954-0.970) in differentiating malignant vs. benign tissue specimens, matching the diagnostic consensus of senior board-certified pathologists.
- **Subtyping Precision:** Zero-shot subtyping accuracy reached 91.4% in non-small cell lung cancer (NSCLC) adenocarcinomas vs. squamous cell carcinomas without fine-tuning on domain-specific histological datasets.
- **Triage Efficiency:** Implementing the AI triage pipeline reduced average slide review time from 18.4 minutes to 6.2 minutes per case (a 66.3% reduction in turnaround time).

## Limitations & Ethical Considerations
1. **Artifact Sensitivity:** Model performance deteriorated by 14.8% on slides with severe tissue folding or staining batch variations.
2. **Hallucination Risk:** In rare necrotic tissue presentations (under 2% of samples), the model generated overconfident speculative classifications without signaling uncertainty.
3. **Regulatory Requirements:** Clinical integration mandates human-in-the-loop validation and prospective FDA 510(k) clearance before standalone deployment.

## Conclusion
Vision-language AI models demonstrate robust zero-shot generalization in diagnostic pathology, offering substantial promise as second-reader decision support systems. Future research will focus on uncertainty quantification algorithms and domain-adapted color normalization.`,
  },
];
