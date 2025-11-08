export interface CustomField {
  id: string;
  key: string;
  value: string;
}

export interface ContentRequest {
  goal: string;
  targetAudience: string;
  tone: string;
  customInstructions: string;
  customFields: CustomField[];
}

export interface SavedContentItem {
  id: number;
  content: string;
  createdAt: Date;
}
