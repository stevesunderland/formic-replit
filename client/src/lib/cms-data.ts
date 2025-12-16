import { ArrowRight, Cpu, Eye, Activity, RefreshCw, Zap, CheckCircle2, Brain, Globe, Scan, Video, Database, Workflow } from "lucide-react";

// Types mimicking a potential DatoCMS Schema
export interface HeroSection {
  tagline: string;
  headline: string;
  subheadline: string;
  primaryCta: string;
}

export interface PillarItem {
  icon: any; // In a real CMS, this would be an image URL or icon name
  title: string;
  items: string[];
}

export interface FeatureStats {
  label: string;
  oldValue?: string;
  newValue?: string;
  value?: string;
  isAccent?: boolean;
}

export interface ImpactSection {
  headline: string;
  subheadline?: string;
  features: { title: string; description: string }[];
  statsHeadline?: string;
  statsList?: string[];
  statsData: FeatureStats[];
  quote: string;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  description: string;
  features: { title: string; text: string }[];
  icon: any;
}

export interface PageData {
  hero: HeroSection;
  pillars?: PillarItem[];
  process?: ProcessStep[];
  impact: ImpactSection;
  cta: {
    headline: string;
    description: string;
    buttonText: string;
  };
}

export const CORE_PAGE_DATA: PageData = {
  hero: {
    tagline: "Embedded Robot OS",
    headline: "Formic Core: The Operating System for",
    subheadline: "Formic Core is the embedded operating system (OS) that powers robot vision, sensing, motion, and real-time coordination across every robot we deploy in your facility. Using AI-generated programs and real-time path optimization, Core makes robots smarter, faster, and more resilient from day one.",
    primaryCta: "Let’s Talk Formic Core"
  },
  pillars: [
    {
      icon: Eye,
      title: "Sense",
      items: [
        "Box detection: Vision models for anomaly detection",
        "Damage detection: Detects crushed boxes, label/tape failures, and misalignment",
        "SKU recognition: Live SKU classification",
        "Environmental awareness: Accounts for unexpected obstacles and human presence"
      ]
    },
    {
      icon: Activity,
      title: "Decide",
      items: [
        "Path planning: Programs generated via pre‑deployed simulation",
        "Object classification: Vision-based anomaly detection and error handling",
        "Error detection: Learns from anomalies",
        "Task prioritization: Quick changeovers between SKUs"
      ]
    },
    {
      icon: Zap,
      title: "Act",
      items: [
        "Motion control: Robot-agnostic inverse kinematics control; real-time commands",
        "Gripper force: Takes EOAT limitations into account",
        "Speed optimization: Real-time path reoptimization reduces cycle time 30-50%",
        "Safe human interaction: Human-guided autonomy, 1:50 robot:human ratio"
      ]
    },
    {
      icon: RefreshCw,
      title: "Recover",
      items: [
        "Autonomous anomaly handling: Automatically detects unexpected inputs, mis-picks, dropped cases, misaligned totes, and triggers the right recovery behavior.",
        "Real-time self-correction: Repositions, retries, or re-routes without pausing the full cell, keeping cycle time stable even during disruptions.",
        "Stateful recovery logic: Maintains context of the task so the robot can resume precisely where it left off instead of restarting the job.",
        "Minimal human intervention: Designed for mission-critical uptime with automated resets and error clearing, reducing operator involvement to near zero."
      ]
    }
  ],
  impact: {
    headline: "Formic Core Sets the New Standard for",
    subheadline: "Formic Core is built to evolve. Agnostic, adaptive, labor-saving.",
    features: [
      { title: "Hardware-Agnostic", description: "Works across robot systems (Fanuc, ABB, Kuka, Doosan) with unified control application program interfaces (APIs)." },
      { title: "AI Learning", description: "Vision, motion, and control continuously improve with 450,000+ hours of robot training data." },
      { title: "Cross-Robot Coordination", description: "Enables handoffs and fleet-level optimization via Colony 2.0." },
      { title: "Self-Tuning", description: "Real-time path reoptimization, autonomous anomaly recovery, and AI-generated program updates reduce downtime by ~70%." }
    ],
    statsHeadline: "Formic Core on Your Factory Floor — The Real Impact",
    statsList: [
      "Automatically detects boxes, misalignment, and product damage",
      "Adapts to SKU changes without downtime",
      "Recovers from minor errors without human intervention",
      "Improves pick accuracy and cycle time over weeks, not months",
      "Reduces human oversight per system over time"
    ],
    statsData: [
      { label: "Robot Program Generation", oldValue: "7 hrs", newValue: "5 mins", isAccent: true },
      { label: "Fault recovery autonomy", value: ">85% of events" },
      { label: "Downtime reduction", value: "~70%" },
      { label: "Continuous improvement", value: "450,000+ hours and growing of robot learning data" }
    ],
    quote: "\"The longer Core runs, the better your robots perform on your production line.\""
  },
  cta: {
    headline: "The Robot OS Behind the Future of End-of-Line Production",
    description: "Formic Core unifies sensing, motion, and intelligent adaptation across all deployed Formic robots. With AI-generated programs, real-time path optimization, and vision-guided recovery, Core turns individual machines into a continuously improving workforce. Combined with Cortex and FPI, it forms the operating system for automation, future-proofing factories.",
    buttonText: "Let’s Talk Formic Core"
  }
};

