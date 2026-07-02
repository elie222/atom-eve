// PageSpeed Insights is the primary measurement source: Lighthouse lab data
// plus CrUX real-user field data per URL. Google ships no CLI and no hosted
// MCP for it, and the agent needs one read call, so it is a plain tool over
// the REST API. The raw response runs to hundreds of kilobytes of audit
// detail, so this client projects it down to the metrics, field data, and
// savings opportunities the agent actually reasons over.
const API_URL = "https://pagespeedonline.googleapis.com/pagespeedonline/v5/runPagespeed";

export type Strategy = "mobile" | "desktop";

interface FieldExperience {
  overall_category?: string;
  metrics?: Record<string, { percentile?: number; category?: string }>;
}

interface PsiAudit {
  id?: string;
  title?: string;
  score?: number | null;
  displayValue?: string;
  numericValue?: number;
  details?: { overallSavingsMs?: number; overallSavingsBytes?: number };
}

interface PsiResponse {
  lighthouseResult?: {
    finalDisplayedUrl?: string;
    fetchTime?: string;
    categories?: { performance?: { score?: number | null } };
    audits?: Record<string, PsiAudit>;
  };
  loadingExperience?: FieldExperience;
  originLoadingExperience?: FieldExperience;
}

export interface FieldData {
  source: "page" | "origin";
  overallCategory?: string;
  metrics: Record<string, { percentile?: number; category?: string }>;
}

export interface Opportunity {
  id: string;
  title: string;
  displayValue?: string;
  savingsMs: number;
  savingsBytes: number;
}

export interface PagespeedSummary {
  url: string;
  finalUrl?: string;
  strategy: Strategy;
  fetchTime?: string;
  performanceScore: number | null;
  labMetrics: {
    firstContentfulPaintMs: number | null;
    largestContentfulPaintMs: number | null;
    totalBlockingTimeMs: number | null;
    cumulativeLayoutShift: number | null;
    speedIndexMs: number | null;
    serverResponseTimeMs: number | null;
    totalByteWeightBytes: number | null;
  };
  fieldData: FieldData | null;
  topOpportunities: Opportunity[];
}

export async function runPagespeed(url: string, strategy: Strategy): Promise<PagespeedSummary> {
  const key = process.env.PAGESPEED_API_KEY;
  if (!key) throw new Error("PAGESPEED_API_KEY is not set");

  const params = new URLSearchParams({ url, strategy, key, category: "performance" });
  const res = await fetch(`${API_URL}?${params}`);
  if (!res.ok) {
    throw new Error(`PageSpeed request failed: ${res.status} ${await res.text()}`);
  }
  return summarize((await res.json()) as PsiResponse, url, strategy);
}

function summarize(response: PsiResponse, url: string, strategy: Strategy): PagespeedSummary {
  const lighthouse = response.lighthouseResult;
  const audits = lighthouse?.audits;
  const score = lighthouse?.categories?.performance?.score;

  return {
    url,
    finalUrl: lighthouse?.finalDisplayedUrl,
    strategy,
    fetchTime: lighthouse?.fetchTime,
    performanceScore: typeof score === "number" ? Math.round(score * 100) : null,
    labMetrics: {
      firstContentfulPaintMs: numericValue(audits, "first-contentful-paint"),
      largestContentfulPaintMs: numericValue(audits, "largest-contentful-paint"),
      totalBlockingTimeMs: numericValue(audits, "total-blocking-time"),
      cumulativeLayoutShift: numericValue(audits, "cumulative-layout-shift"),
      speedIndexMs: numericValue(audits, "speed-index"),
      serverResponseTimeMs: numericValue(audits, "server-response-time"),
      totalByteWeightBytes: numericValue(audits, "total-byte-weight"),
    },
    fieldData: fieldData(response),
    topOpportunities: topOpportunities(audits),
  };
}

function numericValue(audits: Record<string, PsiAudit> | undefined, id: string): number | null {
  const value = audits?.[id]?.numericValue;
  return typeof value === "number" ? value : null;
}

function fieldData(response: PsiResponse): FieldData | null {
  const page = response.loadingExperience;
  if (page?.metrics && Object.keys(page.metrics).length > 0) {
    return { source: "page", overallCategory: page.overall_category, metrics: page.metrics };
  }
  const origin = response.originLoadingExperience;
  if (origin?.metrics && Object.keys(origin.metrics).length > 0) {
    return { source: "origin", overallCategory: origin.overall_category, metrics: origin.metrics };
  }
  return null;
}

function topOpportunities(audits: Record<string, PsiAudit> | undefined): Opportunity[] {
  if (!audits) return [];
  return Object.values(audits)
    .filter((audit) => typeof audit.score === "number" && audit.score < 1)
    .map((audit) => ({
      id: audit.id ?? "",
      title: audit.title ?? "",
      displayValue: audit.displayValue,
      savingsMs: audit.details?.overallSavingsMs ?? 0,
      savingsBytes: audit.details?.overallSavingsBytes ?? 0,
    }))
    .filter((opportunity) => opportunity.savingsMs > 0 || opportunity.savingsBytes > 0)
    .sort((a, b) => b.savingsMs - a.savingsMs || b.savingsBytes - a.savingsBytes)
    .slice(0, 10);
}
