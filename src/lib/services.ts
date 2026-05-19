import {
  Bot, Hand, RotateCw, Plug, MousePointerClick, Smartphone, Gauge,
  ShieldCheck, Globe, Accessibility, Sparkles, GitBranch, Compass,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  title: string;
  description: string;
  icon: LucideIcon;
};

export const services: Service[] = [
  { title: "Automation Testing", icon: Bot, description: "Resilient test suites in Playwright, Cypress and Selenium that run on every commit." },
  { title: "Manual Testing", icon: Hand, description: "Exploratory and structured testing by senior QA engineers who think like users." },
  { title: "Regression Testing", icon: RotateCw, description: "Catch breakages before release with prioritized, risk-based regression cycles." },
  { title: "API Testing", icon: Plug, description: "Contract, integration and load tests across REST, GraphQL and gRPC services." },
  { title: "UI Testing", icon: MousePointerClick, description: "Pixel-aware visual regression and behavioural checks across every component." },
  { title: "Mobile App Testing", icon: Smartphone, description: "Real-device iOS and Android coverage — performance, gestures and offline states." },
  { title: "Performance Testing", icon: Gauge, description: "k6 and JMeter load, stress and soak tests to find bottlenecks before users do." },
  { title: "Security Testing", icon: ShieldCheck, description: "OWASP-aligned vulnerability scans, auth audits and penetration testing." },
  { title: "Cross Browser Testing", icon: Globe, description: "Coverage across Chrome, Safari, Firefox and Edge on the devices that matter." },
  { title: "Accessibility Testing", icon: Accessibility, description: "WCAG 2.2 audits with assistive-tech walkthroughs and remediation guidance." },
  { title: "AI-Powered Testing", icon: Sparkles, description: "Self-healing tests and AI-assisted exploratory coverage for faster cycles." },
  { title: "CI/CD Integrated Testing", icon: GitBranch, description: "Quality gates wired into GitHub Actions, GitLab and Jenkins pipelines." },
  { title: "Test Strategy & QA Consulting", icon: Compass, description: "Maturity assessments, tooling roadmaps and embedded QA leadership." },
];
