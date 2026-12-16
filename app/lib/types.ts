// Follows ProjectDto in the API
export type ProjectSummary = {
  id: number;
  patternTitle: string;
  doneRows: number;
  totalRows: number;
  lastOpenedAt: string;
  isFinished: boolean;
};
