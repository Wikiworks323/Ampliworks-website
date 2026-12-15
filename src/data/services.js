import tower from "../img/opt/tower.jpg";
import cityDusk from "../img/opt/city-dusk.jpg";
import teamScreens from "../img/opt/team-screens.jpg";
import cityNight from "../img/opt/city-night.jpg";
import workshop from "../img/opt/workshop.jpg";
import techNight from "../img/opt/tech-night.jpg";
import developer from "../img/opt/developer.jpg";
import people from "../img/opt/people.jpg";
import meeting from "../img/opt/meeting.jpg";
import analyticsDesk from "../img/opt/analytics-desk.jpg";

// Content adapted from onusworks.ai (sister company) and rebranded for AmpliWorks.
// Onusworks copy errors were corrected and client-specific figures softened;
// see CONTENT_CHANGES.md for the full list.
export const services = [
  {
    slug: "sap",
    path: "/solutions",
    nav: "SAP",
    group: "platforms",
    lead: "Accelerate and transform your business with our expertise in",
    title: "SAP services",
    image: tower,
    teaser: "Expertise in SAP services",
    highlights: [
      "Comprehensive SAP solutions tailored to your business needs.",
      "Seamless integration for optimized business processes.",
      "Unlocking the full potential of your SAP ecosystem.",
    ],
    blocks: [
      {
        title: "SAP S/4HANA transformation",
        body: "Transform your business with a seamless migration to SAP S/4HANA, enabling real-time data processing, automation and operational efficiency. Our expertise ensures a smooth transition, minimizing disruptions and maximizing ROI.",
        benefits: [
          "Streamline operations with a future-ready ERP system.",
          "Enhance decision-making with real-time insights.",
          "Drive digital transformation and business growth.",
          "Accelerated migration from SAP ECC to S/4HANA.",
        ],
      },
      {
        title: "RISE with SAP and cloud migrations",
        body: "Accelerate your cloud transformation journey with RISE with SAP, a tailored approach to scalability, flexibility and cost efficiency. We deliver end-to-end cloud solutions that align with your business objectives.",
        benefits: [
          "Optimize performance and security with seamless cloud migration.",
          "Future-proof your enterprise with a cloud-first strategy.",
          "Drive innovation and resilience in a dynamic market.",
        ],
      },
      {
        title: "SAP Business Technology Platform",
        body: "Unlock the power of data, AI and automation with SAP Business Technology Platform, a unified digital foundation for innovation and agility. Our team delivers intelligent enterprise solutions that drive operational excellence.",
        benefits: [
          "Integrate analytics, machine learning and cloud-based applications.",
          "Optimize workflows and streamline business processes.",
          "Gain a competitive edge with advanced insights.",
        ],
      },
      {
        title: "SAP procurement and spend management",
        body: "Optimize procurement and spend management with SAP's intelligent solutions, ensuring transparency, efficiency and cost savings. We help you achieve sustainable cost savings and enhance financial performance.",
        benefits: [
          "Streamline supplier management and reduce costs.",
          "Mitigate risks and enforce compliance.",
          "Improve procurement decision-making.",
        ],
      },
      {
        title: "SAP Digital Supply Chain",
        body: "Enhance supply chain agility and resilience with SAP Digital Supply Chain solutions, powered by real-time data and AI-driven insights. Our expertise ensures seamless operations and long-term success.",
        benefits: [
          "Optimize logistics, inventory management and demand forecasting.",
          "Improve collaboration across the supply network.",
          "Drive efficiency and meet evolving customer demands.",
        ],
      },
    ],
  },
  {
    slug: "oracle",
    path: "/oracleSolutions",
    nav: "Oracle",
    group: "platforms",
    lead: "Unlock greater business potential with our",
    title: "Oracle services",
    image: cityDusk,
    teaser: "Premier Oracle services",
    highlights: [
      "Customized Oracle implementations for smarter operations.",
      "Accelerating business growth with cutting-edge Oracle solutions.",
      "Ensuring seamless Oracle upgrades and ongoing support.",
    ],
    blocks: [
      {
        title: "Oracle Cloud Applications (Fusion ERP, HCM, CX)",
        body: "Run finance, people and customer operations on Oracle Fusion Cloud. We plan, configure and roll out ERP, HCM and CX applications so you gain real-time data, built-in automation and quarterly innovation without disrupting the business.",
        benefits: [
          "Streamline operations with scalable, intelligent cloud applications.",
          "Enhance workforce management and customer engagement.",
          "Future-proof your business with Oracle's cutting-edge technology.",
        ],
      },
      {
        title: "Oracle EBS (implementation, optimization and support)",
        body: "Unlock the full potential of Oracle E-Business Suite with our end-to-end services, from implementation to ongoing support. We deliver tailored solutions that align with your business goals, ensuring long-term success.",
        benefits: [
          "Optimize business processes and system performance.",
          "Ensure seamless integration and scalability.",
          "Drive efficiency with expert guidance and support.",
        ],
      },
      {
        title: "Custom application development (Oracle APEX and omni-channel mobile apps)",
        body: "Leverage Oracle APEX and modern mobile technologies to build scalable, secure and high-performance applications tailored to your business needs. Our team delivers robust, future-ready solutions that empower your business to grow and thrive.",
        benefits: [
          "Streamline operations with custom-built applications.",
          "Enable omni-channel accessibility for seamless user experiences.",
          "Drive innovation with cutting-edge technology.",
        ],
      },
      {
        title: "Business intelligence and analytics (Oracle Analytics Cloud, BI, Hyperion)",
        body: "Turn data into actionable insights with Oracle's advanced analytics and BI solutions, empowering your business with real-time reporting and predictive analytics.",
        benefits: [
          "Improve decision-making with intuitive dashboards and AI-driven insights.",
          "Optimize financial planning and business strategy.",
          "Gain a competitive edge with a data-driven approach.",
        ],
      },
      {
        title: "Oracle Cloud Infrastructure (OCI)",
        body: "Harness the power of Oracle Cloud Infrastructure to drive high-performance, secure and scalable cloud operations. Our team ensures a seamless transition to OCI, enabling you to focus on innovation and growth.",
        benefits: [
          "Run critical workloads on secure, high-performance infrastructure.",
          "Future-proof your IT landscape with next-generation cloud capabilities.",
          "Achieve maximum efficiency with expert migration and management.",
        ],
      },
    ],
  },
  {
    slug: "microsoft",
    path: "/microsoftSolutions",
    nav: "Microsoft",
    group: "platforms",
    lead: "Enhance efficiency with our",
    title: "Microsoft Dynamics 365 services",
    image: teamScreens,
    teaser: "Specialized Microsoft Dynamics 365 services",
    highlights: [
      "Driving efficiency through Dynamics 365 implementation and support.",
      "Advanced customization for enhanced business productivity.",
      "Transforming workflows with Dynamics 365 cloud solutions.",
    ],
    blocks: [
      {
        title: "Dynamics 365 Finance and Operations (ERP)",
        body: "Transform your financial and operational processes with Dynamics 365 Finance and Operations, a cloud-based ERP solution designed for agility and scalability. Gain real-time visibility into your business operations, streamline workflows and enhance decision-making with AI-driven insights. Our certified experts ensure seamless implementation, integration and ongoing support, helping you maximize ROI.",
        benefits: [
          "Automate financial reporting and ensure compliance with built-in analytics.",
          "Optimize asset management and operational efficiency.",
          "Drive business agility with a scalable, intelligent platform.",
        ],
      },
      {
        title: "Dynamics 365 Customer Engagement (CRM)",
        body: "Elevate customer relationships with Dynamics 365 Customer Engagement, a CRM solution that delivers personalized, data-driven experiences across sales, marketing and service. We tailor CRM solutions to your business needs, ensuring rapid adoption and measurable results.",
        benefits: [
          "Leverage AI-driven insights to improve customer retention and engagement.",
          "Streamline customer data management for seamless interactions.",
          "Enhance sales productivity and marketing effectiveness.",
        ],
      },
      {
        title: "Microsoft Power Platform",
        body: "Empower your business with the Power Platform, a suite of low-code tools for app development, workflow automation and advanced analytics. Our team delivers tailored solutions that enhance productivity, reduce costs and accelerate digital transformation.",
        benefits: [
          "Build custom applications with Power Apps and automate processes with Power Automate.",
          "Unlock actionable insights with Power BI and integrate data across systems.",
          "Drive innovation with no-code and low-code solutions.",
        ],
      },
      {
        title: "Dynamics 365 Supply Chain Management",
        body: "Build a resilient, agile supply chain with Dynamics 365 Supply Chain Management, powered by real-time AI insights and automation. Our expertise ensures a seamless implementation, enabling operational excellence and customer satisfaction.",
        benefits: [
          "Optimize inventory, demand forecasting and logistics.",
          "Automate warehouse and production processes to reduce costs.",
          "Enhance fulfillment speed and adapt to market changes.",
        ],
      },
    ],
  },
  {
    slug: "snowflake",
    path: "/snoSolutions",
    nav: "Snowflake",
    group: "platforms",
    lead: "Unleash business agility and insight with our expertise in",
    title: "Snowflake services",
    image: cityNight,
    teaser: "Proficient in Snowflake services",
    highlights: [
      "Comprehensive Snowflake solutions tailored to your data needs.",
      "Seamless integration across clouds and systems for a unified data strategy.",
      "Unlocking the full potential of your Snowflake ecosystem: secure, scalable and future-ready.",
    ],
    blocks: [
      {
        title: "Snowflake Data Cloud transformation",
        body: "Modernize your data strategy with Snowflake's unified platform, built for scale, speed and collaboration. Our teams ensure a seamless migration, enabling secure multi-cloud data management, real-time analytics and effortless scalability, so you can unlock hidden value across your business.",
        benefits: [
          "Simplify data architecture with a single, elastic platform.",
          "Enable real-time, cross-functional analytics for faster decisions.",
          "Achieve cost efficiencies with on-demand compute and storage.",
        ],
      },
      {
        title: "Snowflake AI and ML workbench",
        body: "Turn your data into actionable intelligence with integrated AI and machine learning. From predictive models to generative insights, we operationalize AI directly within Snowflake using native capabilities like Snowpark, with ML pipelines in your preferred frameworks. Build, train and deploy models without moving data.",
        benefits: [
          "Accelerate innovation by embedding ML directly into your data ecosystem.",
          "Democratize AI with collaborative, secure model development.",
          "Drive intelligent automation and personalized experiences.",
        ],
      },
      {
        title: "Data sharing and collaboration",
        body: "Maximize ecosystem value with secure, governed data sharing across partners, customers and marketplaces. Use Snowflake's native sharing and marketplace capabilities to monetize data assets, co-create value with partners and power new business models, all with strict governance and security.",
        benefits: [
          "Expand revenue streams with data-as-a-service initiatives.",
          "Enhance partner ecosystems through governed collaboration.",
          "Unlock new insights from enriched third-party datasets.",
        ],
      },
      {
        title: "Financial and operational analytics on Snowflake",
        body: "Elevate finance, procurement and operations with unified data insights. Build dashboards and predictive models across your ERP, CRM and supply chain systems, all within Snowflake. We connect disparate data sources so CFOs and COOs can make confident, data-driven decisions.",
        benefits: [
          "Streamline reporting cycles and eliminate data silos.",
          "Forecast financial and operational outcomes with precision.",
          "Improve working capital and operational efficiency.",
        ],
      },
      {
        title: "Industry-specific solutions on Snowflake",
        body: "Tailored data cloud use cases for banking, retail, manufacturing and more. Whether it's risk analytics for banks, real-time personalization for retailers or digital twin scenarios for manufacturers, we architect Snowflake solutions that drive domain-specific impact and measurable ROI.",
        benefits: [
          "Implement industry blueprints proven to accelerate outcomes.",
          "Integrate with vertical data sources and IoT streams.",
          "Stay compliant with regulatory and security mandates.",
        ],
      },
    ],
  },
  {
    slug: "ukg",
    path: "/ukgSolutions",
    nav: "UKG / Kronos",
    short: "UKG",
    group: "hr",
    lead: "As a UKG partner, we deliver end-to-end",
    title: "UKG/Kronos services",
    image: meeting,
    teaser: "Services for UKG/Kronos",
    highlights: [
      "End-to-end services for UKG/Kronos since 2013.",
      "Complete CWFM and WFM solutions.",
      "200k+ satisfied users.",
    ],
    intro: [
      "AmpliWorks has provided end-to-end services for UKG/Kronos workforce management (WFM) solutions since 2013, for many satisfied customers and more than 200,000 users. UKG/Kronos offers one of the industry's most powerful workforce management tools to manage and engage your entire workforce.",
    ],
    blocks: [
      {
        title: "End-to-end UKG/Kronos services",
        body: "As a UKG partner, we cover the full lifecycle: consulting, implementation, integration, cloud migration, customization, support and user training. Our HR domain experts bring industry-specific best practices for manufacturing, healthcare, retail, hospitality, services and distribution.",
        benefits: [
          "One team from first workshop to ongoing support.",
          "HR domain expertise alongside UKG product depth.",
          "Proven delivery at enterprise scale.",
        ],
      },
      {
        title: "Complete CWFM and WFM solutions",
        body: "UKG fully automates punch-to-pay, with AI-powered recommendations for leave planning, alternate workman allocation and scheduling, contactless and geo-tracked time and attendance, and real-time operational visibility. We implement it for permanent and contract workforces, including statutory compliance reporting.",
        benefits: [
          "Automate punch-to-pay for factory, office, warehouse and field employees.",
          "Keep contract labor compliant with complete CWFM solutions.",
          "See attendance, overtime and labor costs in real time.",
        ],
      },
      {
        title: "Accelerated implementation and integration",
        body: "Our HR domain and UKG solution experts implement WFM solutions in an accelerated manner with minimum customization, using industry-specific best practices. We integrate seamlessly with SAP, Oracle and other third-party ERP and HCM systems.",
        benefits: [
          "Faster go-live with fewer customizations.",
          "Industry best practices built in from day one.",
          "Clean integration with your ERP and payroll.",
        ],
        tech: ["Dell Boomi", "WIM", "SAP HANA Cloud", "SAP CPI"],
      },
    ],
  },
  {
    slug: "successfactors",
    path: "/successFactors",
    nav: "SAP SuccessFactors",
    short: "SuccessFactors",
    group: "hr",
    lead: "Create, transform and sustain your HR landscape with",
    title: "SAP SuccessFactors services",
    image: analyticsDesk,
    teaser: "Services for SAP SuccessFactors",
    highlights: [
      "Implementation and rollouts across core SuccessFactors modules.",
      "Integration with SAP Payroll, UKG and other systems.",
      "Development, maintenance, migration and cloud enablement.",
    ],
    intro: [
      "AmpliWorks provides services across the application lifecycle of SAP SuccessFactors. We enable you to create, transform and sustain your SuccessFactors landscape to meet business objectives and engage your workforce.",
    ],
    blocks: [
      {
        title: "Implementation and rollouts",
        body: "Our consultants run requirements workshops, showcase standard SuccessFactors capabilities and prepare fit-gap analysis, then deliver end-to-end implementations and rollouts that align with your HR processes and product strategy.",
        benefits: [
          "Solutions built on standard modules, so upgrades stay simple.",
          "A clear fit-gap analysis before the build starts.",
          "Rollouts that scale across business units and locations.",
        ],
        tech: ["Employee Central", "Recruiting (RCM/RMK)", "Performance and Goals", "Learning (LMS)", "Onboarding 2.0"],
      },
      {
        title: "SuccessFactors integration",
        body: "We connect SuccessFactors with SAP Payroll, UKG and the rest of your landscape, using productized integrations where they exist and custom integration where they don't.",
        benefits: [
          "Integration with SAP Payroll and UKG workforce management.",
          "Productized integrations first, custom only where needed.",
          "Reliable data flow between HR, payroll and ERP.",
        ],
        tech: ["SAP Integration Suite (CPI)", "Dell Boomi", "SAP Payroll", "UKG"],
      },
      {
        title: "Lifecycle services",
        body: "From development and maintenance to modernization, migration, cloud enablement and consulting, we keep your SuccessFactors landscape in step with the business.",
        benefits: [
          "Migrate and modernize existing HR landscapes to the cloud.",
          "Support and enhance your system as the business grows.",
          "Consulting from HR domain experts.",
        ],
      },
    ],
  },
  {
    slug: "hcm",
    path: "/hcmSolutions",
    nav: "Human Capital Management",
    short: "HCM",
    group: "hr",
    lead: "Transform your workforce with end-to-end",
    title: "HCM services",
    image: people,
    teaser: "HCM transformation",
    highlights: [
      "Oracle HCM Cloud, from consulting to user training.",
      "HCM insights powered by Power BI.",
      "Workforce onboarding and compliance with VYN by Wikiworks.",
    ],
    intro: [
      "AmpliWorks is focused on the transformation of Human Capital Management, serving clients on UKG/Kronos, SAP SuccessFactors and Oracle HCM. With deep expertise across manufacturing, healthcare, retail, hospitality, services and distribution, our services span consulting, implementation, integration, cloud migration, customization, support and user training.",
    ],
    blocks: [
      {
        title: "Oracle HCM Cloud",
        body: "Bring core HR, talent and payroll onto Oracle HCM Cloud with a partner that knows both the technology and the HR processes behind it, from consulting and configuration to integration, user training and support.",
        benefits: [
          "Unify core HR, talent and payroll on one cloud platform.",
          "Integrate with finance, ERP and third-party systems.",
          "Drive adoption with hands-on user training.",
        ],
      },
      {
        title: "HCM insights with Power BI",
        body: "Turn HR data into decisions. We build Power BI analytics on top of your HCM systems so leaders see headcount, attendance, overtime and compliance in one place.",
        benefits: [
          "Track workforce costs and productivity in real time.",
          "Spot attendance and compliance risks early.",
          "Give HR and operations a single source of truth.",
        ],
      },
      {
        title: "VYN by Wikiworks",
        body: "As an authorized implementation partner of VYN by Wikiworks, we deliver virtual workforce onboarding and labor compliance, from configuration to rollout.",
        benefits: [
          "End-to-end implementation.",
          "Customization and configuration.",
          "Ongoing support and training.",
        ],
      },
    ],
  },
  {
    slug: "analytics",
    path: "/aspSolutions",
    nav: "Analytics",
    group: "more",
    lead: "Driving results with innovative analytics",
    title: "Analytics services",
    image: workshop,
    teaser: "Analytics services portfolio",
    highlights: [
      "Analytics is more than dashboards: faster decisions, leaner operations and smarter growth.",
    ],
    intro: [
      "At AmpliWorks, we believe analytics is more than dashboards. It's about outcomes: faster decisions, leaner operations and smarter growth.",
      "We work with data-rich enterprises to help them make sense of it all. Whether it's optimizing supply chains, detecting financial leakage or uncovering customer behavior, we bring the tools, methods and mindset to help you act faster, with confidence.",
    ],
    blocks: [
      {
        title: "Outcomes we design for",
        body: "We embed analytics at the core of how your teams work, so results show up in operations, not just in reports.",
        benefits: [
          "Shorter decision cycles across regional operations.",
          "Faster reporting once legacy systems are unified.",
          "Real-time margin visibility that exposes cost leakage.",
          "Accurate inventory across complex, multi-country warehousing.",
        ],
      },
      {
        title: "Built for complexity, delivered with clarity",
        body: "Modern enterprises run on complex ecosystems. Our analytics solutions cut through the noise and deliver what matters: insight, speed and control. Backed by certified analytics experts and deep industry knowledge, we turn complexity into clarity so your teams can act faster and smarter.",
        benefits: [
          "Data harmonization across platforms: ERP, MES, CRM and legacy apps.",
          "Self-service insights for non-technical users.",
          "Predictive models that reduce firefighting and improve planning.",
          "Security, governance and performance built into every solution.",
        ],
      },
      {
        title: "Why enterprises trust us",
        body: "Every engagement starts with the business problem and ends with insight people use.",
        benefits: [
          "We start with the business need, whether that's churn, cost overruns or compliance blind spots.",
          "We deliver end to end, not just dashboards. From raw data to executive insight, we own the full picture.",
          "We engineer for scale. Whether you run 10 sites or 100, our analytics flex with you securely, reliably and fast.",
          "We've done this before, for manufacturers and BFSI clients building real-time insight engines.",
        ],
      },
    ],
    closing: {
      title: "Let's create impact, not just reports",
      body: "Your data holds answers. We help you find them faster. If you want to move faster, improve margins and build a more responsive business, we'd love to show you what's possible.",
    },
  },
  {
    slug: "ai",
    path: "/aiSolutions",
    nav: "Artificial intelligence",
    group: "more",
    lead: "Transform manufacturing and BFSI operations with AI-driven innovation",
    title: "Artificial intelligence solutions",
    image: techNight,
    teaser: "Artificial intelligence solutions",
    highlights: [
      "Predictive maintenance, quality control, cybersecurity, supply chain and customer experience.",
    ],
    blocks: [
      {
        title: "Predictive maintenance: prevent downtime, maximize equipment efficiency",
        body: "Eliminate costly disruptions with AI-powered predictive maintenance. Our models analyze machine performance data and detect early warning signs of failure before breakdowns happen.",
        benefits: [
          "Less unplanned downtime, keeping production running smoothly.",
          "Longer asset life through proactive maintenance scheduling.",
          "Better IT infrastructure uptime, with fewer service disruptions.",
        ],
        tech: ["TensorFlow", "PyTorch", "Azure Machine Learning"],
      },
      {
        title: "AI-powered quality control: eliminate defects, raise product standards",
        body: "AI-driven computer vision catches manufacturing defects early, reducing waste and improving consistency.",
        benefits: [
          "Fewer defective products, higher compliance and fewer recalls.",
          "Real-time automated defect detection that cuts manual inspection effort.",
          "AI-powered document verification that reduces fraud risk in loan approvals.",
        ],
        tech: ["TensorFlow", "PyTorch", "Azure Machine Learning"],
      },
      {
        title: "AI-powered cybersecurity",
        body: "As cyber threats grow in complexity, AI-driven security safeguards financial transactions, protects intellectual property and prevents attacks.",
        benefits: [
          "BFSI: high-accuracy detection of fraudulent transactions.",
          "Manufacturing: fewer cyber intrusions through AI-driven anomaly detection.",
          "Automated security monitoring that stops breaches before they occur.",
        ],
        tech: ["Custom AI models", "Post-quantum algorithms and products"],
      },
      {
        title: "AI-driven supply chain optimization: end-to-end visibility, smart inventory",
        body: "AI-powered supply chain analytics optimizes inventory management, demand forecasting and logistics automation for manufacturing and BFSI.",
        benefits: [
          "Manufacturing: lower inventory carrying costs with AI demand forecasting.",
          "BFSI: faster loan disbursement through optimized supply chain financing.",
          "AI route optimization that reduces transportation costs.",
        ],
        tech: ["SAP IBP", "Oracle AI Supply Chain", "AWS Forecast"],
      },
      {
        title: "AI for customer experience and virtual assistants",
        body: "AI chatbots and voice assistants give instant, accurate answers around the clock, improving support and engagement.",
        benefits: [
          "BFSI: chatbots that handle high inquiry volumes and cut service costs.",
          "Manufacturing: AI support portals and AIOps that resolve issues faster.",
          "Personalized financial advisory that increases engagement.",
        ],
        tech: ["Microsoft Bot Framework", "Google Dialogflow", "Ada"],
      },
    ],
  },
  {
    slug: "custom",
    path: "/customSolutions",
    nav: "Custom development",
    group: "more",
    lead: "Create high-performance mobile and desktop applications",
    title: "Custom application development",
    image: developer,
    teaser: "Custom application development",
    highlights: [
      "Cloud and mobile apps, cloud migration and DevOps, UX design, test automation and RPA.",
    ],
    blocks: [
      {
        title: "Cloud application re-architecture",
        body: "Transform outdated applications into scalable, secure and resilient cloud solutions. We re-architect your software using open-source cloud technologies along with AWS, Azure and SAP Cloud.",
        benefits: [
          "Manufacturing: lower infrastructure costs by moving to Kubernetes-powered cloud.",
          "BFSI: scale transactions with cloud microservices on Docker and OpenShift.",
          "High availability that improves operational resilience across industries.",
        ],
        tech: ["Docker", "Kubernetes", "OpenShift", "Terraform", "OpenStack", "AWS Lambda", "Azure Kubernetes Service"],
      },
      {
        title: "Cross-platform mobile app development",
        body: "We build high-performance iOS, Android and web applications with Flutter, React Native and open-source UI toolkits.",
        benefits: [
          "Manufacturing: mobile dashboards that reduce machine downtime.",
          "BFSI: mobile banking apps that improve customer retention.",
          "Faster time to market with reusable cross-platform code.",
        ],
        tech: ["Flutter", "React Native", "Ionic", "Apache Cordova", "Kotlin", "Swift"],
      },
      {
        title: "Enterprise web application development",
        body: "Our custom web applications integrate with ERP, CRM and finance platforms, ensuring business continuity and operational efficiency.",
        benefits: [
          "Manufacturing: faster supplier collaboration through integrated ERP portals.",
          "BFSI: loan processing platforms that shorten approval times.",
          "Secure, compliant applications built to OWASP standards.",
        ],
        tech: ["Angular", "React", "Node.js", "Python Django", "Laravel", "Spring Boot", "ERPNext"],
      },
      {
        title: "AI-powered business applications",
        body: "Add AI-driven insights, automation and predictive analytics to desktop and mobile applications using open-source AI frameworks.",
        benefits: [
          "Manufacturing: AI inventory management that reduces stock errors.",
          "BFSI: AI financial advisors that increase customer engagement.",
          "Personalization with LLM-based models that improves retention.",
        ],
        tech: ["LLM APIs", "Hugging Face Transformers", "TensorFlow", "PyTorch", "Apache Spark ML", "Azure AI services"],
      },
      {
        title: "Progressive web apps (PWAs)",
        body: "PWAs combine the best of mobile and web apps: fast performance, offline access and mobile-first experiences with no download required.",
        benefits: [
          "BFSI: faster online banking access and a better customer experience.",
          "Manufacturing: offline-ready apps that make field service more efficient.",
          "Lightweight and search-friendly, for better reach and engagement.",
        ],
        tech: ["WebAssembly", "Vue.js", "React", "Angular", "Workbox", "Lighthouse"],
      },
      {
        title: "Cloud migration and DevOps",
        body: "Move existing systems to the cloud with a smooth, well-planned migration that optimizes your infrastructure for scalability, security and efficiency. Our DevOps practices automate build, test and release, so your teams collaborate better, ship more often and deliver with confidence.",
        benefits: [
          "Shorter development cycles and more frequent releases.",
          "Automated pipelines that raise software quality.",
          "A culture of continuous improvement across development and operations.",
        ],
        tech: ["AWS", "Azure", "SAP Cloud", "Docker", "Kubernetes", "Terraform"],
      },
      {
        title: "Unified UX design",
        body: "We craft cohesive, intuitive interfaces that streamline user interactions across every touchpoint, combining aesthetics and function in applications people enjoy using.",
        benefits: [
          "One consistent experience across web, mobile and desktop.",
          "Interfaces designed around how your users actually work.",
          "Higher adoption for enterprise applications.",
        ],
      },
      {
        title: "Intelligent automation: test automation and RPA",
        body: "We take a holistic approach to application testing across mobile, web, desktop, embedded platforms and microservices. We define, build, implement and migrate test automation tools and scripts, and apply RPA to improve accuracy, quality and employee productivity.",
        benefits: [
          "Up to 100% test coverage.",
          "Early defect detection and reduced cycle time.",
          "Tool-agnostic solutions that fit your existing stack.",
        ],
      },
    ],
  },
];

export const servicesByGroup = (group) => services.filter((s) => s.group === group);
