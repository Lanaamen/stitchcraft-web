// Follows ProjectDto in the API
export type ProjectSummary = {
  id: number;
  patternTitle: string;
  doneRows: number;
  totalRows: number;
  category: string; // The pattern's category, decides the icon
  lastOpenedAt: string;
  isFinished: boolean;
};