export const CORTEX_PAGE_DATA: PageData = {
  hero: {
    tagline: "Fleet Intelligence Layer",
    headline: "Formic Cortex: The AI-Powered Platform Driving Every",
    subheadline: "Formic Cortex is a unified workflow engine that digitizes every stage of deployment, from site scanning and system design to installation, monitoring, and autonomous recovery. By ingesting facility scans, SKU data, and live production footage, Cortex leverages AI to orchestrate robot installation and optimization on your factory floor with unprecedented speed, accuracy, and performance.",
    primaryCta: "Let’s Talk Formic Cortex"
  },
  process: [
    {
      stepNumber: "01",
      title: "Plan",
      description: "Digital twin creation and intelligent scoping.",
      icon: Globe,
      features: [
        { title: "3D Site Scan", text: "A quick walk-around produces full-facility renderings for simulations and workflow verification." },
        { title: "AI Document Scan", text: "Converts customer spreadsheets, PDFs, and other SKU documents into structured data for system scoping." },
        { title: "Video Capture & Analysis", text: "Cameras collect days of production footage to capture processes, worker movement, and abnormal situations." },
        { title: "Component Database", text: "Access to vetted parts, pricing, and compatibility to inform system design automatically." }
      ]
    },
    {
      stepNumber: "02",
      title: "Deploy",
      description: "Orchestrated installation and configuration.",
      icon: Workflow,
      features: [
        { title: "Automated Solution Configuration", text: "AI-powered analysis of all planning needs to identify the appropriate system for production lines." },
        { title: "System-Specific BOM Generation", text: "Automatically generates mechanical and electrical BOMs after solution verification." },
        { title: "Gripper/EOAT Automation", text: "Standardizes end-of-arm tooling selection and designs custom solutions when needed." }
      ]
    },
    {
      stepNumber: "03",
      title: "Optimize",
      description: "Continuous lifecycle management.",
      icon: CheckCircle2,
      features: [
        { title: "AI-Powered Evaluation", text: "Future-ready object identification and quantification for ongoing optimization." },
        { title: "Data-Driven Decision Loops", text: "Leverages live footage, historical performance, and predictive analytics to adjust workflows." },
        { title: "Continuous Improvement", text: "The system learns from, or accounts for, rare, unusual, or exceptional scenarios, ensuring reliable deployments, reducing downtime, and improving throughput." }
      ]
    }
  ],
  impact: {
    headline: "Formic Cortex at Work: Accelerate Deployment, Maximize Performance",
    subheadline: "Built to scale and evolve your manufacturing facility.",
    features: [
      { title: "Simulation‑Driven Deployment", description: "By integrating a modern iterative simulation environment, Cortex ensures new workflows are pre-validated: reducing deployment risk, shortening iteration cycles, and enabling hardware-agnostic programming." },
      { title: "AI-Driven Scheduling", description: "Optimizes production throughput based on real-time performance and constraints." },
      { title: "Predictive Maintenance", description: "Real-time analysis from thousands of sensors and cameras to anticipate faults before they happen, minimizing downtime." },
      { title: "Data-First", description: "Leverages fleet-scale learning from 450,000+ production hours." },
      { title: "Plug & Play", description: "Works with any robot system seamlessly." }
    ],
    statsHeadline: "The Real-World Impact of Bringing Cortex to Your Line",
    statsList: [
      "Scope your system in minutes",
      "Deploy your system in weeks",
      "Get automation right the first time & continue to optimize"
    ],
    statsData: [
      { label: "System scoping time", value: "~80% faster than traditional methods" },
      { label: "Fleet uptime", value: "+98%" },
      { label: "Number of components analyzed", value: "500,000+" }
    ],
    quote: ""
  },
  cta: {
    headline: "Automation Orchestration Made Simple, Scalable, and Predictable",
    description: "Formic Cortex transforms production on your floor. By orchestrating planning, deployment, and real-time optimization, Cortex reduces downtime, accelerates production, and continuously improves your factory operations. Combined with Core and FPI, Cortex is the intelligence layer powering the future of industrial automation.",
    buttonText: "Let’s Talk Formic Cortex"
  }
};
