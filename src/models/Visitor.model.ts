// src/models/Visitor.model.ts

export interface VisitorInfo {
  ip: string | null;
  language: string;
  languages: readonly string[];
  timezone: string;
  country?: string | null;
  city?: string | null;
  userAgent: string;
}
