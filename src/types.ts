
export enum AppState {
  INITIAL,
  FILE_UPLOADED,
  AUDITING,
  RESULTS,
  ERROR,
}

export interface AuditFinding {
  lineItem: string;
  potentialIssue: string;
  explanation: string;
  recommendation: string;
}
