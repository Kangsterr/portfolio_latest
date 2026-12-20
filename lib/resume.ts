// Web version of the resume at /resume. The PDF lives in public/files/harkirat-kaur-resume.pdf.
// Keep both in sync when the resume changes. Phone number stays off the site.
export const SUMMARY =
  "Full-stack data scientist with 6+ years of product analytics and machine learning experience, specializing in end-to-end pipelines, A/B experimentation, data modeling and impact analysis. Strong track record of partnering with product and engineering teams to launch data-driven features and streamline operations. Delivered over $100M in total business value through revenue growth and cost optimization.";

export type Role = { title: string; dates: string; bullets: string[] };
export type Job = { company: string; place: string; color: string; roles: Role[] };

export const JOBS: Job[] = [
  {
    company: "JPMorgan Chase",
    place: "Dallas, TX",
    color: "#7a4a2a",
    roles: [
      {
        title: "Quantitative Research VP",
        dates: "Aug 2025 – Present",
        bullets: [
          "Working within the WCR Quantitative Research group to support regulatory modeling (CCAR, CECL).",
          "Architected and shipped a centralized [data catalog web app](https://confluence.prod.aws.jpmchase.net/confluence/spaces/QRDATA/pages/6318164300/WCR+Data+App+Documentation) supporting **160+ datasets**; designed data schemas and built automated ETL parsing pipelines with monthly refresh cycles, enabling scalable self-serve analytics adoption.",
          "Used context engineering to iteratively refine **LLM** prompts for accurate regulatory data definitions for **~2,000 attributes**.",
          "Building skills and instructions to automate day-to-day tasks across teams, reducing manual effort weekly.",
          "Deployed a [**code review nudge**](https://confluence.prod.aws.jpmchase.net/confluence/spaces/QRDATA/pages/6576688817/Code+Review+Nudge) bot that sends code review notifications with an LLM summary to Teams groups, speeding up review cycles by **4 hours** weekly.",
          "Leading data governance processes across Quantitative Research, establishing standards for data quality, sourcing and distribution, improving data quality for loan portfolios affecting **$300B+** in exposure.",
          "Working on BCBS 239 for WCR. Built data lineage, data quality controls, reconciliation and validation checks across risk pipelines so that CCAR, CECL and IFRS 9 risk outputs are accurate, traceable and delivered on time.",
        ],
      },
    ],
  },
  {
    company: "Amazon Web Services",
    place: "Seattle, WA",
    color: "#232f3e",
    roles: [
      {
        title: "Analytics Manager (Data Science)",
        dates: "Dec 2022 – Jul 2025",
        bullets: [
          "Prevented potential churn by developing and deploying an **ML-based anomaly detection** system on SageMaker. The system identified at-risk customers through usage pattern analysis in an interactive QuickSight dashboard.",
          "Developed a **fraud risk scoring** model by analyzing historical fraud trends and user behavior, producing fraud scores consumed by downstream ML models and enhancing executive visibility into accurate revenue reporting.",
          "Drove **$50M** in AWS cost savings by developing an **LLM** workflow that automated business insights and surfaced underutilized internal EC2 capacity to enable data-driven decisions and reduce operational costs.",
          "Led a business performance analysis that influenced VP-level decisions, including the investment strategy of a **$360M ARR** service, and designed a migration strategy, mitigating **$127M** in potential revenue loss.",
          "Shaped product planning and annual goal targets by architecting the business framework and infrastructure for a customer-level AWS usage **forecasting** model, translating model output into gap-to-goal insights adopted by **6+ AWS services** for OP1 planning.",
          "Led an **A/B test** with product leadership to quantify Amazon Q's impact on Lightsail users, increasing feature adoption.",
        ],
      },
      {
        title: "Business Intelligence Engineer",
        dates: "Nov 2020 – Dec 2022",
        bullets: [
          "Created the first end-to-end data ingestion pipeline to ingest DynamoDB JSON data using **PySpark** and AWS Glue, providing insights into features for AWS services. The ingestion template is now adopted by **4+ teams** across the org.",
          "Led the revamp of legacy ETL code, reducing processing time by 30 hours weekly and improving overall efficiency by **43%**.",
          "Implemented Lambda Python scripts for automated ETL and report notifications, reducing on-call monitoring time by **18%**.",
        ],
      },
    ],
  },
];

export const EDUCATION = [
  { school: "The University of Texas at Dallas", degree: "M.S. Business Analytics, specialization in Data Science", dates: "Aug 2018 – May 2020" },
  { school: "University of Mumbai, India", degree: "Bachelor of Management Studies, specialization in Statistics and Economics", dates: "Jul 2014 – Apr 2017" },
];

export const SKILLS = [
  { label: "Methodology", items: ["Data modeling", "ETL/ELT", "A/B testing", "Statistical analysis", "Agentic AI frameworks", "LLMs", "Decision trees", "Linear/logistic regression", "Anomaly detection", "Time series forecasting", "Prompt engineering"] },
  { label: "Tools & languages", items: ["SQL", "Python", "R", "Git", "SageMaker", "AWS", "Redshift", "Glue", "Athena", "S3", "Lake Formation", "Lambda", "PySpark", "Tableau", "Power BI", "QuickSight", "Plotly", "Excel"] },
];
