export type IRFile = {
  title: string;
  href: string;
  kind: "pdf" | "webcast" | "deck" | "xlsx";
  date: string;
  size?: string;
  period?: "quarter" | "year";
  note?: string;
  ctaLabel?: string;
};
export type IRItem = {
  title: string;
  href: string;
  date: string;
  category?: string;
  detail?: string;
};
export type KPI = {
  label: string;
  value: string;
  footnote?: string;
  sourceUrl?: string;
};
export type Price = {
  symbol: string;
  currency: string;
  value: number;
  asOf: string;
  source?: string;
  sourceUrl?: string;
  category?: string;
  change?: number;
  changePercent?: number;
  volume?: number;
  priorClose?: number;
  marketCapMn?: number;
  weekRange52?: { low: number; high: number };
};
