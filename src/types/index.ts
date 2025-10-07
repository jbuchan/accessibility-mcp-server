import { AxeResults } from 'axe-core';

export interface AccessibilityTestOptions {
  url: string;
  wcagLevel?: string;
  criticality?: string[];
  wcagVersion?: '2.1' | '2.2';
  browser?: 'chromium' | 'firefox' | 'webkit';
  viewport?: {
    width: number;
    height: number;
  };
  timeout?: number;
  includeScreenshot?: boolean;
}

export interface AccessibilityTestResult {
  id: string;
  timestamp: Date;
  url: string;
  options: AccessibilityTestOptions;
  axeResults: AxeResults;
  summary: {
    violations: number;
    passes: number;
    incomplete: number;
    inapplicable: number;
  };
  screenshotPath?: string;
  error?: string;
}

export interface ViolationSummary {
  id: string;
  impact: 'minor' | 'moderate' | 'serious' | 'critical';
  description: string;
  help: string;
  helpUrl: string;
  tags: string[];
  nodes: Array<{
    html: string;
    target: any; // Changed from string[] to any to accommodate axe-core's complex target types
    failureSummary: string;
  }>;
}

export interface MCPTestRequest {
  url: string;
  wcagLevel?: string;
  criticality?: string[];
  wcagVersion?: '2.1' | '2.2';
  browser?: 'chromium' | 'firefox' | 'webkit';
  includeScreenshot?: boolean;
}

export interface MCPTestResponse {
  success: boolean;
  testId: string;
  filePath?: string;
  summary?: {
    violations: number;
    passes: number;
    url: string;
    timestamp: string;
  };
  error?: string;
}