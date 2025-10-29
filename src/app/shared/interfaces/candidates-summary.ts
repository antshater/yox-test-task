export enum CandidateSummaryPeriod {
  today = 'today',
  yesterday = 'yesterday',
  lastWeek = 'lastWeek',
  lastMonth = 'lastMonth',
  allTime = 'allTime',
}

export interface CandidatesSummary {
  period: CandidateSummaryPeriod;
  count: number;
  previousPeriodPercentage: number;
  new?: number;
}
